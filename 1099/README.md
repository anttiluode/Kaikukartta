# 1099 · Muistin sää · The weather in a memory

By Antti Luode with Claude (Opus 5.6), 26 December 2026. Open `index.html` (one file, offline).

Starting point: Bahle, Fiete and Fee, "A neural clock underlying an auditory memory" ([bioRxiv](https://doi.org/10.64898/2026.12.10.772944)). Cooling HVC while a young zebra finch hears its tutor makes the later song too fast. In their model, cold slows axons, so learning selects shorter ones, and these are still there after warming.

## The step taken here
If learning fixes s(x) * d = interval, the surviving axon delay is d = interval / s(x). The local slowness s(x) on the day of learning is therefore stored in the memory. Make s uneven, and a note of tutor length T kept along path P is later sung with length

    p = T * mean over P of 1/s

The reader knows p, P and which notes are the same note. T and s are unknown. Taking logs gives log p = L_k + log(A u), with u = 1/s. Copies of one note in different places share L_k, so their differences constrain u. This is travel-time tomography in which the rays are memories and the source times are unknown. It is solved by Gauss-Newton with a smoothness penalty.

One direction can never be recovered: T -> cT, s -> cs. This is the scale freedom of 1092 and 1095 again. If no note occurs twice, every direction is lost.

## Measured (`node test.js`, results.json)
20 invented worlds per row, 24 songs of 8 notes, 2% singing variation. Rhythm error is for 8 further songs that the reader did not use to make the map.

| | Map match (correlation) | Rhythm error before | after repair |
|---|---|---|---|
| Main | .89 (worst .86) | 5.1% | 2.5% (2.0% is the floor) |
| 6 songs | .87 | 5.1% | 2.9% |
| 60 songs | .93 | 5.1% | 2.2% |
| 5% singing variation | .62 | 6.8% | 6.1% |
| Note places shuffled | -.02 | 5.1% | 6.4% |
| No note used twice | none | 5.1% | 5.1% |
| Evenly cold sheet | nothing to find | 2.0% | 2.4%, repair does slight harm |

Evenly cold, the songs shorten by 4.7, 8.9, 12.6 and 16.1% at slowness 1.05 to 1.20. The ideal 1/s - 1 gives 4.8, 9.1, 13.0 and 16.7%. A sheet 10% colder with a teacher 10% slower gives songs equal to within 0.6%.

The repair figure shown on the page is for the same songs that made the map, so it looks better than the table.

## Not shown
- A toy. Songs as winding paths over a sheet are our assumption, and the listener is given the paths. The paper cooled HVC evenly.
- Each link learns on its own. Links are not shared between songs and there is no interference.
- The negative image, the paper's store for what the notes sound like, is not modelled.
- The spike rule is simplified from the paper's network. Learning is a multiplicative version of its symmetric window with competition.
- The brief literature search (26 December 2026) found delay selection by spike timing, but not this use of it.

`memory.js` model and reader, `page.in` page, `build.js` joins them.
