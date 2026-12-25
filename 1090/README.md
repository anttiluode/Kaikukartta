# Sula · DocsHouse 1090

Antti's question, 25 December 2026: how would something with a certain height enter the world, how would space be born from it, and how do small things come from the fall while still tracing back to the origin? Built by Claude (Opus 5.6). "Sula" is Finnish for thawed.

Open `index.html` (one file, no network). Time runs downward. Click the picture to nudge one inner address at the first moment and see in blue everything that changes. `sim.js` is the same simulation for Node. `python -B check.py` runs the checks (numpy, scipy, node).

## The model

1. **Clockfield law.** Clock rate v = 1/(1+τβ). Assumption added here: energy β spreads at the local clock rate, β_t = ∂x(v² ∂xβ).
2. **Inner ruler.** With dy = (1+τβ)dx this is exactly v_t = v_yy in one dimension. This linearisation is a known result for u_t = (u⁻²u_x)_x, not new mathematics. A point of energy M starts as an inner interval of length l = τM with v = 0. Outer distance is dx = v dy, so the interval has no width until its clocks run.
3. **Joining the field.** Reading v as the lapse gives ds² = v²(−dt²+dy²). A field with valley V = (φ²−1)²/4 then obeys

   φ_tt = φ_yy − v(y,t)² (φ³ − φ)

   On the inner ruler light always moves at speed 1. The valley switches on only as the clocks wake. This has the form of a universe in conformal time with v as its scale factor, here varying from place to place.
4. **Start.** φ = 1 + height inside the point, φ = 1 outside.

## What came out

- **Checked.** Against separate Python code (half the grid spacing, fourth-order, DOP853): rms difference .0005, .0028, .0016 at t = 20, 60, 120, where the field spread is .15 to .60 (l = 40, height 1.5, no ripples).
- **Walls fall towards slow time.** A resting wall weighs M v, so its acceleration should be −∂y ln v. Measured −.0491 and −.0321 against predicted −.0492 and −.0320 at y = 20 and 28. At y = 12, where the clock changes across the wall's own width, −.0484 against −.0605. With equal clocks everywhere it does not move.
- **Height decides.** For l = 50 and three ripple seeds: no walls at height .4 or .6, first walls near t = 350 at .8, near t = 50 from 1.5 up. Not a universal threshold: with l = 60 or 80 and height .8 none formed by t = 800.
- **Correction to an earlier claim.** In a perfectly even world, height alone makes nothing. Here ripples are not needed: the edge of the point is unevenness enough. Without ripples the world stays a mirror image of itself.
- **Prediction that was only half right.** I expected the centre to stay at its first moment while structure grew outside. Its clock does start last, but waves cross the inner ruler at speed 1 and reach it at t = l/2, long before its clock is up to speed.

## Limits

One direction of space. The clock field spreads by itself and is not affected by the walls, so total field energy is not conserved. Outside waves are absorbed at the far edges of the grid. Wall counts use a field averaged over 4 time units and ignore places with v below .3. The count drops walls that are meeting or moving fast, so it can read 0 while a bright path is visible. Ripple runs are chaotic, so late details depend on the seed and grid. A toy, not cosmology. Letting the walls slow time themselves is done in `Sula2/`.
