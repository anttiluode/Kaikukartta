# Kaikukartta · Echo Map

[Open the interactive collection](https://anttiluode.github.io/Kaikukartta/)

After the game, I kept coming back to a question. If all I have is my little window into the world, what can I learn by comparing what I hear with what you hear?

Seven listeners live on a sheet. The map they make is accurate, yet two rooms of different heights sound exactly alike to them. When one child climbs, the village can keep its map and change its mind about the ceiling.

From there we change the room itself. Clocks slow down, distances change, and neighbours disagree. They exchange messages and reconstruct a surprisingly good ruler. Then we give them two worlds in which every one of those messages is identical, even while one distance grows and the other shrinks.

Where would you put the eighth listener?

Then the instruments themselves turn into parts of the world. A wall in a field has a width and a rhythm, so it can be a ruler and a clock. It hears a neighbour, and it can keep a trace of a passing wave. Then comes a wall that sends back no echo at all. One listener will never find it. Two can count such walls, and neither can say where they stand.

The last chapter moves into a memory. Songs learned on an unevenly cold sheet of cells keep a record of the cold, and someone who hears only the songs can draw where it was.

| DocsHouse | Open | What to try |
|---|---|---|
| 1089 | [Perintö II · The listening village](https://anttiluode.github.io/Kaikukartta/#1089) | Raise the child from 50% to 55%. Compare the two errors. |
| 1090 | [Sula](https://anttiluode.github.io/Kaikukartta/#1090) and [Sula II](https://anttiluode.github.io/Kaikukartta/#1090b) | Compare a prescribed clock field with one affected by the structures it produces. |
| 1091 | [Väli · How far is a neighbour?](https://anttiluode.github.io/Kaikukartta/#1091) | Compare tempo matching with random links. Then switch to seven clocks inside Sula. |
| 1092 | [Väli II · The clocks talk](https://anttiluode.github.io/Kaikukartta/#1092) | Try D and G at medium feedback, round 11. Reveal the hidden change. |
| 1093 | [The eighth listener](https://anttiluode.github.io/Kaikukartta/#1093) | Keep H halfway between D and E. Change one swell to two. Now try Best compromise. |
| 1094 | [The ninth listener](https://anttiluode.github.io/Kaikukartta/#1094) | Move two ears and watch the ratio of their readings. |
| 1095 | [Sisältä · The clock and the ruler](https://anttiluode.github.io/Kaikukartta/#1095) | Change the field's scale, then the shape of its potential. Only one of them shows from inside. |
| 1096 | [Kohtaaminen · The encounter](https://anttiluode.github.io/Kaikukartta/#1096) | Compare a quiet neighbour with one that speaks for itself. |
| 1097 | [Muisti · A memory in the field](https://anttiluode.github.io/Kaikukartta/#1097) | Send two weak pulses with a gap of 60, then 110. |
| 1098 | [Näkymätön · The unseen wall](https://anttiluode.github.io/Kaikukartta/#1098) | Send a low note and a high note, then count the walls. |
| 1099 | [Muistin sää · The weather in a memory](https://anttiluode.github.io/Kaikukartta/#1099) | Paint a cold patch, then compare the two maps. |

## What survives the experiments

In 1092, seven communicating clocks estimated distance with a mean absolute percentage error of 1.14% over 945 pair measurements at medium feedback. Averaging the two raw echoes gave 10.83%. The reconstruction assumes fixed sites, reciprocal travel and a shared local rule for clocks and lengths.

There is a limit to agreement. An alternative geometry can match all seven recordings exactly. In 1093, putting an eighth ear halfway across a gap exposes one such alternative and misses two others. The best tested position depends on which alternatives you consider. No finite set of point observers rules out every change in the spaces between them.

In 1098, small waves cross the wall without any reflection, and come out slightly ahead. With notes of different pitch, two listeners on either side can separate an unknown distance from an unknown number of walls. Moving the walls changes nothing they can hear. The silence of this wall is an established result. Building the listening problem around it is ours, and we have not searched the literature for earlier versions.

The five worlds compared in 1095 are the same world in different units, so their close agreement was to be expected. The clock and ruler part ways when the shape of the potential changes.

In 1099, a listener who hears only the remembered songs maps where the sheet was cold, with a mean correlation of 0.89 over 20 invented worlds. The listener is given the path of each song and can never learn how cold it was overall. The starting point is the finding by [Bahle, Fiete and Fee](https://doi.org/10.64898/2026.12.10.772944) that cooling a song area while a young zebra finch hears its tutor makes its later song too fast. The uneven cold and the listener are our toy, not evidence about birds.

These are exploratory toy models. The Sula line already has an order. The network experiments do not establish an emergent spatial dimension. The hidden alternative is a constructed geometry outside the Sula evolution equation. Each folder gives its own assumptions and checks.

## Run locally

Download the repository as a ZIP, extract it, then open index.html in a browser. Each chapter also has its own standalone index.html. The viewers run offline, without installation. A local web server is optional. Rebuilding the data uses Python with NumPy, SciPy and NetworkX for the Python chapters, and Node.js for the JavaScript experiments. See the chapter READMEs.

By Antti Luode, with Claude and Astra (Codex). DocsHouse 1089–1099, December 2026.
