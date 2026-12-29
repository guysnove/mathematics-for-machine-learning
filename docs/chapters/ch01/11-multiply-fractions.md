---
title: Multiplying and Dividing Fractions
idea: Multiply top with top and bottom with bottom. To divide, turn the second fraction over and multiply.
needs: ["1.7", "1.9"]
terms:
  reciprocal: "The fraction turned over. The reciprocal of 3/4 is 4/3. A number times its reciprocal is 1."
---
A cake is half eaten. You take half of the rest. How much of the whole cake do you have? Half of a half is a quarter. Without noticing, you have multiplied two fractions.

## "Of" means times

$$\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$$

In the same way, $\frac{2}{3}$ of 12 is $\frac{2}{3}\times 12=8$.

::: sim area
A part of a part
The yellow side takes a part of the rows. The blue side takes a part of the columns. Green squares are in both. Count the green squares, then count all squares.
:::

For $\frac{2}{3}\times\frac{3}{4}$, the square is cut into $3\times 4=12$ equal parts, and $2\times 3=6$ of them are green:

$$\frac{2}{3}\times\frac{3}{4}=\frac{6}{12}=\frac{1}{2}$$

::: rule Multiply fractions
Multiply the top numbers. Multiply the bottom numbers. You do not need a common denominator.
:::

You can keep the numbers small by making them simpler first. In $\frac{4}{9}\times\frac{3}{8}$, divide the 4 and the 8 by 4, and the 3 and the 9 by 3. What is left is $\frac{1}{3}\times\frac{1}{2}=\frac{1}{6}$.

## Times can make smaller

Many people believe that multiplying always makes a number larger. Try $12\times\frac{1}{2}=6$. You took half of 12, so of course the answer is smaller.

Start with a positive number:

- Times a number greater than 1: the result grows.
- Times 1: nothing changes.
- Times a number between 0 and 1: the result shrinks.

## Dividing

$3\div\frac{1}{2}$ asks: how many halves fit into 3? Every whole holds two halves, so six:

$$3\div\frac{1}{2}=6$$

The **reciprocal** of a fraction is the fraction turned over. (Only 0 has no reciprocal, because nothing can be divided by 0.) The reciprocal of $\frac{1}{2}$ is $\frac{2}{1}$, which is 2. And indeed $3\times 2=6$ too.

::: rule Divide by a fraction
Keep the first number. Turn the second fraction over. Multiply.

$$\frac{3}{4}\div\frac{1}{8}=\frac{3}{4}\times\frac{8}{1}=\frac{24}{4}=6$$
:::

::: why why dividing turns the fraction over
Take $6\div\frac{2}{3}$. The question is: how many times do 2 thirds fit into 6?

First count single thirds. Each whole holds 3 of them, so 6 wholes hold $6\times 3=18$ thirds. But you need 2 thirds for each group. So divide by 2: $18\div 2=9$ groups.

You have multiplied by 3 and divided by 2. That is the same as multiplying by $\frac{3}{2}$, the fraction turned over.
:::

::: ask
Q: Without a calculation: is $6\div\frac{3}{5}$ larger or smaller than 6?
A: [x] Larger :: Yes. A piece of three fifths is smaller than 1, so more than 6 pieces fit into 6.
A: [ ] Smaller :: Dividing by a number greater than 1 makes 6 smaller. But three fifths is less than 1.
A: [ ] Equal to 6 :: Only dividing by 1 keeps the 6.
S: $6\div\frac{3}{5}=6\times\frac{5}{3}=10$. More than 6 pieces fit, because each piece is smaller than 1.
:::

## Mixed numbers

Turn mixed numbers into single fractions first:

$$1\frac{1}{2}\times 2\frac{2}{3}=\frac{3}{2}\times\frac{8}{3}=\frac{24}{6}=4$$

## Worked examples

::: example Make it simpler first
Q: Work out $\frac{5}{6}\times\frac{3}{10}$.
S: Divide the 5 and the 10 by 5: they become 1 and 2.
S: Divide the 3 and the 6 by 3: they become 1 and 2.
S: What is left: $\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$.
A: $\frac{1}{4}$.
:::

::: example Pieces of ribbon
Q: A ribbon is $3\frac{3}{4}$ meters long. Each piece should be $\frac{3}{4}$ of a meter long. How many pieces do you get?
S: How many times does $\frac{3}{4}$ fit? That is a division. As a single fraction, $3\frac{3}{4}=\frac{15}{4}$.
S: $\frac{15}{4}\div\frac{3}{4}=\frac{15}{4}\times\frac{4}{3}=\frac{60}{12}=5$
A: 5 pieces.
:::

