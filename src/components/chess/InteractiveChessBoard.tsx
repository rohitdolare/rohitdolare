"use client";

import { useMemo, useState } from "react";
import { Chess, type Square } from "chess.js";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"] as const;
const RANKS = [8, 7, 6, 5, 4, 3, 2, 1] as const;

const PIECE_GLYPH: Record<"w" | "b", Record<string, string>> = {
  w: { p: "♙", r: "♖", n: "♘", b: "♗", q: "♕", k: "♔" },
  b: { p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚" },
};

const PIECE_VALUE: Record<string, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0,
};

function squareAt(r: number, c: number): Square {
  return `${FILES[c]}${RANKS[r]}` as Square;
}

function materialScore(chess: Chess) {
  let white = 0;
  let black = 0;
  for (const row of chess.board()) {
    for (const cell of row) {
      if (!cell) continue;
      const v = PIECE_VALUE[cell.type] ?? 0;
      if (cell.color === "w") white += v;
      else black += v;
    }
  }
  return { white, black, diff: white - black };
}

function statusLabel(chess: Chess) {
  if (chess.isCheckmate()) {
    return chess.turn() === "w" ? "Checkmate — Black wins" : "Checkmate — White wins";
  }
  if (chess.isStalemate()) return "Stalemate — draw";
  if (chess.isThreefoldRepetition()) return "Draw — threefold repetition";
  if (chess.isInsufficientMaterial()) return "Draw — insufficient material";
  if (chess.isDraw()) return "Draw";
  if (chess.isCheck()) {
    return chess.turn() === "w" ? "White in check" : "Black in check";
  }
  return chess.turn() === "w" ? "White to move" : "Black to move";
}

function evaluationLabel(chess: Chess) {
  if (chess.isGameOver()) {
    if (chess.isCheckmate()) {
      return chess.turn() === "w" ? "Black winning" : "White winning";
    }
    return "Equal";
  }
  const { diff } = materialScore(chess);
  if (diff === 0) return "Equal";
  if (diff > 0) return `White +${diff}`;
  return `Black +${Math.abs(diff)}`;
}

export function InteractiveChessBoard() {
  const [chess] = useState(() => new Chess());
  const [fen, setFen] = useState(() => chess.fen());
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(
    null,
  );

  // Re-derive from FEN so UI stays in sync after every move
  const position = useMemo(() => {
    const game = new Chess(fen);
    return {
      board: game.board(),
      turn: game.turn(),
      status: statusLabel(game),
      evalLabel: evaluationLabel(game),
      material: materialScore(game),
      over: game.isGameOver(),
      inCheck: game.isCheck(),
      canUndo: game.history().length > 0,
    };
  }, [fen]);

  const legalTargets = useMemo(() => {
    if (!selected || position.over) return new Map<Square, boolean>();
    const game = new Chess(fen);
    const moves = game.moves({ square: selected, verbose: true });
    return new Map(moves.map((m) => [m.to as Square, Boolean(m.captured)]));
  }, [fen, selected, position.over]);

  const kingInCheckSquare = useMemo(() => {
    if (!position.inCheck) return null;
    const color = position.turn;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const cell = position.board[r][c];
        if (cell?.type === "k" && cell.color === color) {
          return squareAt(r, c);
        }
      }
    }
    return null;
  }, [position]);

  const sync = (game: Chess, move?: { from: Square; to: Square }) => {
    setFen(game.fen());
    setSelected(null);
    if (move) setLastMove(move);
  };

  const reset = () => {
    chess.reset();
    setLastMove(null);
    sync(chess);
  };

  const undo = () => {
    const undone = chess.undo();
    if (!undone) return;
    const history = chess.history({ verbose: true });
    const prev = history[history.length - 1];
    setLastMove(prev ? { from: prev.from, to: prev.to } : null);
    sync(chess);
  };

  const tryMove = (from: Square, to: Square) => {
    const piece = chess.get(from);
    const isPromotion =
      piece?.type === "p" &&
      ((piece.color === "w" && to.endsWith("8")) ||
        (piece.color === "b" && to.endsWith("1")));

    const result = chess.move({
      from,
      to,
      promotion: isPromotion ? "q" : undefined,
    });

    if (!result) return false;
    sync(chess, { from, to });
    return true;
  };

  const onSquare = (r: number, c: number) => {
    if (position.over && !selected) return;

    const sq = squareAt(r, c);
    const piece = position.board[r][c];

    if (selected) {
      if (selected === sq) {
        setSelected(null);
        return;
      }
      if (legalTargets.has(sq)) {
        tryMove(selected, sq);
        return;
      }
      if (piece && piece.color === position.turn) {
        setSelected(sq);
        return;
      }
      setSelected(null);
      return;
    }

    if (piece && piece.color === position.turn && !position.over) {
      setSelected(sq);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[min(22rem,100%)] sm:mx-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="min-w-0">
          <p className="font-medium text-fg">{position.status}</p>
          <p className="mt-0.5 text-fg-muted">
            Eval:{" "}
            <span className="text-fg">{position.evalLabel}</span>
            <span className="mx-1.5 text-fg-muted/50">·</span>
            Material {position.material.white}–{position.material.black}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={undo}
            disabled={!position.canUndo}
            className="min-h-9 rounded-full border border-line px-3 py-1.5 transition hover:border-accent/40 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
          >
            Undo
          </button>
          <button
            type="button"
            onClick={reset}
            className="min-h-9 rounded-full border border-line px-3 py-1.5 transition hover:border-accent/40 hover:text-accent"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="chess-board" role="grid" aria-label="Standard chess board">
        {position.board.map((row, r) =>
          row.map((cell, c) => {
            const sq = squareAt(r, c);
            const light = (r + c) % 2 === 0;
            const isSelected = selected === sq;
            const isLegal = legalTargets.has(sq);
            const isCapture = legalTargets.get(sq) === true;
            const isLast =
              lastMove?.from === sq || lastMove?.to === sq;
            const isCheckKing = kingInCheckSquare === sq;
            const glyph = cell
              ? PIECE_GLYPH[cell.color][cell.type]
              : null;

            return (
              <button
                key={sq}
                type="button"
                role="gridcell"
                aria-label={`${sq}${glyph ? ` ${glyph}` : ""}`}
                onClick={() => onSquare(r, c)}
                className={cn(
                  "chess-square",
                  light ? "light" : "dark",
                  isSelected && "selected",
                  isLegal && "legal",
                  isCapture && "capture",
                  isLast && "last-move",
                  isCheckKing && "in-check",
                )}
              >
                {glyph && (
                  <motion.span
                    key={`${sq}-${glyph}-${fen}`}
                    className="chess-piece"
                    initial={{ scale: 0.88, opacity: 0.75 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  >
                    {glyph}
                  </motion.span>
                )}
              </button>
            );
          }),
        )}
      </div>

      <p className="mt-3 text-xs text-fg-muted">
        Standard chess — castling, en passant, checks, and mate. Pawns
        auto-promote to queen.
      </p>
    </div>
  );
}
