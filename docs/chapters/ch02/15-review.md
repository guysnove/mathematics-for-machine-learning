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
| System | One solution needs two facts for two unknowns: they say different things, and they fit together |
| Quadratic | Two solutions, one, or none |
| Function | One output for each input |
| Slope | Up divided by across |
| Exponential | Multiply by the same factor |
| Logarithm | Asks for the exponent |
| $\sum$ and $\prod$ | Add all, multiply all |

::: rule When you are stuck
Give the unknown a name. Write down what you know as an equation. Solve it. Then ask: does the answer make sense?
:::

## Worked examples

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

::: example When does the second plan win?
Q: You have 1,000 dollars. The first bank adds 60 dollars every year. The second bank adds 5% every year. After how many full years does the second bank have more?
S: As functions: $A(t)=1000+60t$ and $B(t)=1000\cdot 1.05^t$.
S: After 5 years: $1000+60\times 5=1300$ and $1000\times 1.05^5\approx 1276.28$. The first bank is ahead.
S: After 7 years: $1000+60\times 7=1420$ and $1000\times 1.05^7\approx 1407.10$. The first bank is still ahead.
S: After 8 years: $1000+60\times 8=1480$ and $1000\times 1.05^8\approx 1477.46$. Very close.
S: After 9 years: $1000+60\times 9=1540$ and $1000\times 1.05^9\approx 1551.33$. Now the second bank has more.
A: After 9 years. A straight line can lead for a long time, but multiplying wins in the end.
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
A: 4.65 := log(6000/5000)/log(1.04) !~0.005 !uyears !decimal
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

## On your own

::: own
Q: A model makes the guess $wx$. The data have three points: for $x=1$ the real value is 3, for $x=2$ it is 5, and for $x=3$ it is 7. Write the sum of the squared errors as a function of $w$, without brackets. For which $w$ is it smallest? (The lowest point of $aw^2+bw+c$ lies at $w=-\frac{b}{2a}$, if $a$ is positive.)
A: sum || 14w^2-68w+83 := (w-3)^2+(2*w-5)^2+(3*w-7)^2 !expr !expanded
A: w || 17/7 := 68/28
S: The errors are $w-3$, $2w-5$ and $3w-7$.
S: The squares: $w^2-6w+9$, then $4w^2-20w+25$, and $9w^2-42w+49$.
S: Add like terms: $14w^2-68w+83$.
S: The lowest point: $w=\frac{68}{2\times 14}=\frac{17}{7}\approx 2.43$. You have just trained a small model with algebra alone.
:::

## Explain it yourself

::: tell
Q: A friend asks: "What is algebra good for?" Answer with one example from this chapter, and show how a letter helps.
S: I named a question that numbers alone don't answer quickly.
S: I said what my letter stands for.
S: I wrote an equation, an inequality or a function with it, and I checked the answer.
:::
