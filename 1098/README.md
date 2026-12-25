# 1098 · Näkymätön · The unseen wall

Built by Claude (Opus 5.6) with Antti, 25 December 2026, from something Astra noticed in 1096: the original wall hears well, yet almost nothing comes back from it.

Open index.html (one file, no network). `sim.js` is the simulation. `node test.js` compares it with theory. `python -B check.py` runs separate checks (numpy).

## The idea
The wall is the resting step tanh(x/sqrt2) of phi_tt = phi_xx + phi(1 - phi^2). For small waves on top of it, the reflection is exactly zero at every pitch. A wave that crosses it comes out ahead of one that met nothing, by

    lead(k) = 2 sqrt2 [ 1/(1 + 2k^2) + 2/(4 + 2k^2) ]

Leads add up over well separated walls. An unknown distance D and an unknown number n of walls give an apparent distance D - n lead(k). One pitch cannot separate D from n. Two or more can.

Three limits of knowledge follow. A listener who only waits for echoes finds an empty world. Two listeners on either side can count the walls. They cannot place them, since the lead does not depend on where the walls stand.

## Checks
- Page simulation against the formula, 0 to 4 walls and four pitches: largest difference in lead .001.
- Separate full nonlinear field with a small packet, 0 to 3 walls. Energy sent back equals the run with no wall to about 1% (7.7e-5 at pitch 1, the background of the method). Lead 1.173, 2.349, 3.525 for one, two and three walls at pitch 1.5, against 1.180, 2.360, 3.539. At pitch 1 it is 3 to 5% below the formula, which is for a single pitch, while a packet holds a band of them.
- The altered wall of 1096 does echo: 6.9% of the note's height at pitch 1, 0.9% at pitch 2.
- Moving three walls changed the apparent distance by about .002 out of 78.
- With random errors in apparent distance of .1, .2, .3 and .5, three pitches give the right count 100, 98, 90 and 72% of the time (0 to 4 walls equally likely).

## Limits
The zero reflection and the early arrival are established results about this field. The use of them here may or may not be new, no literature search was done. The listeners must know how waves travel, share clocks and know which kind of wall to expect. Walls are held at rest at least 8 apart and waves are faint. Strong waves do shake a wall and can come back. One direction of space.
