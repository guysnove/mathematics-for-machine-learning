---
title: The Sum Sign
idea: The big Σ is a short way to say "work this out for each number and add everything".
needs: ["2.9", "1.23"]
terms:
  summation notation: "The sign Σ with a start, an end and a term. It means: add all of these."
  index: "The letter that counts through the terms, often i."
  expected value: "The mean you expect in the long run: each value times its probability, all added."
---
How would you write the sum of all numbers from 1 to 1,000? You could write $1+2+3+\dots+1000$ and hope that the reader guesses the middle. The sum sign leaves no doubt.

## Read the sign

$$\sum_{i=1}^{4} i=1+2+3+4=10$$

This is **summation notation**. The large sign is the Greek letter S, called sigma. S stands for sum.

- Below it: where to start. Here $i=1$.
- Above it: where to stop. Here 4.
- Next to it: what to add each time.

The letter $i$ is the **index**. It counts 1, 2, 3, 4. For each value you work out the term. Then you add everything.

::: sim sigma
Build a sum
Each bar is one term. Change the start, the end and the term. What do you get for the odd numbers, 2i − 1? Start with $1$, then try $1+3$ and $1+3+5$. Do you know these numbers?
:::

If you can program, you know this already. It is a loop: start with 0, go through all $i$, and add the term.

::: ask
Q: What is $\sum_{i=1}^{4} i^2$?
A: 30 := 1+4+9+16
H: First square each number, then add.
S: $1+4+9+16=30$
W: 100 :: You added first and then squared. Square each term.
W: 16 :: This is only the last term.
:::

## Data

With data $x_1,x_2,\dots,x_n$, the sum of all values is $\sum_{i=1}^{n} x_i$. The mean and the variance from [[1.23]] become two short lines:

$$\bar{x}=\frac{1}{n}\sum_{i=1}^{n} x_i\qquad\text{variance}=\frac{1}{n}\sum_{i=1}^{n}(x_i-\bar{x})^2$$

The sign $\bar{x}$ is read "x bar" and stands for the mean.

## Rules

::: rule Three rules for sums
A constant factor may go in front: $\sum c\,x_i=c\sum x_i$

A sum may be split: $\sum(x_i+y_i)=\sum x_i+\sum y_i$

The same number $c$, added $n$ times, is $nc$.
:::

But a square may not go outside. For 1, 2, 3 the sum of the squares is $1+4+9=14$. The square of the sum is $6^2=36$.

## What to expect

You roll a die many times. What is the mean? Multiply each value by its probability and add:

$$1\times\frac{1}{6}+2\times\frac{1}{6}+3\times\frac{1}{6}+4\times\frac{1}{6}+5\times\frac{1}{6}+6\times\frac{1}{6}=\frac{21}{6}=3.5$$

This is the **expected value**. No single roll gives 3.5. But the mean of many rolls comes close to it.

::: note Where this leads
Almost every formula in machine learning has a sum sign. "Mean squared error" is $\frac{1}{n}\sum(\text{guess}_i-\text{real}_i)^2$. Read it slowly: for each example take the error, square it, add them all, divide by how many there are.
:::

::: example Use the rules
Q: Work out $\sum_{i=1}^{4}(3i+2)$.
S: Split: $3\sum i+\sum 2$.
S: $3\times 10+4\times 2=30+8=38$
S: Check directly: $5+8+11+14=38$.
A: 38.
:::

::: example A table of stars
Q: Of 10 customers, 2 give 1 star, 5 give 2 stars, 3 give 3 stars. With $f_i$ for "how many", the mean is $\frac{\sum x_if_i}{\sum f_i}$. Work it out.
S: Top: $1\times 2+2\times 5+3\times 3=21$.
S: Bottom: $2+5+3=10$.
A: $21\div 10=2.1$ stars.
:::

%% Sum(3*k+2,(k,1,4)).doit() == 38
%% Sum(k**2,(k,1,4)).doit() == 30
%% Sum(2*k-1,(k,1,5)).doit() == 25
%% Sum(k/6,(k,1,6)).doit() == 7/2

## Practice

::: practice
Q: $\sum_{i=1}^{3} 4i$
A: 24 := 4*(1+2+3)
H: The terms are 4, 8 and 12.
S: $4+8+12=24$
W: 12 :: This is only the last term.

Q: $\sum_{k=2}^{5} k$
A: 14 := 2+3+4+5
H: Look where $k$ starts.
S: $2+3+4+5=14$
W: 15 :: The sum starts at 2, not at 1.

Q: $\sum_{i=1}^{6} 3$
A: 18 := 6*3
H: The term is always 3. How many times?
S: 3 is added six times: $6\times 3=18$.
W: 3 :: There are six terms, and each of them is 3.

Q: The data are 3, 6, 9.
A: $\sum x_i$ || 18 := 3+6+9
A: Mean || 6 := (3+6+9)/3
H: Add, then divide by 3.
S: $3+6+9=18$ and $18\div 3=6$.

Q: A game pays 10 dollars with probability 0.2 and nothing otherwise. What is the expected value?
A: 2 := 10*0.2+0*0.8 !udollars
H: Each value times its probability.
S: $10\times 0.2+0\times 0.8=2$
W: 10 :: You win 10 only in one of five games.

Q: Which one is $2+4+6+8$?
A: [ ] $\sum_{i=1}^{8} i$ :: This adds all numbers from 1 to 8, also the odd ones.
A: [x] $\sum_{i=1}^{4} 2i$ :: Yes. The terms are 2, 4, 6 and 8.
A: [ ] $\sum_{i=2}^{8} 2i$ :: This starts with 4 and goes up to 16.
S: There are four terms, and the term number $i$ is $2i$.
:::

## Common mistakes

::: mistakes
$\sum x_i^2$ is the same as $(\sum x_i)^2$. => For 1, 2, 3 one is 14 and the other is 36.
Always starting at 1. => Read the number below the sign.
:::
