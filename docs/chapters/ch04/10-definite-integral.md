---
title: Integrals as Area
idea: The integral is the area under a curve, and with densities this area is a probability.
needs: ["4.3", "4.2", "2.13"]
terms:
  integral: "The area under a curve between two ends. Areas below the axis count as negative."
  antiderivative: "A function whose derivative is the given function."
  fundamental theorem of calculus: "The integral of f from a to b is F(b) − F(a), where F is an antiderivative of f."
  probability density: "A curve over the possible values. The area under it is a probability, and the whole area is 1."
---
A car drives at 50 kilometers an hour for 2 hours. The distance is $50\times 2=100$ kilometers, the area of a rectangle. But a real car speeds up and slows down all the time. Then the top of the area is a curve. How do you measure such an area?

## Many thin strips

Cut the area into thin strips. Each strip is almost a rectangle, and rectangles are easy.

::: sim riemann
Fill the area with rectangles
The curve is x², from 0 to 2. Take more strips. Which kind of height gives the smallest error?
:::

With more and more strips you come as close as you like. The limit is the **integral**:

$$\int_0^2 x^2\,dx=\frac{8}{3}$$

The sign $\int$ is a long S, for sum. $x^2$ is the height of a strip, and $dx$ is its tiny width. The small numbers say where to start and where to stop.

Area below the axis counts as negative. So the integral of $x$ from $-2$ to 1 is $-2+0.5=-1.5$.

## The great shortcut

You don't have to add thousands of strips. The **fundamental theorem of calculus** gives a much shorter way. Find a function $F$ whose derivative is $f$. Such a function is an **antiderivative**.

::: rule Fundamental theorem of calculus
For a function $f$ that is continuous from $a$ to $b$:

If $F'=f$, then

$$\int_a^b f(x)\,dx=F(b)-F(a)$$
:::

For $x^2$, take $F(x)=\frac{x^3}{3}$, because its derivative is $x^2$. So the area from 0 to 2 is $\frac{2^3}{3}-0=\frac{8}{3}$.

::: why speed and distance
Why does it work? Think of a car that drives along a road and never turns around. $F$ says at which kilometer it is, and $f$ is the speed. Adding up all the tiny distances, speed times time, gives the whole distance: where you are at the end, minus where you were at the start.

What if the car turns around? Then count the speed as negative on the way back. (This is called the velocity.) One kilometer out and one kilometer back add up to 0, and indeed you are back at the start.
:::

::: ask
Q: Work out $\displaystyle\int_0^3 x^2\,dx$.
A: 9 := integrate(x^2,(x,0,3))
H: The antiderivative is $\frac{x^3}{3}$.
S: $\frac{27}{3}-0=9$
W: 27 :: Don't forget to divide by 3.
:::

## Area as probability

How long do you wait for the bus? Any time is possible, so we need a curve, not a list. The curve is a **probability density**. It is never negative, and the whole area under it is 1.

::: sim density
Probability is an area
Move both ends and read the probability. Then put both ends at the same place. What is the probability of one exact value?
:::

$$P(a\le X\le b)=\int_a^b f(x)\,dx$$

For one exact value, the strip has no width, so its area is 0. This is the promise from [[4.2]].

## The average height

The average height of a curve is its area divided by its width: $\frac{1}{b-a}\int_a^b f(x)\,dx$.

## Worked examples

::: example A polynomial
Q: Work out $\int_1^2(3x^2+2x)\,dx$.
S: Antiderivative: $F(x)=x^3+x^2$. Check: its derivative is $3x^2+2x$.
S: $F(2)=8+4=12$ and $F(1)=1+1=2$.
S: $12-2=10$
A: 10.
:::

::: example Use a density
Q: A quantity has the density $f(x)=3x^2$ for $0\le x\le 1$. Check that the whole area is 1, and find $P(X>0.5)$.
S: Antiderivative: $x^3$. Whole area: $1-0=1$.
S: $P(X>0.5)=1^3-0.5^3=1-0.125=0.875$
A: 0.875.
:::

