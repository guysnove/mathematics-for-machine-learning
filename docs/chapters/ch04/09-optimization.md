---
title: Finding the Best
idea: At a smooth top or bottom the slope is zero, so look there, and at the ends.
needs: ["4.7", "2.7"]
terms:
  second derivative: "The derivative of the derivative, written f″. It says which way a curve bends."
  critical point: "A point where the derivative is 0 or does not exist."
  local minimum: "A point with no lower point nearby."
  global minimum: "The lowest point of all."
  saddle point: "A flat point with higher and lower places right next to it. Usually it is a valley in one direction and a hill in another."
---
A small theater sells tickets. If a ticket is free, 200 people come, but you earn nothing. If a ticket costs 10 dollars, nobody comes, and you also earn nothing. Somewhere between 0 and 10 dollars there must be a best price. How do you find it without trying all of them?

## Where the slope is zero

At a price $p$, $200-20p$ people come. You earn $R(p)=p(200-20p)=200p-20p^2$.

::: sim revenue
The best price
Raise the price step by step. Look at the slope of the pink line. What is it at the top?
:::

While the slope is positive, a higher price is better. When it is negative, a lower price is better. At the top it is exactly 0:

$$R'(p)=200-40p=0\quad\text{so}\quad p=5$$

At 5 dollars, 100 people come, and you earn 500 dollars.

A point where the derivative is 0, or where there is no derivative, is a **critical point**.

::: ask
Q: At which $x$ does $x^2-6x+5$ have its lowest point?
A: $x=$ || 3 := solve(diff(x^2-6*x+5,x),x)[0]
H: Set the derivative to 0.
S: $2x-6=0$, so $x=3$.
:::

## Top, bottom, or neither?

A slope of 0 can mean a top or a bottom. Look at the slope before and after.

::: sim signs
Up, down, up
Walk along the curve. The derivative is 0 at two places. Which one is a top, and which one is a bottom? Then go to the right end. Is the local top really the highest point?
:::

The derivative is a function too, so you can take its derivative again. This is the **second derivative**. We write it $f''(x)$ and say "f double prime". For $f(x)=x^3$ the first derivative is $f'(x)=3x^2$, and the second one is $f''(x)=6x$. The first says how steep the curve is. The second says how the slope changes, so it shows which way the curve bends.

::: rule Two tests
These tests are for a point where the slope is 0.

**Look at the signs.** Slope from $+$ to $-$: a top. From $-$ to $+$: a bottom.

**Use the second derivative** $f''(x)$. If it is positive, the curve bends up, and you have a bottom. If it is negative, you have a top. If it is 0, this test tells you nothing.
:::

::: why why the second derivative works
$f''$ is the slope of the slope. Suppose $f'(a)=0$ and $f''(a)$ is positive. Then the slope is growing as you walk past $a$. At $a$ it is 0. So just before $a$ it was negative, and just after $a$ it is positive. The curve falls, is flat for a moment, and rises. That is a bottom.

If $f''(a)$ is negative, everything is the other way around: first up, then down. That is a top. If $f''(a)=0$, you can't tell. $x^4$ has a bottom at 0, and $x^3$ has neither, although both have the second derivative 0 there.
:::

At a **local minimum**, nothing nearby is lower. The **global minimum** is the lowest point of all. For a continuous function on an interval with both ends included, compare the heights at all critical points **and at both ends**. The highest or lowest point may be at an end, where the slope is not 0.

## With two inputs

For $f(x,y)$, set both partial derivatives to 0. Now there is a third possibility. $x^2-y^2$ is flat at $(0,0)$. Along $x$ it is a valley, and along $y$ it is a hill. This is a **saddle point**, like the seat of a horse saddle. How can you tell the three kinds apart by calculating? With two inputs there are several second derivatives, and you need all of them. The test is in [[6.2]].

## Worked examples

::: example Highest and lowest on an interval
Q: Find the highest and the lowest value of $f(x)=x^3-3x^2$ for $-1\le x\le 3$.
S: $f'(x)=3x^2-6x=3x(x-2)$, which is 0 at 0 and at 2.
S: Compare four places: $f(-1)=-4$, $f(0)=0$, $f(2)=-4$, $f(3)=0$.
A: The highest value is 0, at $x=0$ and $x=3$. The lowest is $-4$, at $x=-1$ and $x=2$.
:::

::: example The largest rectangle
Q: You have 40 meters of fence. Which rectangle has the largest area?
S: If one side is $x$, the other is $20-x$. The area is $A(x)=x(20-x)=20x-x^2$.
S: $A'(x)=20-2x=0$ gives $x=10$.
S: $A''(x)=-2$ is negative, so this is a top.
A: A square with sides of 10 meters. Its area is 100 square meters.
:::

