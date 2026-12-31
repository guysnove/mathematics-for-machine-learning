---
title: About
hide: [navigation]
---
# About this book

This is a free interactive textbook. It teaches the mathematics that you need for machine learning, from the first numbers to gradient descent. It is not for sale.

The lessons are based on the first six modules of a video course on mathematics, probability and statistics by [Guysnove](https://github.com/guysnove). They were written again as a book, so you do not need the videos. Eleven more lessons were added. The text, the experiments and the exercises were written with the help of Claude Code.

## How mistakes are caught

A program checks the whole book before every change goes online. It works out the sums in the formulas again. It works out the answers of the exercises a second time and compares them. It types the right answers and the typical wrong answers into the exercises and looks at what comes back. It checks that every lesson has all ten steps. It also types answers that have the right value but the wrong form, such as an expression that is not simplified. If one thing does not fit, the book is not published. A second program opens the pages in a real browser, moves the experiments, and takes the exams half empty and complete. It is started by hand after larger changes.

A program can't find every mistake. If you find one, please [tell us on GitHub](https://github.com/guysnove/mathematics-for-machine-learning/issues).

## Thanks to Dan McCreary

The way this book is built owes a lot to [Dan McCreary](https://github.com/dmccreary) and his free books and tools:

- [Calculus](https://github.com/dmccreary/calculus), an intelligent textbook with many small experiments
- [MicroSims](https://github.com/dmccreary/microsims), small simulations with one clear goal each
- [Learning Graphs](https://github.com/dmccreary/learning-graphs), which show what to learn before what
- [Building Intelligent Textbooks With AI](https://github.com/dmccreary/intelligent-textbooks), and his [skills for building such books](https://github.com/dmccreary/ibook-skills)

His work has the license [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). We used his ideas: one experiment for each lesson, a goal and steps to try, and the learning graph. The text, the code and the drawings in this book are our own. Dan McCreary has not checked this book.

## Other sources

The course behind this book used the free textbooks of [OpenStax](https://openstax.org/) as references. No text was copied from them.

Eleven lessons were added for this book: 4.6, 4.8, 5.6, 5.16, 5.19, 5.20, 5.22, 6.4, 6.7, 6.9 and 6.11. Their rules were compared with these sources:

- [Calculus, Volume 1](https://openstax.org/books/calculus-volume-1/pages/3-5-derivatives-of-trigonometric-functions) and [Volume 3](https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient) by OpenStax
- [Linear Algebra](https://hefferon.net/linearalgebra/) by Jim Hefferon
- [Introduction to Applied Linear Algebra](https://web.stanford.edu/~boyd/vmls) by Stephen Boyd and Lieven Vandenberghe
- [Gradient notes](https://web.stanford.edu/class/archive/cs/cs224n/cs224n.1194/readings/gradient-notes.pdf) of the Stanford class CS224n
- [Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980) by Diederik Kingma and Jimmy Ba
- for 5.16: the first papers on PageRank by Lawrence Page and Sergey Brin (1998), and [Google matrix analysis of directed networks](https://arxiv.org/abs/1409.0428) by Leonardo Ermann, Klaus Frahm and Dima Shepelyansky
- for 6.7: the lecture notes on gradient descent of [Cornell Tech](https://chen.tech.cornell.edu/ECE5290/assets/slides/Lec5.pdf) and the [University of Utah](https://www2.math.utah.edu/~bwang/mathds/Lecture5.pdf), and [Why Momentum Really Works](https://distill.pub/2017/momentum/) by Gabriel Goh
- for 6.11: [Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/) by Stephen Boyd and Lieven Vandenberghe, and the [lecture notes of MIT 6.7220](https://www.mit.edu/~gfarina/2025/67220s25_L07_kkt)
- for the part on overfitting in 6.12: [Underfitting and overfitting](https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html) in the scikit-learn manual
- the manuals of [NumPy](https://numpy.org/doc/stable/), [PyTorch](https://docs.pytorch.org/docs/main/notes/broadcasting.html) and [scikit-learn](https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html)

The idea to add the lessons 5.16, 6.7 and 6.11 came from a comparison with [Mathematical Pathways to Machine Learning](https://doi.org/10.5281/zenodo.21752763) by Xiantao Li (Penn State, license CC BY-NC 4.0).

No text was copied from them either. The examples were also worked out with NumPy, PyTorch and scikit-learn.

Formulas are drawn with [KaTeX](https://katex.org/) (MIT license). The letters are [Atkinson Hyperlegible Next](https://www.brailleinstitute.org/freefont/) by the Braille Institute, made to be easy to read. The pages are built with [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/).
