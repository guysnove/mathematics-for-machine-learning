---
title: Continuity
idea: A function is continuous if you can draw it without lifting the pencil.
needs: ["4.1"]
terms:
  continuous: "A function is continuous at a if the limit at a equals f(a)."
  intermediate value theorem: "A continuous function takes every value between two of its values."
---
At age 7 you were 120 centimeters tall, and at age 20 you were 175. Were you ever exactly 150? Certainly. Height does not jump. Parking fees do: 2 dollars, then suddenly 4. This difference is what continuity is about.

## No holes, no jumps

A function is **continuous** at $a$ if three things are true:

1. $f(a)$ exists.
2. The limit at $a$ exists.
3. The two are equal.

In one line: $\displaystyle\lim_{x\to a}f(x)=f(a)$.

These are the most common ways it can fail:

- A **hole**: the limit exists, but the point is missing, or it lies at a different height. You can repair it by putting the point in the right place.
- A **jump**: the two sides arrive at different heights.
- An **infinite** break: the values run away, as with $\frac{1}{x}$ at 0.

::: sim glue
Join two pieces
The blue line ends at x = 3, and the yellow curve starts there. Change the slope of the line until the two meet.
:::

Lines, parabolas and all other polynomials are continuous everywhere, and so is $e^x$. A fraction is continuous except where its bottom is 0. The logarithm is continuous for all $x>0$.

::: ask
Q: For which $k$ is this function continuous at 3? $f(x)=kx+1$ for $x<3$, and $f(x)=x^2-2$ for $x\ge 3$.
A: $k=$ || 2 := solve(3*k+1-7,k)[0]
H: Both pieces must have the same height at 3.
S: Right piece: $3^2-2=7$. Left piece: $3k+1$.
S: $3k+1=7$ gives $k=2$.
:::

## Every value in between

::: rule Intermediate value theorem
If $f$ is continuous from $a$ to $b$, it takes every value between $f(a)$ and $f(b)$ at least once.
:::

This is the **intermediate value theorem**. It gives us a simple way to solve equations that no formula can solve easily. Take $x^3+x-1=0$. For $x=0$ the left side is $-1$, below zero. For $x=1$ it is 1, above zero. So somewhere between 0 and 1 it is exactly 0.

::: sim bisect
Trap the solution
The blue point is below 0 and the pink one is above. Cut the interval in half and keep the half with the solution. How many cuts do you need for a gap below 0.001?
:::

## Two kinds of random numbers

The number of emails you get today can be 3 or 4, but not 3.5. It is **discrete**. The time until the next email can be any positive number. It is **continuous**. For a continuous quantity with a density, the probability of one exact value is 0. You need at least a small interval to get a probability above 0. You will see why in [[4.10]].

::: note Where this leads
"Is it a cat, yes or no?" is a jump: 0 or 1. A tiny change of the model often changes nothing, and then suddenly everything. That is terrible for learning. So models give a smooth score between 0 and 1 instead. A smooth score tells you if you are getting warmer.
:::

::: example Fill the hole
Q: $f(x)=\frac{x^2+x-6}{x-2}$ has a hole at 2. Which value repairs it?
S: $x^2+x-6=(x-2)(x+3)$. Near 2, $f(x)=x+3$.
S: The limit is $2+3=5$.
A: Set $f(2)=5$. Then the function is continuous.
:::

::: example Is there a solution?
Q: Show that $x^3-4x+1=0$ has a solution between 0 and 1.
S: The left side is a polynomial, so it is continuous.
S: At 0 it is 1, above zero. At 1 it is $1-4+1=-2$, below zero.
A: By the intermediate value theorem, it is 0 somewhere between.
:::

%% limit((x**2+x-6)/(x-2),x,2) == 5
%% 1-4+1 == -2
%% real_roots(x**3+x-1)[0] ~ 0.6823

## Practice

::: practice
Q: Where is $\frac{x-4}{x^2-x-6}$ not continuous? Type both numbers.
A: -2, 3 := solve(x^2-x-6,x) !set
H: Where is the bottom 0?
S: $x^2-x-6=(x-3)(x+2)$, which is 0 for 3 and $-2$.
W: 4 :: At 4 the top is 0. That is allowed.

Q: Which value repairs $\frac{x^2-1}{x+1}$ at $x=-1$?
A: -2 := limit((x^2-1)/(x+1),x,-1)
H: Cancel $x+1$.
S: What is left is $x-1$, and at $-1$ this is $-2$.

Q: $f(x)=ax^2$ for $x<2$ and $f(x)=x+6$ for $x\ge 2$. For which $a$ is it continuous?
A: $a=$ || 2 := solve(4*a-8,a)[0]
H: Compare the heights at 2.
S: $4a=2+6=8$, so $a=2$.

Q: Which kind of break does $\frac{1}{x-2}$ have at 2?
A: [ ] A hole that you can repair :: The values don't come closer to any number.
A: [ ] A jump from one height to another :: The sides don't arrive at any height.
A: [x] An infinite break :: Yes. The values grow or fall without end.
S: Near 2 you divide by a tiny number, so the values become huge.

Q: Which quantity is discrete?
A: [x] Emails in an hour :: Yes. You count them: 0, 1, 2 and so on.
A: [ ] The height of a tree :: It can be any value in an interval.
A: [ ] The time a page needs to load :: Time can be any positive number.
S: Discrete quantities jump from one value to the next. You count them.

Q: You halve an interval of length 1 ten times. How long is it then? Give a fraction.
A: 1/1024 := (1/2)^10 !simplest
H: $\left(\frac{1}{2}\right)^{10}$
S: $\frac{1}{2^{10}}=\frac{1}{1024}$, less than one thousandth.
:::

## Common mistakes

::: mistakes
If the limit exists, the function is continuous. => $f(a)$ must also exist and be equal to the limit.
Using the intermediate value theorem for a function with a jump. => A jump can skip the value you are looking for.
:::