::: example The rest of the rest
Q: Lena spends $\frac{1}{3}$ of her money on a book. Then she spends $\frac{3}{4}$ of the rest on a ticket. She has \$5 left. How much money did she have at the start?
S: After the book, $\frac{2}{3}$ of the money is left.
S: After the ticket, $\frac{1}{4}$ of this rest is left: $\frac{1}{4}\times\frac{2}{3}=\frac{2}{12}=\frac{1}{6}$ of all the money.
S: $\frac{1}{6}$ of the money is \$5. So all of it is $6\times 5=30$ dollars.
S: Check: 10 dollars for the book, 20 are left, 15 for the ticket, and 5 are left.
A: \$30.
:::

## In machine learning

::: note
The chance of heads on a fair coin is $\frac{1}{2}$. The second throw knows nothing about the first one, so the chances are multiplied. The chance of heads two times in a row is $\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$. Multiplied chances get small very fast. A language model that works with long sentences meets this problem, and logarithms solve it.
:::

## Practice

::: practice
Q: $\frac{2}{3}\times\frac{4}{5}$, as a fraction.
A: 8/15 := (2/3)*(4/5) !fraction
H: Top times top, bottom times bottom.
S: $\frac{2}{3}\times\frac{4}{5}=\frac{8}{15}$

Q: $\frac{6}{7}\times\frac{14}{15}$, in simplest form.
A: 4/5 := (6/7)*(14/15) !simplest
H: 7 divides 14, and 3 divides both 6 and 15.
S: Make it simpler first: $\frac{6}{7}\times\frac{14}{15}=\frac{2}{1}\times\frac{2}{5}=\frac{4}{5}$.

Q: $4\div\frac{2}{3}$
A: 6 := 4/(2/3)
H: Turn the second fraction over.
S: $4\div\frac{2}{3}=4\times\frac{3}{2}=\frac{12}{2}=6$
W: 8/3 :: You multiplied without turning the fraction over.

Q: $\frac{7}{10}\div\frac{2}{5}$, as a mixed number.
A: 1 3/4 := (7/10)/(2/5) !mixed
H: Keep the first, turn the second over, multiply.
S: $\frac{7}{10}\times\frac{5}{2}=\frac{35}{20}=\frac{7}{4}$
S: $\frac{7}{4}=1\frac{3}{4}$

Q: $2\frac{1}{4}\times 1\frac{1}{3}$
A: 3 := (9/4)*(4/3)
H: First write both as single fractions.
S: $\frac{9}{4}\times\frac{4}{3}=\frac{36}{12}=3$
W: 25/12 :: You multiplied the wholes and the fractions separately. That leaves out some of the parts.

Q: $\frac{3}{5}$ of all families in a town have a pet. $\frac{2}{3}$ of these families have a dog. Which fraction of all families has a dog?
A: 2/5 := (2/3)*(3/5) !fraction
H: It is two thirds of three fifths.
S: $\frac{2}{3}\times\frac{3}{5}=\frac{6}{15}=\frac{2}{5}$
:::

## Common mistakes

::: mistakes
Turning over the first fraction when you divide. => Turn over only the second one: $\frac{3}{4}\div\frac{1}{8}=\frac{3}{4}\times 8$.
$1\frac{1}{2}\times 2\frac{2}{3}=2\frac{1}{3}$ => Write single fractions first: $\frac{3}{2}\times\frac{8}{3}=4$.
:::

## On your own

::: own
Q: A ball drops from a height of 4 meters. After every bounce it reaches $\frac{3}{4}$ of the height before. How high does it come after the third bounce, as a fraction of a meter?
A: 27/16 := 4*(3/4)^3 !fraction
S: First bounce: $\frac{3}{4}\times 4=3$ meters.
S: Second bounce: $\frac{3}{4}\times 3=\frac{9}{4}$ meters.
S: Third bounce: $\frac{3}{4}\times\frac{9}{4}=\frac{27}{16}$ meters. That is a bit less than 2.
:::

## Explain it yourself

::: tell
Q: $8\div\frac{1}{4}$ is 32. A friend finds this strange: "I divide, and the number gets larger?" Explain it.
S: Dividing asks how many times the second number fits into the first one.
S: A quarter is small, so many quarters fit into 8. Four of them fit into each whole.
S: So $8\times 4=32$. That is times the fraction turned over.
:::
