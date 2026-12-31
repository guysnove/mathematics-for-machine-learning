---
title: Linear Equations
idea: An equation is a pair of level scales. Do the same on both sides until the unknown stands alone.
needs: ["2.3"]
terms:
  solution: "A value that makes an equation true."
  linear equation: "An equation in which the unknown appears only to the first power."
---
You think of a number, double it, and add 1. The result is 9. Which number was it? You can go backwards in your head: 9, take away 1, half of it, 4. Algebra writes down exactly this thought.

## What a solution is

$$2x+1=9$$

A **solution** is a value that makes the equation true. $x=4$ is a solution, because $2\times 4+1=9$. $x=3$ is not, because $2\times 3+1=7$.

In a **linear equation** the unknown appears only as $x$, never as $x^2$ or with a higher power.

## Keep the scales level

An equation is like a pair of scales. Both sides weigh the same. If you do the same thing on both sides, they stay level.

::: sim scales
Find x with the scales
Each yellow block is x. Each blue ball weighs 1. Take away the same on both sides until one x stands alone. Then try the other equations.
:::

::: rule Solve a linear equation
Do the same on both sides. You may add, subtract, multiply, or divide by a number that is not 0. Your goal is: $x$ = a number.
:::

::: why why the solution stays the same
Suppose $x=5$ makes $3x+5=20$ true. Then both sides are the same number, 20. If you take 5 away from the same number twice, you get the same number twice. So $x=5$ also makes $3x=15$ true.

It also works backwards. You can add the 5 again and return to the first equation. So no solution is lost, and no new one appears. This is why you may not multiply both sides by 0. Then you get $0=0$, and there is no way back.
:::

With $3x+5=20$ you go backwards. The 5 was added last, so remove it first:

$$3x=15\quad\text{and then}\quad x=5$$

If $x$ is on both sides, bring it to one side. For $5x-3=2x+9$, take away $2x$ on both sides: $3x-3=9$. Then $3x=12$ and $x=4$.

If there are brackets, open them first. If there are fractions, multiply both sides by the bottom number.

Always check. Put your solution into the first equation: $5\times 4-3=17$ and $2\times 4+9=17$. Both sides agree.

::: ask
Q: Solve $4x+3=31$.
A: $x=$ || 7 := (31-3)/4
H: What was done last to $4x$? Undo that first.
S: Take away 3: $4x=28$.
S: Divide by 4: $x=7$. Check: $4\times 7+3=31$.
W: 8.5 :: You added 3. It must be taken away on both sides.
:::

## Two special cases

Sometimes $x$ disappears.

- Take away $x$ on both sides of $x+3=x+5$. Now 3 stands on the left and 5 on the right. This is never true, so there is **no solution**.
- $2(x+1)=2x+2$ becomes $2=2$. This is always true, so **every number** is a solution.

## Worked examples

::: example Brackets on one side
Q: Solve $3(2x+1)=4x+13$.
S: Open the bracket: $6x+3=4x+13$.
S: Take away $4x$ on both sides: $2x+3=13$.
S: Take away 3: $2x=10$. Divide by 2: $x=5$.
S: Check: $3\times(2\times 5+1)=33$ and $4\times 5+13=33$.
A: $x=5$.
:::

::: example A missing value
Q: The mean of 4, 7 and $x$ is 6. What is $x$?
S: Write it down: $\frac{4+7+x}{3}=6$.
S: Multiply both sides by 3: $11+x=18$.
S: Take away 11: $x=7$. Check: $(4+7+7)\div 3=6$.
A: $x=7$.
:::

::: example Two trains
Q: Two towns are 300 kilometers apart. At the same moment, a train leaves each town toward the other one. One drives 70 kilometers in an hour, and the other one 80. After how many hours do they meet? How far has the first train gone?
S: Give the unknown a name: they meet after $t$ hours.
S: The first train has gone $70t$ kilometers and the second one $80t$. Together they have covered the whole way: $70t+80t=300$.
S: $150t=300$, so $t=2$.
S: The first train has gone $70\times 2=140$ kilometers. Check: $140+160=300$.
A: After 2 hours. The first train has gone 140 kilometers.
:::

%% solve(3*(2*x+1)-(4*x+13),x) == [5]
%% solve(5*x-3-(2*x+9),x) == [4]
%% solve(3*x+5-20,x) == [5]
%% solve((4+7+x)/3-6,x) == [7]

## In machine learning

::: note
In this lesson you find the exact answer in a few steps. For most large models, such as neural networks, there is no such short way. Training starts with a guess and improves it, again and again. But the question is the same: which numbers make this fit?
:::

## Practice

::: practice
Q: Solve $x-9=4$.
A: $x=$ || 13 := solve(x-9-4,x)[0]
H: Add 9 on both sides.
S: $x=4+9=13$
W: -5 :: You took 9 away. To undo $-9$, add 9.

Q: Solve $6x=-42$.
A: $x=$ || -7 := solve(6*x+42,x)[0]
H: Divide both sides by 6.
S: $-42\div 6=-7$

Q: Solve $10-3x=1$.
A: $x=$ || 3 := solve(10-3*x-1,x)[0]
H: Take away 10 on both sides. The sign of $3x$ stays negative.
S: $-3x=-9$, and dividing by $-3$ gives $x=3$.
W: -3 :: Look at the signs: $-9\div(-3)$ is positive.

Q: Solve $2x+5=7x-15$.
A: $x=$ || 4 := solve(2*x+5-7*x+15,x)[0]
H: Take away $2x$ on both sides.
S: $5=5x-15$. Add 15: $20=5x$. So $x=4$.

Q: Solve $5(x-1)=3(x+3)$.
A: $x=$ || 7 := solve(5*(x-1)-3*(x+3),x)[0]
H: Open both brackets first.
S: $5x-5=3x+9$. Then $2x=14$ and $x=7$.

Q: Solve $\frac{x}{5}-2=1$.
A: $x=$ || 15 := solve(x/5-2-1,x)[0]
H: First add 2. Then multiply by 5.
S: $\frac{x}{5}=3$, so $x=15$.
W: 5 :: You forgot the 2. First add 2 on both sides.
:::

## Common mistakes

::: mistakes
From $x+7=12$ follows $x=19$. => Undo the plus with a minus: $x=12-7=5$.
From $2x+6=10$ follows $x+6=5$. => Divide every term by 2: $x+3=5$.
Stopping without a check. => Put the solution into the first equation. It takes ten seconds.
:::

## On your own

::: own
Q: A father is 36 years old and his daughter is 8. In how many years will he be exactly three times as old as she is?
A: 6 := (36-24)/2
S: In $x$ years he is $36+x$ and she is $8+x$. So $36+x=3(8+x)$.
S: Open the bracket: $36+x=24+3x$.
S: Take away $x$ and 24: $12=2x$, so $x=6$.
S: Check: he is 42 and she is 14, and $3\times 14=42$.
:::

## Explain it yourself

::: tell
Q: One equation ends with "0 equals 5", and another one with "5 equals 5". What does each ending tell you about the solutions, and why?
S: "0 equals 5" is never true. No value of $x$ can change that, so there is no solution.
S: "5 equals 5" is always true. It does not depend on $x$, so every number is a solution.
S: In both cases $x$ has disappeared, because both sides had the same amount of $x$.
:::