::: example The area between two curves
Q: How large is the area between $y=x$ and $y=x^2$?
S: Where do they meet? $x=x^2$ gives $x(1-x)=0$, so at 0 and at 1.
S: Between 0 and 1 the line is higher: for $x=0.5$ it is 0.5, and the curve is only 0.25.
S: Cut the area into thin strips. At the place $x$, the strip has the height $x-x^2$. For example, at $x=0.5$ the height is $0.5-0.25=0.25$.
S: Each strip has the area height times width. The integral adds up all strips: $\int_0^1(x-x^2)\,dx$.
S: Antiderivative: $\frac{x^2}{2}-\frac{x^3}{3}$. At 1 this is $\frac{1}{2}-\frac{1}{3}=\frac{1}{6}$, and at 0 it is 0.
A: $\frac{1}{6}$.
:::

%% integrate(3*x**2+2*x,(x,1,2)) == 10
%% integrate(x,(x,-2,1)) == -3/2
%% integrate(3*x**2,(x,1/2,1)) == 7/8
%% integrate(x**2,(x,0,2)) == 8/3
%% integrate(exp(-x/2)/2,(x,0,oo)) == 1

## In machine learning

::: note
You can think of a model that creates pictures like this: there is a "landscape" over all possible pictures, a density, high where pictures look real. A new picture is a point drawn from this density. Some models describe the density itself. Others only learn how to draw from it.
:::

## Practice

::: practice
Q: Work out $\displaystyle\int_0^6\frac{x}{2}\,dx$.
A: 9 := integrate(x/2,(x,0,6))
H: It is a triangle. You can use its area.
S: The triangle has the width 6 and the height 3: $\frac{6\times 3}{2}=9$.

Q: Work out $\displaystyle\int_0^1 x^4\,dx$.
A: 1/5 := integrate(x^4,(x,0,1))
H: The antiderivative is $\frac{x^5}{5}$.
S: $\frac{1}{5}-0=\frac{1}{5}$

Q: Work out $\displaystyle\int_1^3(4x^3-2)\,dx$.
A: 76 := integrate(4*x^3-2,(x,1,3))
H: $F(x)=x^4-2x$
S: $F(3)=81-6=75$ and $F(1)=1-2=-1$.
S: $75-(-1)=76$
W: 74 :: Look at the sign of $F(1)$.

Q: What is the average height of $x^3$ between 0 and 2?
A: 2 := integrate(x^3,(x,0,2))/2
H: Area divided by width.
S: The area is $\frac{16}{4}=4$, and $4\div 2=2$.

Q: The density is $f(x)=\frac{x}{2}$ for $0\le x\le 2$. Find $P(1\le X\le 2)$.
A: 0.75 := integrate(x/2,(x,1,2))
H: The antiderivative is $\frac{x^2}{4}$.
S: $\frac{4}{4}-\frac{1}{4}=\frac{3}{4}=0.75$

Q: Can a density have a height above 1?
A: [x] Yes, only the area must be 1 :: Yes. The density $3x^2$ reaches the height 3.
A: [ ] No, a probability is never above 1 :: The height is not a probability. The area is.
A: [ ] Only below the axis :: A density is never negative.
S: The height is not a probability. A tall curve must simply be narrow.
:::

## Common mistakes

::: mistakes
Working out $F(a)-F(b)$. => The end comes first: $F(b)-F(a)$.
Reading the height of a density as a probability. => Only areas are probabilities.
:::

## On your own

::: own
Q: For $x$ from 0 to 1 a quantity has the density $f(x)=2x$. For which number $m$ is $P(X\le m)$ exactly a half? Give two digits after the point. (This $m$ is the median.)
A: 0.71 := sqrt(1/2) !~0.0051 !decimal
S: $P(X\le m)=\int_0^m 2x\,dx=m^2$.
S: $m^2=\frac{1}{2}$, so $m=\sqrt{\frac{1}{2}}\approx 0.71$.
S: Does it make sense? The density is higher on the right side, so the median lies to the right of 0.5.
:::

## Explain it yourself

::: tell
Q: Explain with a car why the area under the speed curve is the distance.
S: For a very short time the speed hardly changes. The distance in this time is speed times time.
S: Speed times time is the area of a thin strip: its height is the speed and its width is the time.
S: All strips together give the whole distance, and that is the area under the curve.
:::
