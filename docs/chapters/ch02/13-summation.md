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

::: why why a factor may go in front
Write a short sum in full, and you see the reason:

$$\sum_{i=1}^{3} c\,x_i=cx_1+cx_2+cx_3=c(x_1+x_2+x_3)$$

This is the distributive law from [[2.3]], used backwards. For the second rule you only change the order. In $(x_1+y_1)+(x_2+y_2)$ you may add all the $x$ first and then all the $y$.

A square is different. $(x_1+x_2)^2$ has the extra part $2x_1x_2$, so it is not $x_1^2+x_2^2$.
:::

But a square may not go outside. For 1, 2, 3 the sum of the squares is $1+4+9=14$. The square of the sum is $6^2=36$.

## What to expect

You roll a die many times. What is the mean? Multiply each value by its probability and add:

$$1\times\frac{1}{6}+2\times\frac{1}{6}+3\times\frac{1}{6}+4\times\frac{1}{6}+5\times\frac{1}{6}+6\times\frac{1}{6}=\frac{21}{6}=3.5$$

This is the **expected value**. No single roll gives 3.5. But the mean of many rolls comes close to it.

## Worked examples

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

::: example The sum of the first hundred numbers
Q: What is $\sum_{i=1}^{100} i$? Find it without adding 100 numbers.
S: Write the sum twice, one time forward and one time backward, under each other.
S: Each pair adds up to 101: 1 and 100, 2 and 99, 3 and 98, and so on.
S: There are 100 pairs, so the two sums together are $100\times 101=10100$.
S: One sum is half of it: $10100\div 2=5050$.
A: 5,050. In general, $\sum_{i=1}^{n} i=\frac{n(n+1)}{2}$.
:::

%% Sum(3*k+2,(k,1,4)).doit() == 38
%% Sum(k**2,(k,1,4)).doit() == 30
%% Sum(2*k-1,(k,1,5)).doit() == 25
%% Sum(k/6,(k,1,6)).doit() == 7/2

## In machine learning

::: note
Almost every formula in machine learning has a sum sign. "Mean squared error" is $\frac{1}{n}\sum(\text{guess}_i-\text{real}_i)^2$. Read it slowly: for each example take the error, square it, add them all, divide by how many there are.
:::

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
W: 10 :: You win 10 only with probability 0.2. That is one game in five on average, over many games.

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

## On your own

::: own
Q: For five values you know $\sum x_i=30$ and $\sum x_i^2=220$. What is $\sum(x_i-6)^2$?
A: 40 := 220-12*30+5*36
S: Expand each square: $(x_i-6)^2=x_i^2-12x_i+36$.
S: Split the sum: $\sum x_i^2-12\sum x_i+\sum 36$.
S: $220-12\times 30+5\times 36=220-360+180=40$
S: (The mean is $30\div 5=6$. So you have just found the sum of the squared distances from the mean.)
:::

## Explain it yourself

::: tell
Q: Explain the sign $\sum_{i=1}^{5}(2i+1)$ to somebody who has never seen it. What do you do, step by step?
S: The $i$ starts at 1 and counts up to 5.
S: For each value of $i$ you work out $2i+1$: this gives 3, 5, 7, 9 and 11.
S: Then you add everything. The result is 35.
:::
