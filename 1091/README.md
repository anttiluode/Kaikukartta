# Väli · DocsHouse 1091

Open index.html offline. Choose a rule, select a node and press Play. In the second tab compare D and G at time 208. The two tabs are separate experiments. All data are embedded. Rendering never feeds positions back into a calculation.

Rebuild with Python 3, NumPy, NetworkX and Node.js. Run python -B scale.py then python -B experiment.py from this directory. The supplied scale.json permits skipping the first command. sula.js is an unchanged copy of 1090/Sula2/sim.js. echo.js runs it. No external files required. The studies are exploratory, with no claims of a universal dimension.

## Network
128 nodes, random connected degree-four starts (seeds 5,17,29), independent initial phases and normal preferred speeds (mean .6, SD .12). Unit clock rates except node zero at .1. Each tick, m is the mean of the four adjacent unit phasors rotated into the local frame. Rates v gain .08 times the difference between adjacent mean and own rate, lose .017 v (1 - Re m) and recover .005 (1 - v). Phase advances by the new rate times (preferred speed + .24 Im m). These are chosen graph dynamics inspired by Sula, not a discretization of its field equations.

Every 16 ticks we try 240 degree-preserving edge exchanges per 128 nodes. Fixed skips exchanges. Random accepts legal proposals. Phase accepts higher summed mean cosine agreement across the last 16 samples. Tempo prefers lower summed absolute differences of observed phase increments smoothed across epochs with .8 retention. No positions or pair distances enter. Global proposals, a connectivity check, common updates and preference for scalar tempo are built in. Local clock estimates use frozen rates, not time-dependent routing. Positions are a spring layout of the final graph, unique to each rule. Early frames therefore preview final clusters. Use reach and hops to assess organization.

At tick 384 mean hop counts under tempo matching were 4.64, 4.67, 5.15. Fixed controls were 3.85, 3.81, 3.79. A change in routing distance is not evidence that an integer dimension has emerged. The scale study keeps the number of proposals per node constant. Reach exponents use log2(B(2r)/B(r)) with B including the observer. Small radii reflect graph degree and large radii saturate.

## Sula observers
Sula II ladder potential, inner width 48, height 7, grid spacing .2, half domain 120, no ripples. The seven sites are eight inner units apart. Signals are ideal passive characteristics of speed one on the inner ruler. For a pair separated by s and a reflection time t, the sender reads (age(t+s)-age(t-s))/2. Age zero is exact at the initial instant. The instantaneous comparison uses the difference of Sula's X values at t. These are distinct operations. Observers know only their own round trips. Alignment to a common reflection time is an external diagnostic. No physical detector, clock synchronization algorithm or neural network is assumed.

At t=208 and g=.005, D measures 4.750 and G 11.152 for their pair. The instantaneous span is about 7.08. All three are consistent with one evolving field. Neither radar measurement uniquely identifies an expansion law. The inheritance baseline is a saved initial reading. This model has one pre-existing spatial coordinate, fixed boundary clocks and energy dissipation.
