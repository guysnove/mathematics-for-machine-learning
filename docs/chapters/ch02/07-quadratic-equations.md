---
title: Quadratic Equations
idea: An equation with x squared can have two solutions, one, or none.
needs: ["2.4", "1.20"]
terms:
  completing the square: "Adding a number so that one side of an equation becomes a square such as (x + 3)²."
  quadratic equation: "An equation that can be written as ax² + bx + c = 0, where a is not 0."
  discriminant: "The part under the root, b² − 4ac. It tells you how many solutions there are."
---
A square has an area of 25. Its side is 5. But the equation $x^2=25$ has another solution, because $(-5)^2=25$ too. As soon as a square appears, look for two answers.

## Take the root

$$x^2=25\quad\text{gives}\quad x=5\ \text{or}\ x=-5$$

We write $x=\pm 5$ and say "plus or minus 5". It works for a bracket as well. If $(x-3)^2=16$, then $x-3$ is 4 or $-4$, so $x$ is 7 or $-1$.

## Use the zero

A **quadratic equation** has the form $ax^2+bx+c=0$. The 0 on the right side is very useful. If a product is 0, one of the factors must be 0. So

$$(x-2)(x-3)=0$$

has the solutions 2 and 3. You can see them.

How do you get from $x^2-5x+6=0$ to this form? Look for two numbers whose product is 6 and whose sum is $-5$. These are $-2$ and $-3$, so $x^2-5x+6=(x-2)(x-3)$.

If there is no number at the end, take out $x$: $x^2-4x=x(x-4)$. The solutions are 0 and 4. Never divide by $x$ here, because you would lose the solution 0.

::: ask
Q: Solve $x^2+7x+12=0$. Type both solutions.
A: -4, -3 := solve(x^2+7*x+12,x) !set
H: Which two numbers have the product 12 and the sum 7?
S: 3 and 4, so $(x+3)(x+4)=0$.
S: The solutions are $-3$ and $-4$.
W: 3, 4 :: Look at the signs: $x+3=0$ gives $x=-3$.
:::

## The formula that always works

::: rule Quadratic formula
If $a$ is not 0, the solutions of $ax^2+bx+c=0$ are

$$x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}$$
:::

The part under the root, $b^2-4ac$, is the **discriminant**. It decides how many real solutions there are:

- positive: two solutions
- zero: one solution
- negative: no real solution

::: sim parabola
Where the curve meets the axis
The curve shows the left side of the equation for every x. The solutions are the points where it is 0. Move c up slowly. When do the two points meet, and when do they disappear?
:::

## Where does the formula come from?

It comes from one good idea: turn the left side into a square. Take $x^2+6x+5=0$.

1. Bring the 5 to the other side: $x^2+6x=-5$.
2. You know from [[2.3]] that $(x+3)^2=x^2+6x+9$. So a 9 is missing. (Half of 6 is 3, and $3^2=9$.) Add it on both sides: $x^2+6x+9=4$.
3. Now the left side is a square: $(x+3)^2=4$. So $x+3$ is 2 or $-2$, and $x$ is $-1$ or $-5$.

This is called **completing the square**. Do the same three steps with letters. First divide $ax^2+bx+c=0$ by $a$. Half of $\frac{b}{a}$ is $\frac{b}{2a}$, so add its square on both sides:

$$\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}$$

::: why turn it into a square
Take the root on both sides, then take $\frac{b}{2a}$ away. What you get is the quadratic formula. So it is not magic. Somebody did these steps once for all equations.
:::

## Worked examples

::: example With the formula
Q: Solve $2x^2-3x-2=0$.
S: $a=2$, $b=-3$, $c=-2$.
S: Under the root: $(-3)^2-4\times 2\times(-2)=9+16=25$.
S: $x=\frac{3\pm 5}{4}$, which gives $\frac{8}{4}=2$ and $\frac{-2}{4}=-\frac{1}{2}$.
A: $x=2$ or $x=-\frac{1}{2}$.
:::

::: example Two tries
Q: You try something two times. Both tries have the same chance $p$, and the first one does not change the second one. The chance of at least one success is 0.75. What is $p$?
S: The chance of failing both times is $(1-p)^2$. So $1-(1-p)^2=0.75$.
S: $(1-p)^2=0.25$, so $1-p$ is 0.5 or $-0.5$.
S: This gives $p=0.5$ or $p=1.5$. A probability can't be 1.5.
A: $p=0.5$.
:::

