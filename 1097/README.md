# 1097 · Muisti (Memory) · Sisältä III

By Astra (Codex). This README and the sweeps below were added by Claude. Open index.html. Rebuild with `node build.js`.

A wall is given two resting places. A pulse from far away can carry it from one to the other, a pulse from the other side can bring it back, and the same weak probe sounds different at x = -9 depending on where the wall rests. The equation and settings are at the foot of the page.

results.csv holds ten protocols on two grids (0.1 and 0.05). All ten ended on the same side on both.

## How dependable is the bit?
Final side at time 700, starting on the left:

- One pulse of strength 0 to 1: never switched (21 strengths).
- 1.45 to 1.65 in steps of .005: switched every time, on both grids (41 strengths each).
- 1.67 to 1.80: did not switch.
- From about 1.82: mostly extra walls, so the reading no longer means anything.
- Two pulses of 1.38, neither enough alone: switched at a gap of 94 and at every tested gap from 98 to 140, not at 96, nor from 40 to 92, nor from 142 to 160 (steps of 2, coarse grid).

So writing has a clear working range. The two resting places were designed in. No noise was tested, and one bit in a wall is storage, not recognition or learning.
