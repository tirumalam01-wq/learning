# For the mentor

A mentor is optional, but a learner with one gets a real check. The AI teacher does the daily
teaching. You confirm that the learner understands the work without AI.

Plan for about 15 minutes at the end of each of the nine levels.

## At the end of a level

1. Run `uv run scripts/check.py` in the learner's copy. It reports incomplete or overlong notes.
2. Watch the three-minute recording.
3. Talk for ten minutes. The learner uses no AI and no notes.
   - Ask why they chose one thing, and what else they considered.
   - Show them one part of their code. Ask what it does, and what breaks without it.
   - Describe a new change. Ask what they would tell an agent, and how they would check it.
4. Write "Passed" or "Repeat" under "Result" in the show note. Add one sentence with your reason.

"Repeat" is not a punishment. The learner repeats only the part they could not explain.

## What good progress looks like

- They settle questions before the agent builds, and not after.
- They reject agent work, and they can say why.
- Their notes get shorter and more exact.
- They say "I don't know" early, and then they find out.

Polished work that they cannot explain is the main warning sign. When you see it, return to the
last ticket they could explain.

## What this course cannot do

It cannot detect cheating. The answers are in `teacher/`, and a second AI is always available.
The live talk is the only strong check, so do not skip it.