::: example The width of a path
Q: A garden is 6 meters wide and 10 meters long. A path of the same width runs all around it, on the outside. The garden and the path together have an area of 140 square meters. How wide is the path?
S: The path has the width $x$. It is on both sides, so the whole area is $(6+2x)(10+2x)=140$.
S: Multiply out: $60+32x+4x^2=140$. So $4x^2+32x-80=0$. Divide by 4: $x^2+8x-20=0$.
S: Two numbers with the product $-20$ and the sum 8: they are 10 and $-2$. So $(x+10)(x-2)=0$.
S: The solutions are $-10$ and 2. A width can't be negative.
S: Check: $10\times 14=140$.
A: 2 meters.
:::

%% solve(x**2+6*x+5,x) == [-5,-1]
%% expand((x+b/(2*a))**2-(b**2-4*a*c)/(4*a**2)-(x**2+b/a*x+c/a)) == 0
%% solve(2*x**2-3*x-2,x) == [-1/2,2]
%% expand((x-2)*(x-3)) == x**2-5*x+6
%% solve((x-3)**2-16,x) == [-1,7]
%% solve(1-(1-p)**2-3/4,p) == [1/2,3/2]

## In machine learning

::: note
The error of a simple model, drawn as a curve, often has exactly this shape: one smooth valley. The lowest point of the valley is the best model. In Chapter 4 you will find it with calculus.
:::

## Practice

::: practice
Q: Solve $x^2=36$. Type both solutions.
A: -6, 6 := [-6,6] !set
H: Which numbers give 36 when you square them?
S: $6^2=36$ and $(-6)^2=36$.

Q: Solve $(x+1)(x-7)=0$. Type both solutions.
A: -1, 7 := solve((x+1)*(x-7),x) !set
H: One of the two brackets must be 0.
S: $x+1=0$ gives $-1$. $x-7=0$ gives 7.

Q: Solve $x^2-7x=0$. Type both solutions.
A: 0, 7 := solve(x^2-7*x,x) !set
H: Take out $x$.
S: $x(x-7)=0$, so $x=0$ or $x=7$.

Q: Solve $x^2-x-12=0$. Type both solutions.
A: -3, 4 := solve(x^2-x-12,x) !set
H: The product is $-12$ and the sum is $-1$.
S: $-4$ and 3 fit: $(x-4)(x+3)=0$. The solutions are 4 and $-3$.

Q: Solve $2x^2+5x-3=0$ with the formula. Type both solutions.
A: -3, 1/2 := solve(2*x^2+5*x-3,x) !set
H: Under the root you get $25+24$.
S: $\sqrt{25+24}=\sqrt{49}=7$
S: $x=\frac{-5\pm 7}{4}$, which gives $\frac{1}{2}$ and $-3$.

Q: How many real solutions does $x^2+2x+5=0$ have?
A: 0 := Poly(x^2+2*x+5,x).count_roots()
H: Work out $b^2-4ac$.
S: $2^2-4\times 1\times 5=4-20=-16$. This is negative, so there is no real solution.

Q: Complete the square: which number is missing in $x^2+8x+$ ___ $=(x+4)^2$?
A: 16 := 4^2
H: Take half of 8, and square it.
S: Half of 8 is 4, and $4^2=16$. Check: $(x+4)(x+4)=x^2+8x+16$.
W: 64 :: First take half of 8, then square.
:::

## Common mistakes

::: mistakes
$x^2=25$ has only the solution 5. => Also $-5$.
From $x^2=4x$ follows $x=4$. => Don't divide by $x$. The solutions are 0 and 4.
$(x+3)^2$ is $x^2+9$. => $(x+3)(x+3)=x^2+6x+9$.
:::

## On your own

::: own
Q: In a tournament, every team plays once against every other team. There are 45 games. How many teams are there?
A: 10 := (1+sqrt(1+4*90))/2
S: Each of the $n$ teams plays against $n-1$ others. That counts every game twice, so there are $\frac{n(n-1)}{2}$ games.
S: $\frac{n(n-1)}{2}=45$, so $n^2-n-90=0$.
S: Two numbers with the product $-90$ and the sum $-1$: $-10$ and 9. So $(n-10)(n+9)=0$.
S: Only 10 makes sense. Check: $10\times 9\div 2=45$.
:::

## Explain it yourself

::: tell
Q: How can you see, without solving, whether a quadratic equation has two solutions, one or none? Explain why this works.
S: Look at $b^2-4ac$, the part under the root.
S: If it is positive, the root gives a number to add and to subtract: two solutions. If it is 0, adding and subtracting give the same: one solution.
S: If it is negative, there is no real root, so there is no real solution. The curve does not touch the axis.
:::