::: example The fastest way to the station
Q: You stand in a field, 3 kilometers from a straight road. The station is on the road, 9 kilometers from the point of the road that is nearest to you. On the field you walk 4 kilometers in an hour, and on the road 5. Where should you reach the road?
S: You reach the road $x$ kilometers from the nearest point. The way over the field is $\sqrt{9+x^2}$ (Pythagoras), and $9-x$ is left on the road.
S: Time: $T(x)=\frac{\sqrt{9+x^2}}{4}+\frac{9-x}{5}$.
S: $T'(x)=\frac{x}{4\sqrt{9+x^2}}-\frac{1}{5}=0$, so $5x=4\sqrt{9+x^2}$.
S: Square both sides: $25x^2=144+16x^2$, so $x^2=16$ and $x=4$.
S: Compare with the ends: $T(4)=\frac{5}{4}+\frac{5}{5}=2.25$, $T(0)=0.75+1.8=2.55$, and $T(9)=\frac{\sqrt{90}}{4}\approx 2.37$.
A: 4 kilometers from the nearest point. You need 2.25 hours.
:::

%% solve(diff(p*(200-20*p),p),p) == [5]
%% 5*(200-100) == 500
%% solve(diff(x**3-3*x**2,x),x) == [0,2]
%% (-1)**3-3*(-1)**2 == -4
%% solve(diff(2*x**3-3*x**2-12*x,x),x) == [-1,2]

## In machine learning

::: note
The error of a large model has a landscape with millions of directions. At a bottom, the curve can't bend down in any of them. (In some directions it may be flat, like the valley $x^2$ on the plane, which does not change along $y$.) One direction that bends down is enough, and it is not a bottom. In large networks, people have found that many flat points are saddle points, not bottoms. This is good news. At a saddle there is still a way down.
:::

## Practice

::: practice
Q: Find both critical points of $x^3-12x$.
A: -2, 2 := solve(diff(x^3-12*x,x),x) !set
H: Set $3x^2-12$ to 0.
S: $x^2=4$, so $x=2$ or $x=-2$.

Q: $f(x)=x^3-12x$. What is the point at $x=2$?
A: [ ] A local maximum :: The second derivative is $6x$, and at 2 it is positive.
A: [x] A local minimum :: Yes. $6\times 2=12$ is positive, so the curve bends up.
A: [ ] Neither :: The slope changes its sign there.
S: $f''(x)=6x$ and $f''(2)=12>0$, so it is a bottom.

Q: What is the highest value of $x^2-4x+1$ for $0\le x\le 5$?
A: 6 := Max(1,5^2-4*5+1,2^2-8+1)
H: Compare the critical point and both ends.
S: The critical point is $x=2$ with the value $-3$. The ends: $f(0)=1$ and $f(5)=6$.
S: So the highest value is 6, at the end.
W: -3 :: This is the lowest value.

Q: At a price $p$ you sell $300-15p$ cups. Which price brings the most money?
A: 10 := solve(diff(p*(300-15*p),p),p)[0] !udollars
H: The money is $p(300-15p)$.
S: $300-30p=0$, so $p=10$.

Q: What kind of point is $(0,0)$ for $f(x,y)=x^2-y^2$?
A: [ ] A minimum :: Go in the $y$ direction: the value becomes negative.
A: [ ] A maximum :: Go in the $x$ direction: the value becomes positive.
A: [x] A saddle point :: Yes. Up in one direction, down in the other.
S: Along $x$ the point is a bottom, along $y$ it is a top.

Q: Two numbers have the sum 20. How large can their product be?
A: 100 := 10*10
H: Call one of them $x$. The other is $20-x$.
S: $20-2x=0$ gives $x=10$, so the product is $10\times 10=100$.

Q: Let $f(x)=x^4-5x$. Find $f''(2)$.
A: 48 := diff(x^4-5*x,x,x).subs(x,2)
H: Take the derivative two times. Then put 2 in.
S: $f'(x)=4x^3-5$ and $f''(x)=12x^2$.
S: $f''(2)=12\times 4=48$
W: 27 :: This is the first derivative, $f'(2)$.
:::

## Common mistakes

::: mistakes
The derivative is 0, so it is a minimum. => It can be a maximum, a saddle, or just a flat place, as for $x^3$ at 0.
Forgetting the ends of the interval. => Compare them too.
:::

## On your own

::: own
Q: Look at the function $f(x)=x+\frac{16}{x}$ for $x>0$. What is its lowest value? Does it have a highest value?
A: lowest value || 8 := 4+16/4
S: $f'(x)=1-\frac{16}{x^2}=0$ gives $x^2=16$, and $x=4$ is the only positive solution.
S: $f''(x)=\frac{32}{x^3}$ is positive, so this is a bottom. The value is $4+\frac{16}{4}=8$.
S: There is no highest value. Near 0, $\frac{16}{x}$ grows without end, and for large $x$ the function grows without end too.
:::

## Explain it yourself

::: tell
Q: You want the highest value of a continuous function on an interval with both ends included. Your friend says: "Set the derivative to 0, and you are done." What is missing?
S: The derivative can also be 0 at a bottom, or at a place that is neither a top nor a bottom.
S: The highest value can be at an end of the interval, where the slope is not 0. Or at a corner without a derivative.
S: So you compare the heights at all critical points and at both ends.
:::
