---
title: Sequences and Series
idea: You can add endlessly many numbers and still get an ordinary number, if they shrink fast enough.
needs: ["4.1", "2.13", "2.11"]
terms:
  sequence: "A list of numbers in a fixed order, which may go on forever."
  series: "The sum of a sequence, often with endlessly many terms."
  geometric series: "A series in which each term is the one before times a fixed factor r."
  geometric distribution: "The probabilities for the number of tries until the first success."
---
Eat half of a cake. Then half of what is left. Then half of that. You eat forever, and you never eat more than one cake. So $\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\dots$ should be 1. Can a sum without an end really have an answer?

## Lists

A **sequence** is a list of numbers in order: $a_1,a_2,a_3,\dots$ Some come closer and closer to one number. $\frac{1}{n}$ goes to 0. $\frac{3n+2}{n+5}$ goes to 3 (divide the top and the bottom by $n$). Such a sequence **converges**. Others, such as 1, 2, 4, 8, do not.

## Sums without an end

A **series** is the sum of a sequence. How can you add endlessly many terms? Add the first one, the first two, the first three, and look at where these partial sums go:

$$0.5,\quad 0.75,\quad 0.875,\quad 0.9375,\quad\dots$$

They go to 1. So we say that the series has the sum 1.

::: sim series
Add more and more terms
The first term is 1, and each term is the one before times r. Add terms. Then change r. When does the sum settle down, and when does it run away?
:::

If each term is the one before times a fixed factor $r$, we have a **geometric series**.

::: rule Geometric series
If $-1<r<1$, then

$$a+ar+ar^2+ar^3+\dots=\frac{a}{1-r}$$

For all other $r$ (and $a$ not 0) there is no sum.
:::

Why is this true? Add only the first $n$ terms and call the sum $S$. Then multiply $S$ by $r$ and write it below:

$$S=a+ar+ar^2+\dots+ar^{n-1}$$

$$rS=\quad\ \ ar+ar^2+\dots+ar^{n-1}+ar^n$$

Take the second line away from the first. Nearly everything cancels: $S-rS=a-ar^n$. The left side is $(1-r)S$, so

$$S=\frac{a\,(1-r^n)}{1-r}$$

This is the sum of the first $n$ terms, for every $r$ except 1. Now let $n$ grow. If $r$ lies between $-1$ and 1, then $r^n$ goes to 0, and $\frac{a}{1-r}$ is left.

For the cake, $a=\frac{1}{2}$ and $r=\frac{1}{2}$: $\frac{1/2}{1-1/2}=1$.

::: ask
Q: What is $4+2+1+\frac{1}{2}+\dots$?
A: 8 := 4/(1-1/2)
H: What is the factor from term to term?
S: $a=4$ and $r=\frac{1}{2}$, so $\frac{4}{1-\frac{1}{2}}=8$.
:::

The terms must go to 0. But this alone is not enough. $1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}+\dots$ grows beyond every number, only very slowly.

## Until the first success

You roll a die until the first 6 comes. No roll changes the next one, and each one has the same chance $p$ of success (above 0). The probability that the first success comes exactly in roll $k$ is: no success in the first $k-1$ rolls, then a success.

$$P(X=k)=(1-p)^{k-1}p$$

This is the **geometric distribution**. All these probabilities together are a geometric series with the sum $\frac{p}{1-(1-p)}=1$, as they must be.

The mean number of tries is $\frac{1}{p}$. For a 6 on a die, that is 6 rolls.

::: note Where this leads
A program that learns to play a game must value a reward now and a reward later. It often multiplies the reward by 0.99 for each step into the future. If it gets 1 point in every step forever, this is worth $\frac{1}{1-0.99}=100$ points. The geometric series turns "forever" into a number.
:::

::: example A repeating decimal
Q: Write $0.4545\dots$ as a fraction.
S: $0.4545\dots=0.45+0.0045+\dots$, so $a=0.45$ and $r=0.01$.
S: $\frac{0.45}{1-0.01}=\frac{0.45}{0.99}=\frac{45}{99}=\frac{5}{11}$
A: $\frac{5}{11}$.
:::

::: example The first miss
Q: A player makes 80% of her shots, and no shot changes the next one. What is the probability that the first miss comes exactly in the third shot?
S: She makes two and misses one: $0.8\times 0.8\times 0.2$.
A: 0.128.
:::

%% Sum(3*2**k,(k,0,5)).doit() == 3*(1-2**6)/(1-2)
%% Sum((1/2)**k,(k,1,oo)).doit() == 1
%% 45/99 == 5/11
%% 0.8*0.8*0.2 == 0.128
%% limit((3*n+2)/(n+5),n,oo) == 3
%% 1/(1-0.99) == 100

## Practice

::: practice
Q: Where does $\frac{5n}{2n+1}$ go when $n$ grows forever?
A: 5/2 := limit(5*n/(2*n+1),n,oo) !simplest
H: Divide the top and the bottom by $n$.
S: $\frac{5}{2+\frac{1}{n}}$ goes to $\frac{5}{2}$.

Q: What is $2+\frac{2}{3}+\frac{2}{9}+\dots$?
A: 3 := 2/(1-1/3)
H: $a=2$ and $r=\frac{1}{3}$.
S: $\frac{2}{1-\frac{1}{3}}=2\times\frac{3}{2}=3$

Q: Which series has a sum?
A: [ ] $1+\frac{3}{2}+\frac{9}{4}+\dots$ :: The factor is 1.5, so the terms grow.
A: [x] $1-\frac{1}{2}+\frac{1}{4}-\dots$ :: Yes. The factor is $-\frac{1}{2}$, and that lies between $-1$ and 1.
A: [ ] $1+1+1+\dots$ :: The factor is 1. The sum grows forever.
S: The factor must lie between $-1$ and 1. Here it is $-\frac{1}{2}$, and the sum is $\frac{1}{1+\frac{1}{2}}=\frac{2}{3}$.

Q: A machine fails each day with probability 0.1, independently. What is the probability that the first failure comes exactly on day 4? Give three digits after the point.
A: 0.073 := 0.9^3*0.1 !~0.0005
H: Three good days, then a failure.
S: $0.9^3\times 0.1=0.0729$

Q: On which day do you expect the first failure on average?
A: 10 := 1/0.1
H: The mean is $\frac{1}{p}$.
S: $\frac{1}{0.1}=10$

Q: The terms of a series go to 0. Does it have a sum for certain?
A: [ ] Yes :: Think of $1+\frac{1}{2}+\frac{1}{3}+\dots$
A: [x] No, they must also shrink fast enough :: Yes. The terms $\frac{1}{n}$ go to 0, but their sum grows without end.
A: [ ] No, a series never has a sum :: The cake series has the sum 1.
S: Going to 0 is needed, but not enough. In the words of [[3.9]]: necessary, but not sufficient.

Q: What is $3+6+12+24+48+96$? Use the formula for the first $n$ terms.
A: 189 := 3*(1-2^6)/(1-2)
H: $a=3$, $r=2$, and there are 6 terms.
S: $\frac{3(1-2^6)}{1-2}=\frac{3\times(-63)}{-1}=189$
:::

## Common mistakes

::: mistakes
Endlessly many positive numbers always have an endless sum. => $\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\dots$ is 1.
Using $\frac{a}{1-r}$ for $r=2$. => It gives a negative number for $1+2+4+\dots$. The rule needs $r$ between $-1$ and 1.
:::
