# Mathematics for Machine Learning: From Arithmetic to Optimization

A free interactive book. It starts with counting and ends with the mathematics that trains a machine learning model.

**Read it here:** https://guysnove.github.io/mathematics-for-machine-learning/

Every lesson has an experiment to play with, examples that open step by step, and exercises that check your answer.

## Status

| Chapter | Lessons | Ready |
|---|---|---|
| 1. Arithmetic | 25 | yes |
| 2. Algebra | 16 | not yet |
| 3. Sets and Logic | 15 | not yet |
| 4. Calculus | 17 | not yet |
| 5. Linear Algebra | 19 | not yet |
| 6. Optimization for Machine Learning | 10 | not yet |

## Build it on your computer

You need Python and Node.js.

```
pip install -r requirements.txt
mkdocs serve
```

## How mistakes are caught

`python tools/check.py` builds the book and stops if something is wrong. GitHub runs it before every publication. It

- works out every sum in every formula again,
- solves every exercise a second time with SymPy and compares the answers,
- tries the right and the typical wrong answers with the same code that readers use,
- checks that every choice in a quiz has an explanation and every exercise has a solution,
- finds spelling mistakes, repeated words and wording left over from the video lessons,
- finds broken links, unreadable formulas, leftover marks and private data.

`python tools/crawl.py ADDRESS` opens every page in a real browser at phone size and at desktop size, moves every slider and solves every exercise.

## How a lesson is written

A lesson is one Markdown file in `docs/chapters`. Formulas stand between dollar signs. Write `\$` for a real dollar sign. `[[1.5]]` makes a link to a lesson.

A block starts with `:::` and a name, and ends with `:::`.

| Block | What it makes |
|---|---|
| `::: sim NAME {options}` | an experiment from `docs/assets/js` |
| `::: example TITLE` | an example that opens step by step |
| `::: ask` | one question inside the text |
| `::: practice` | a list of exercises |
| `::: exam` | exam questions with points |
| `::: rule TITLE`, `::: note TITLE` | a rule, a remark |
| `::: mistakes` | wrong and right, with ` => ` between them |

Inside an exercise: `Q:` question, `A:` answer, `H:` hint, `S:` one step of the solution, `W:` a typical wrong answer and what to say about it, `P:` points. An answer looks like `A: 3/4 := 18/24 !simplest`. After `:=` stands a second calculation, which the checker compares with the answer.

## Thanks

The learning graph and the idea of one small experiment for each lesson come from [Dan McCreary](https://github.com/dmccreary): [Calculus](https://github.com/dmccreary/calculus), [MicroSims](https://github.com/dmccreary/microsims), [Learning Graphs](https://github.com/dmccreary/learning-graphs), [Intelligent Textbooks](https://github.com/dmccreary/intelligent-textbooks) and [his skills for building them](https://github.com/dmccreary/ibook-skills), all under CC BY-NC-SA 4.0. The text, code and drawings here were made for this book.
