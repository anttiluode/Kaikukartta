# Sisältä 01 | The clock and the ruler

Open index.html offline. All 21 field histories are embedded. The selector switches trials and the buttons below the first plot jump to evolving backgrounds. The signal comparison always uses the same five gentle trials regardless of the replay selection.

## Reproduction
Use Python 3, NumPy and SciPy. In this directory run in order

    python field.py
    python probes.py
    python match.py
    python shape.py
    python build.py

The JSON files are regenerated in sequence. The viewer template contains the analysis and physical interpretation. In the embedded records, trace samples are [time, width, probe, central scale]. Cycles are [midpoint, mean width, period, mean central scale, probe excursion]. Frames store positive half profiles of phi and v. w=0 selects preparation and kick. speed contains supplementary coarse k=2, coarse k=10 and fine k=10 speeds. fixed and matched are the fine-grid comparisons. Signal speeds use the vacuum linearization, which is unchanged by alpha. The carrier calibration 1.55611722 is the reference wall width measured at m=1 in the gentle run.

## Checks and boundaries
The solver uses an odd wall with a fixed center and fixed far vacuum at 72. Signals from the core cannot reach that boundary and return during the undamped 110-unit run. Diffusion uses even symmetry and a fixed outer value. It is an adaptation of Sula II's two-valley equation. No age or position integral is used. Peak detection uses prominence 0.0001, minimum separation 40 samples and quadratic interpolation. Width uses the first positive crossing. The last four cycles are a descriptive window, not independent samples. Strong feedback can invalidate a peak clock. The medium feedback refinement at h=0.04 versus 0.05 changes late mean period by about 0.03 percent. The raw reference h=0.025 versus 0.05 changes mean width by about 0.002 percent. These are spot checks only.

## Derivation
For uniform v=m and alpha=0 write z=mx/(sqrt(2)c). Substitution gives the static wall tanh z. A linear perturbation with profile sech z tanh z solves the mode equation with squared frequency 3m²/2. For the half-level definition the resulting limiting ratio cT/W is pi/(sqrt(3) atanh(1/2)). The vacuum packet has group speed c²k/sqrt(c²k²+2m²). The measured width varies approximately as c/m, so scaling k inversely with width makes group speed in wall units almost invariant. This is a similarity test, not independent evidence for a new spacetime law.

## What remains external
The equation, coordinate grid, time integration, seed topology, excitation, readout locations, thresholds, wave preparation and measurement algorithm are supplied. A field-grown standard can oscillate without a drive for a finite window. That is different from a self-sustaining device or an agent able to perform the comparison. A decisive next test is a coupled emitter and receiver whose carrier is set dynamically by a wall mode, with no numerical width passed into the transmitter.
Run python emission.py separately to reproduce emission.csv. The emission section of viewer.in summarizes this saved run. Frequencies are cycles per simulation time. Interpret the no-kick row only as an amplitude control.

The intermediate JSON files (about 16 MB) are left out of this copy. index.html embeds the data, and the scripts above regenerate the files.

## Added note on the comparison between worlds
The five field scales are one world in five sets of units, because the equation has an exact scaling symmetry. Their agreement therefore checks the solver and shows why an insider could not notice the change. It is not an independent finding. Changing the shape of the potential is the test that can fail, and there the agreement breaks.
