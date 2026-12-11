# User guide

LAURI has three pages: the presentation (`index.html`), the tools (`app/index.html`) and the game (`univers/index.html`). All of them work offline, straight from the file.

## The tools

1. **Pick a tool** from the five-level grid, from conversions to simulations. Under the name you see the level and the trust tier: "compared with the source" or "from general knowledge".
2. **Change the fields.** The result is recalculated instantly, and the values are kept in the browser. "Initial values" resets them.
3. **Use the buttons under the tool:**

| Button | What it does |
|---|---|
| Worksheet | Inputs, result, the model's limits and an `L1.…` code from which anyone can redo the calculation |
| Search backwards | You fix the result you want; the tool searches for the value of a field |
| Uncertainty | 400 simulations with varied inputs; you get the 90 % interval |
| What matters | Fields ranked by how much they move the result at +10 % |
| Validity | Between which values of each field the formula still gives a result |
| Put on the shelf | Keeps the result so you can drop it into another tool with one tap |
| Link a field | The field takes, on each opening, the fresh result of another tool |
| To the journal | Records the calculation in the journal, from where it can be redone |
| Forecast capsule | Seals a forecast until a date and then measures your error |
| Listen to the chart, Braille chart | The chart's first curve, as sound or as a matrix of braille dots |
| Musical motif | The digits of the result, played on a pentatonic scale |

Backwards search, uncertainty, "What matters" and "Validity" appear only for tools with a numeric result and no random simulation (33 of 70).

## Sections below the tools

- **Missions:** five problems that require several tools, with checkable steps.
- **Deep-time axis:** where in time the subject of the works lies. The landmarks are approximate.
- **Your universe:** four values become a `U1-…` code for the game; two codes can be crossed.
- **Author's seal:** the draft of a letter asking a work's author to verify the tool.
- **Edition:** export the catalogue as JSON or load the prize list from another year.
- **Living chain:** the drawing of tools linked to one another.
- **Journal and capsules:** saved calculations and sealed forecasts.
- **Tool workshop:** write a new tool from fields and a formula.

### The workshop language

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

Allowed are `+ - * / ^`, parentheses, `pi`, `e` and the functions `sqrt ln log exp sin cos tan abs min max round`. Anything else is refused. The tool is shared as an `A1.…` code.

### Group decision

In the "Decision" tool, each member sets their weights and copies the `P1.…` code. Whoever collects the codes pastes them one at a time and sees the criterion on which the group splits and whether the disagreement changes the winner.

## The game "Universul laurilor"

- Hold your finger or cursor on a light and the ship heads toward it; the arrow keys work too.
- Each layer has its own flight law. In the Earth layer a correlation chart shows the direction of the light; in the Tool layer the ship swings like a crane's load.
- "By sound" plays the nearest light in your headphones: left–right by position, higher or lower by height, more and more often as it gets closer. This mode is experimental.
- On the start screen you can paste a universe code from LAURI or another edition of the catalogue.
- "Sky map" gives your constellations as SVG, ready to copy and print.

## Your data

Everything stays in the browser's local storage: values, journal, capsules, workshop tools, game progress. Nothing is sent anywhere. Clearing the site's data in the browser deletes all of it.
