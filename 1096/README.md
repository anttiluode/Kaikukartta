# Kohtaaminen | Sisältä II

Open index.html in a browser. The four measured replays, distance comparison and noise tests are embedded. The scripts rebuild the experiment with Python, NumPy and SciPy. In this directory run

    python trials.py
    python build.py

The first command creates cache/ with 27 archives. Each z contains local width A, imbalance A, width B, imbalance B, then two fixed-center field samples used only for diagnostics. Rows are signals, columns are samples 0.08 apart. Missing B is encoded as zero width and imbalance. Selected archives have frames f every 0.4 units. Initial widths set the reporting unit. results.csv includes all runs in trials.py order. hit and other are sample indices at A and B. Blank values indicate no detection or no estimate. fit and front on the reverse run use B's clock. Fits shown for incompatible fields or two callers are deliberately invalid applications of the same estimator.

## Field

field.py uses the two-valley equation with alpha = 0 or the alpha = 0.5 shape variant from Sisältä I. A finite difference grid uses dt = 0.4h with velocity first symplectic Euler. A regularized stationary solve reduces artificial initial radiation. Opposite wall topology is seeded. The field extends about 135/m past each wall with fixed endpoints. The run ends at 190/m before a characteristic can return from an outer boundary. The Gaussian velocity kick is not compactly supported so weak threshold crossings are not exact causal fronts. Both the choice of launch and the readout are supplied. There are no communication terms or echo triggers in the equation.

Local half levels are interpolated in a neighborhood of each original wall with the sign reversed at B. The local readout assumes a recognizable, nearly stationary monotone core. Neither wall has an implemented memory or decision circuit. The extraction uses simulator samples and a numerical ruler. The estimate uses width peaks and dimensionless imbalance only. It needs one peak after arrival and is retrospective. The rigid distance label is initial center spacing divided by the initial sender span, not a reconstruction of moving centers.

## Estimates and limitations

listen.py uses width maxima with prominence 0.001 and the first absolute imbalance above 0.000001. The fit uses cases 0 and 1. Cases 2 through 13 are the reported 12 tests, including two extrapolations and four changes in scale. This is an exploratory evaluation on a chosen family, not a blinded external validation. standard.py solves the static first integral and the lowest odd linearized mode on a half line truncated at 40. The field-law approximation assumes the disturbance moves at unit characteristic speed and adds three quarters of a cycle for the initial kick. The intercept of the fitted alternative absorbs some pulse and threshold delay.

sustained.py computes trailing RMS over 16 samples with a 0.000003 threshold and its own fit. Noise is added to imbalance alone after simulation. Seed 42. A false alarm is any threshold crossing without a neighbor. Success means a valid estimate within 5 percent. No real detector noise or drift is modeled. The noise study uses repeated synthetic measurements, not new field histories.

The clock, ability to distinguish outgoing and incoming disturbances by symmetry, and strength of the return depend on the preparation. Compare original and modified potentials under mesh refinement before interpreting a return. A neighboring wall excited at an unknown time invalidates the first-return assumption. The energy arriving at A is consistent with scattering in the coupled field. The experiment does not isolate a unique scattering mechanism or demonstrate autonomous cognition.
