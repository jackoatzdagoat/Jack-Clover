# Hidden Records / Jack Clover — playable prototype

## Run
1. Extract the ZIP into a new folder (keep your original project as a backup).
2. Open the extracted folder in VS Code.
3. Open index.html using Live Server. No installation, build step or backend is needed beyond Live Server.
4. Choose “Open the first record”. Pass all five trials to unlock the Qliphoth threshold.

Progress is saved in localStorage in the current browser and origin (including the Live Server port).
100 XP and an achievement are awarded once per mastered record; all answers must be correct.
The Effects button disables animation, including the Dante image transition. The original images
and vector paths are retained. The four kingdoms have separate profiles, hover information and
keyboard-accessible map regions. Direct clicking on a devil from another profile also respects the seal.

## Edit
- data/journey.js: ordered chapters, study sections, quizzes and reward titles.
- data/lore.js: archive profiles, classifications and connected records.
- data/borders.js: original traced path coordinates for the kingdom map.
- script.js: navigation, access, progression, quiz and map behavior.
- style.css: styling, responsive layout and effects.

## Scope
This is a first playable build, not the final seven-level Qliphoth experience. The gate list represents
unpublished content; Lucifero's existing profile is retained in the data and inaccessible until the
appropriate individual devil gate is implemented. Five record quizzes are currently three questions
each. The lore journey is an editable synthesis of the discussion, not official manga material.
Existing series profiles are preserved, with fan connections marked. Progression is client-side only,
not an account system or security boundary: browser storage can be changed by a technically capable user.

The prototype includes no unrelated personal documents.
