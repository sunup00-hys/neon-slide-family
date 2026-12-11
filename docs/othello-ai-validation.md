# Othello AI validation — 2026-12-11

All levels share the same legal move, flip, automatic-pass and scoring rules.
Internal w is the first player (black discs); internal b is white discs.

| UI | Method | Main search budget | Endgame |
| --- | --- | --- | --- |
| 입문 | Reproducible pseudo-random legal move | No lookahead | None |
| 쉬움 | Maximum immediate flips, corner bonus | One move | None |
| 보통 | Iterative alpha-beta; corners, mobility, frontier, stable edges | Up to depth 4, 220ms / 30,000 nodes | Exact search attempted at 7 empty squares |
| 어려움 | Same positional evaluation; deeper alpha-beta and transposition table | Up to depth 8, 1300ms / 300,000 nodes | Exact search attempted at 12 empty squares |

The highest completed iteration is used on timeout. The UI shows actual depth,
and says “끝까지 계산” only when search reaches every remaining placement.
No human Elo or professional-strength claim is made.

## Paired comparison

Four reproducible middle-game positions (20 empty squares), each with colors
exchanged. Eight games per pairing, 32 games total. Actual configured budgets.

| Pair | Higher-level wins | Draws | Losses | Score incl. half draws |
| --- | ---: | ---: | ---: | ---: |
| 어려움 vs 입문 | 8 | 0 | 0 | 100% |
| 어려움 vs 보통 | 6 | 1 | 1 | 81.25% |
| 보통 vs 쉬움 | 8 | 0 | 0 | 100% |
| 쉬움 vs 입문 | 7 | 1 | 0 | 93.75% |

This is a small fixed-position comparison, not a universal win probability.

## Independent endgame and service checks

- Six positions with eight empty squares: hard selected a move with the exact
  optimal final disc differential from a separate exhaustive minimax oracle.
- Opening four legal moves, eight-direction capture, rejected illegal moves,
  undo identity, automatic pass, terminal counts over 20 full games.
- Shared API: invitations, acceptance, turn and revision checks, simultaneous
  moves, reconnect, private session tokens, both histories/activities exactly
  once, first-win shared-star award and duplicate-request protection.
- Browser: solo hard reply, one-device alternate turns, invitation on two
  clients, move synchronization, refresh restoration, resignation/result save.
- Removed egg game API returns HTTP 410; existing wallet balance is retained.
