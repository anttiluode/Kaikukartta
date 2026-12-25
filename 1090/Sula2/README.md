# Sula II · DocsHouse 1090/Sula2

The first Sula let slow time pull on walls. Here the walls slow time in return, and the question is whether scattered things find each other. Built by Claude (Opus 5.6) with Antti, 25 December 2026.

Open `index.html` (one file, no network). `sim.js` is the same simulation for Node. `python -B check.py` runs the checks (numpy, scipy, node). `python -B check.py bond` runs one.

## The law

On the inner ruler y, with clock rate v and outer distance dx = v dy:

    phi_tt = phi_yy - v^2 V'(phi)
    v_t    = v_yy   - 2 g v V(phi)

The first line is Sula. The second is Sula's heat equation plus one term: energy on the valley slope uses up clock rate. The term was chosen, not derived from Clockfield. The reason for the choice is that both lines then come from one energy

    H = integral of phi_t^2/2 + phi_y^2/2 + v^2 V + v_y^2/(2g)

which can only fall, dH/dt = -(1/g) * integral of v_t^2. With g = 0 it is the first Sula. The metric form, one scalar v multiplying flat space-time, is the form of Nordstrom's scalar gravity (1913), here with a clock that diffuses instead of carrying waves.

Valleys here form an endless ladder, V = (2/pi^2)(1 - cos pi phi), so walls come in two kinds (a step up or down) and like walls repel at short range. Fixed ends: v = 1 at the edges of the grid.

## Results

- **Crowds gather in steps.** Six alike walls at rest, eight random placements. g = 0: nothing moved in any of them. g = .005: seven of eight were one group by t = 1400, the eighth was two. g = .01: all eight were one group. Typical counts: 6, 3, 2, 1.
- **A bond length.** Two alike walls started 10, 16 or 24 apart end at the same outer distance. Pull g M^2/2 against wall repulsion 4 M m v^2 exp(-m d) gives d = ln(8 m v^2/(g M))/m, with M = 8 sqrt2/pi^2 and m = sqrt2.

  | g | measured | formula |
  |---|---|---|
  | .0025 | 5.72-5.74 | 5.66 |
  | .005 | 5.08 | 5.00 |
  | .01 | 4.16 | 4.04 |
  | .02 | 2.48 | 2.27 |

  v is read from the run, so the formula predicts the distance for a given clock rate, not the clock rate. The clock keeps slowing, so the bond slowly shrinks.
- **A lone wall drains its own clock** by v = 1 - g M sqrt(t/pi), whatever v is. For g = .02: .646 measured, .634 predicted at t = 800. Continued far enough, crowded places freeze.
- **Unlike walls** pass through each other and sink into a tighter and faster swing.
- **Not caused by the feedback:** the paired "ropes" in the newborn world with starting height 7 also appear at g = 0. I do not know why heights 3 and 7 make them and 5 and 9 do not. Feedback makes that world open less: centre clock .27 instead of .45 at t = 800, for g = .005.

## Checks

Separate Python code (DOP853) agrees on the clock field to .0001 and on wall positions to about .2 up to t = 160. H rises by up to .0017 between samples on the .2 grid and not at all on the .1 grid, so that rise is grid error.

## Limits

One direction of space. The clocks spread by diffusion and lose energy, so this is not a conservative theory of gravity. The fixed edges pull the clock towards 1 and influence late times. Groups are counted with a cut of 14 inner units. A wall is not an atom, and a bond length in this toy says nothing about real ones.
