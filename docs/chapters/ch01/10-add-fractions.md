---
title: Adding and Subtracting Fractions
idea: You can only count parts together when all of them have the same size.
needs: ["1.6", "1.9"]
terms:
  common denominator: "A bottom number that two fractions share, so that their parts have the same size."
---
You have a half pizza and a third of a pizza. How much is that together? You can't say "2 parts", because the parts have different sizes. First you must cut them into equal parts.

## Same size: just count

One fifth and two fifths are three fifths. It works like one apple and two apples:

$$\frac{1}{5}+\frac{2}{5}=\frac{3}{5}$$

::: why why the bottom number stays
The bottom number tells you the size of the parts, and that does not change. So never add the bottom numbers. If you did, $\frac{1}{2}+\frac{1}{2}$ would be $\frac{2}{4}$, which is only a half. But two halves make a whole.
:::

## Different sizes: cut first

::: sim addfrac
Make the parts equal
Choose two fractions. You can't count the parts yet. Now press "Cut into equal parts" and count.
:::

For $\frac{1}{2}+\frac{1}{3}$ we need a bottom number that works for both: 6. It is in the 2 times table and in the 3 times table. Such a number is a **common denominator**.

$$\frac{1}{2}+\frac{1}{3}=\frac{3}{6}+\frac{2}{6}=\frac{5}{6}$$

::: rule How to add or subtract fractions
1. Find a common denominator.
2. Write both fractions with it. Multiply the top and the bottom by the same number.
3. Add or subtract the top numbers. Keep the bottom number.
4. Make the answer simpler if you can.
:::

You can always multiply the two bottom numbers to get a common denominator. It may be larger than you need, but the answer is still correct.

::: ask
Q: What is $\frac{1}{3}+\frac{1}{4}$? Give a fraction.
A: 7/12 := 1/3+1/4 !fraction
H: 12 is in the 3 times table and in the 4 times table.
S: $\frac{1}{3}=\frac{4}{12}$ and $\frac{1}{4}=\frac{3}{12}$.
S: $\frac{4}{12}+\frac{3}{12}=\frac{7}{12}$
W: 2/7 :: You added the bottom numbers. Give both fractions the bottom number 12 first.
:::

## More than one whole

The answer can be greater than 1:

$$\frac{3}{4}+\frac{2}{3}=\frac{9}{12}+\frac{8}{12}=\frac{17}{12}=1\frac{5}{12}$$

With mixed numbers, add the wholes and the fractions separately: $2\frac{1}{3}+1\frac{1}{2}=3\frac{5}{6}$.

When you subtract, you sometimes have to open one whole. In $3\frac{1}{4}-1\frac{3}{4}$ you can't take 3 quarters from 1 quarter. Turn one whole into 4 quarters. Then $3\frac{1}{4}$ is 2 wholes and 5 quarters. Now it works:

$$3\frac{1}{4}-1\frac{3}{4}=1\frac{2}{4}=1\frac{1}{2}$$

## Worked examples

::: example Subtract
Q: Work out $\frac{3}{4}-\frac{1}{6}$.
S: 12 is in the 4 times table and in the 6 times table.
S: $\frac{3}{4}=\frac{9}{12}$ and $\frac{1}{6}=\frac{2}{12}$.
S: $\frac{9}{12}-\frac{2}{12}=\frac{7}{12}$
A: $\frac{7}{12}$.
:::

::: example How much pizza is left?
Q: You eat $\frac{3}{8}$ of a pizza at noon and $\frac{1}{4}$ in the evening. How much is left?
S: Eaten: $\frac{3}{8}+\frac{1}{4}=\frac{3}{8}+\frac{2}{8}=\frac{5}{8}$.
S: The whole pizza is $\frac{8}{8}$. Left: $\frac{8}{8}-\frac{5}{8}=\frac{3}{8}$.
A: $\frac{3}{8}$ of the pizza.
:::

::: example Two pipes
Q: One pipe fills a tank in 3 hours. Another pipe fills it in 4 hours. Both are open for one hour. Which fraction of the tank is still empty?
S: In one hour the first pipe fills $\frac{1}{3}$ of the tank, and the second one $\frac{1}{4}$.
S: Together: $\frac{1}{3}+\frac{1}{4}=\frac{4}{12}+\frac{3}{12}=\frac{7}{12}$.
S: Empty: $\frac{12}{12}-\frac{7}{12}=\frac{5}{12}$.
A: $\frac{5}{12}$ of the tank.
:::

