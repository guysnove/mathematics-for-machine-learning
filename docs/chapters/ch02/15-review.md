---
title: Review
idea: See how equations, functions, logarithms and sums work together.
needs: ["2.5", "2.6", "2.7", "2.14"]
---
At the start of this chapter a letter kept the place of a number. Now you can solve for it, draw it, let it grow, and add it up a thousand times with one sign. This lesson brings the parts together.

## Two phone plans

Plan A costs 20 dollars and 10 cents a minute. Plan B costs 35 dollars and 5 cents a minute. Which one is better? It depends on the minutes $m$.

::: sim plans
Which plan is cheaper?
Move the minutes and watch the two points. Where do the lines cross? Then make plan A more expensive and see where that point goes.
:::

As functions: $A(m)=20+0.1m$ and $B(m)=35+0.05m$. They cost the same when

$$20+0.1m=35+0.05m$$

So $0.05m=15$ and $m=300$. Below 300 minutes take plan A, above it take plan B. In one small problem you used functions, a graph, an equation and an inequality.

## The chapter on one page

| Topic | Remember |
|---|---|
| Substitute | Negative numbers in brackets |
| Simplify | Only like terms; the factor meets every term in the bracket |
| Two brackets | Every term meets every term: $(a+b)^2=a^2+2ab+b^2$ |
| Equation | Do the same on both sides, then check |
| Inequality | Turn the sign when you multiply or divide by a negative number |
| System | Two unknowns, two facts that say different things |
| Quadratic | Two solutions, one, or none |
| Function | One output for each input |
| Slope | Up divided by across |
| Exponential | Multiply by the same factor |
| Logarithm | Asks for the exponent |
| $\sum$ and $\prod$ | Add all, multiply all |

::: rule When you are stuck
Give the unknown a name. Write down what you know as an equation. Solve it. Then ask: does the answer make sense?
:::

::: example How many tosses?
Q: How many times must you toss a fair coin so that the chance of "always heads" is at most 1%?
S: The chance is $0.5^n$. So $0.5^n\le 0.01$.
S: Take logarithms: $n\log 0.5\le\log 0.01$.
S: $\log 0.5$ is negative, so the sign turns around: $n\ge\frac{\log 0.01}{\log 0.5}\approx 6.64$.
A: At least 7 times.
:::

::: example Growth of a town
Q: A town has 8,000 people and grows by 3% a year. When does it have 12,000?
S: $8000\cdot 1.03^t=12000$, so $1.03^t=1.5$.
S: $t=\frac{\log 1.5}{\log 1.03}\approx 13.7$
A: After about 13.7 years, so during the 14th year.
:::

%% solve(20+m/10-35-m/20,m) == [300]
%% log(0.01)/log(0.5) ~ 6.64
%% log(1.5)/log(1.03) ~ 13.7
%% log(1.2)/log(1.04) ~ 4.65

## Mixed practice

::: practice
Q: Simplify $3(2x-1)-(x-4)$.
A: 5x+1 := 3*(2*x-1)-(x-4) !expr !expanded
H: The minus sign changes both signs in the second bracket.
S: $6x-3-x+4=5x+1$

Q: Solve $\frac{x+3}{4}=2x-1$.
A: $x=$ || 1 := solve((x+3)/4-2*x+1,x)[0]
H: Multiply both sides by 4.
S: $x+3=8x-4$, so $7=7x$ and $x=1$.

Q: Solve $-2x+5<11$. The solution is $x>$ ?
A: -3 := (11-5)/(-2)
H: At the end you divide by $-2$.
S: $-2x<6$, so $x>-3$.

Q: Solve $2x+3y=13$ and $x-y=4$.
A: $x=$ || 5 := solve([2*x+3*y-13,x-y-4],[x,y])[x]
A: $y=$ || 1 := solve([2*x+3*y-13,x-y-4],[x,y])[y]
H: Use $x=y+4$.
S: $2(y+4)+3y=13$, so $5y=5$ and $y=1$. Then $x=5$.

Q: Solve $x^2+5x+6=0$. Type both solutions.
A: -3, -2 := solve(x^2+5*x+6,x) !set
H: Product 6, sum 5.
S: $(x+2)(x+3)=0$, so $x=-2$ or $x=-3$.

Q: Let $f(x)=3x-1$ and $g(x)=x^2$.
A: $f(g(2))$ || 11 := 3*2^2-1
A: $g(f(2))$ || 25 := (3*2-1)^2
H: Start inside.
S: $g(2)=4$ and $f(4)=11$.
S: $f(2)=5$ and $g(5)=25$.

Q: 5,000 dollars grow by 4% a year. After how many years are there 6,000 dollars? Give two digits after the point.
A: 4.65 := log(6000/5000)/log(1.04) !~0.005 !uyears
H: First divide by 5,000.
S: $1.04^t=1.2$, so $t=\frac{\log 1.2}{\log 1.04}\approx 4.65$.

Q: The data are 4, 6, 8, 10.
A: $\sum x_i$ || 28 := 4+6+8+10
A: Variance || 5 := ((4-7)^2+(6-7)^2+(8-7)^2+(10-7)^2)/4
H: The mean is 7.
S: $4+6+8+10=28$ and $28\div 4=7$.
S: $(9+1+1+9)\div 4=5$
:::

## Common mistakes

::: mistakes
Dividing an inequality by $\log 0.5$ and keeping the sign. => $\log 0.5$ is negative, so turn the sign around.
$-3(x-4)=-3x-12$ => $-3(x-4)=-3x+12$.
:::
