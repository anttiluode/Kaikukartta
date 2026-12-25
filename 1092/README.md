# Väli II · The clocks talk

Open index.html offline. Try D and G at medium feedback. Round 10 corresponds to t=208 in the external check. At round 11 the two possible geometries give opposite signs of change. Click each tab and move the time slider. All recordings are embedded.

No dependencies beyond Node.js for rebuilding. Run node build.js, node test.js and node viewtest.js in this folder. sula.js is the unmodified solver from DocsHouse 1090/Sula2, also used in 1091. build.js simulates message delivery and scores the reconstruction. listen.js receives only the packets. It can be run on the packets field of any record in results.json. The solver is deterministic. Results are not independent statistical samples.

## Internal protocol

Listeners are stationary, can tell who sent a message and use identical units for local proper time but arbitrary initial readings. They know the world is a line with reciprocal signal delays that remain constant in a common signal coordinate, and share the rule that local clock and length factors are equal. They do not know locations, distances, starting offsets, rates, the field equation, or the simulation timestamps. The first broadcast starts at simulator time 48 by convention. No station receives that time. The central broadcaster D starts a new round on receiving its first non-self echo. D counts rounds, not ticks, to measure delays. The equally spaced design makes closed relay routes integer numbers of rounds. Exact coincidences and instantaneous relays are idealizations.

Let Cij count rounds on D → i → j → D. Subtract (Cii+Cjj)/2 from Cij to obtain the one-way time between i and j in round units. Sort by distance from one endpoint. A timestamp on pulse k at ear i is associated with k+Cii/2. Difference the two stamps bracketing each target round and divide by their separation in rounds to obtain local ticks per round. Relative rates are ratios of these values. The estimator is retrospective. It needs later messages and uses symmetric travel to define simultaneity. No clocks are set equal.

For each adjacent segment multiply travel time in rounds by average local ticks per round and add. This trapezoid estimate requires spatial smoothness. The simulator instead uses the original fine grid. Thirteen ears halve spacing AND increase the pulse cadence. The estimates share a common clock-unit convention. This is inference with supplied assumptions, not blind learning of a spacetime law.

## What the two questions mean

A simultaneous span is shared by the two ends. Their echo difference is approximated by the one-way delay times the difference in estimated local rates. The residual includes finite windows and changing rates, not a pure contribution of expansion. Change in span is a separate measurement from consecutive reconstructed rulers. The raw echoes are the same external diagnostic as 1091, aligned by reflection event and kept out of listen.js.

Each recording covers 45 aligned rounds and 21 pairs. Error is mean absolute fractional error against the simulator. The direction diagnostic in results.json excludes changes no larger than 1 percent of the current span. The displayed hidden-world flip count instead uses every consecutive interval for the selected pair.

## Why a unique separation is impossible in a broader model

For the seven stations, multiply the conformal scale v at inner location y by
1 + 0.5 cos(2 pi (t-208)/96) sin²(pi (y-y_A)/8).
At every site this is exactly one at all times. Both the local time and space coefficients scale together, so light still travels one inner unit per coordinate tick. Pulse events, stamps, chains and echo timings are identical. Inside each gap the instantaneous length can change. build.js integrates this added term on the original fine grid. This example does not solve the same Sula PDE and is excluded if that precise law is known to hold. Extra observers inside the gaps would distinguish these two cases. The alternative is only for the seven-site network.

The seven-ear estimate at medium feedback has mean span error 1.14 percent, compared with 10.83 percent for the mean raw echo. In the hidden alternative D and G have opposite span-change signs in 25 out of 44 intervals compared with Sula. These findings do not establish anything about real cosmology.