## In machine learning

::: note
In a survey, everybody chooses exactly one answer. $\frac{1}{4}$ of the people choose A and $\frac{1}{3}$ choose B. Then $\frac{7}{12}$ choose A or B, and $1-\frac{7}{12}=\frac{5}{12}$ choose something else. You will use exactly this for probabilities in [[1.22]].
:::

## Practice

::: practice
Q: $\frac{3}{7}+\frac{2}{7}$, as a fraction.
A: 5/7 := 3/7+2/7 !fraction
H: The parts already have the same size.
S: $\frac{3}{7}+\frac{2}{7}=\frac{5}{7}$
W: 5/14 :: Keep the bottom number. Only the top numbers are added.

Q: $\frac{7}{10}-\frac{3}{10}$, in simplest form.
A: 2/5 := 7/10-3/10 !simplest
H: Subtract the top numbers. Then make the fraction simpler.
S: $\frac{7}{10}-\frac{3}{10}=\frac{4}{10}=\frac{2}{5}$

Q: $\frac{5}{6}-\frac{1}{2}$, in simplest form.
A: 1/3 := 5/6-1/2 !simplest
H: Write $\frac{1}{2}$ with the bottom number 6.
S: $\frac{5}{6}-\frac{3}{6}=\frac{2}{6}=\frac{1}{3}$

Q: $\frac{2}{5}+\frac{3}{4}$, as a mixed number.
A: 1 3/20 := 2/5+3/4 !mixed
H: A common denominator is 20.
S: $\frac{2}{5}+\frac{3}{4}=\frac{8}{20}+\frac{15}{20}=\frac{23}{20}$
S: $\frac{23}{20}=1\frac{3}{20}$
W: 5/9 :: You added the top numbers and the bottom numbers. The parts have different sizes.

Q: $3\frac{1}{2}-1\frac{2}{3}$, as a mixed number.
A: 1 5/6 := 7/2-5/3 !mixed
H: Write both as single fractions first: $\frac{7}{2}$ and $\frac{5}{3}$.
S: $\frac{7}{2}-\frac{5}{3}=\frac{21}{6}-\frac{10}{6}=\frac{11}{6}$
S: $\frac{11}{6}=1\frac{5}{6}$

Q: In a survey $\frac{2}{5}$ of the people like tea best and $\frac{1}{3}$ like coffee best. All the others like water best. Which fraction likes water best?
A: 4/15 := 1-2/5-1/3 !fraction
H: The whole group is 1. First add tea and coffee.
S: Tea or coffee: $\frac{6}{15}+\frac{5}{15}=\frac{11}{15}$.
S: Water: $1-\frac{11}{15}=\frac{4}{15}$.
W: 11/15 :: This is tea and coffee together. What is left of the whole group?
:::

## Common mistakes

::: mistakes
$\frac{1}{3}+\frac{1}{3}=\frac{2}{6}$ => $\frac{1}{3}+\frac{1}{3}=\frac{2}{3}$. The size of the parts stays the same.
$\frac{1}{2}=\frac{1}{6}$ when you look for a common denominator. => Multiply both numbers: $\frac{1}{2}=\frac{3}{6}$.
:::

## On your own

::: own
Q: Find the sum $\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\frac{1}{16}$ as a fraction. How much is missing to 1?
A: sum || 15/16 := 1/2+1/4+1/8+1/16 !fraction
A: missing || 1/16 := 1/16
S: All bottom numbers fit into 16: $\frac{8}{16}+\frac{4}{16}+\frac{2}{16}+\frac{1}{16}=\frac{15}{16}$.
S: Missing to 1: $\frac{16}{16}-\frac{15}{16}=\frac{1}{16}$. It is always as much as the last piece.
:::

## Explain it yourself

::: tell
Q: A friend adds $\frac{1}{2}$ and $\frac{1}{3}$ and gets $\frac{2}{5}$. Without the right answer: how can you see that this is wrong? And why must the parts have the same size?
S: $\frac{2}{5}$ is less than a half. But one part alone is already a half, so the sum must be more.
S: You can count parts only if they have the same size, as you can't count halves and thirds together as "2 parts".
S: The bottom number is the name of the size. It is not an amount to add.
:::
