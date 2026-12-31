---
title: Double Integrals
idea: One integral measures an area. Two of them measure a volume, and the probability of two things together.
needs: ["4.10", "4.7", "3.6"]
terms:
  double integral: "The volume under a surface that is never below 0. Parts below 0 count as negative. Integrate for one variable, then for the other."
  joint density: "A surface over two quantities. The volume under it is a probability."
  marginal density: "The density of one quantity alone, after integrating the other one away."
---
Rain falls on a field. In one corner the water is 2 centimeters deep, in another one 5. How much water is there in all? Cut the field into small squares. For each square: area times depth. Then add everything. This is a double integral.

## Columns instead of strips

A function $f(x,y)$ gives a height over each point of the ground. If the surface is never below the ground, the **double integral** is the volume between them. Where the surface lies below the ground, the volume counts as negative, just as area does in [[4.10]].

::: sim columns
Build a volume from columns
The height is x + y, over a rectangle of 2 by 1. Take more and thinner columns. The volume comes closer to 3.
:::

In practice you do two ordinary integrals, one after the other. Take $f(x,y)=x+y$ for $x$ from 0 to 2 and $y$ from 0 to 1. Start inside, with $y$. Treat $x$ like a number:

$$\int_0^1(x+y)\,dy=x+\frac{1}{2}$$

Now the outside, with $x$:

$$\int_0^2\left(x+\frac{1}{2}\right)dx=2+1=3$$

::: rule Double integral
Integrate for the inner variable while the other one stands still. Then integrate the result for the outer variable. Over a rectangle, both orders give the same answer (for all functions in this book).
:::

::: why why the order does not matter
Think of the columns that stand on the squares of the ground. You want the volume of all columns together. You can first add the columns of each row, and then add the rows. Or you first add the columns of each line from front to back, and then add these. It is the same set of columns, only in another order. A sum does not change when you change the order.

The inner integral adds up one row. That gives the area of one thin slice. The outer integral adds up the slices.
:::

::: ask
Q: Work out $\displaystyle\int_0^2\int_0^3 x^2y\,dx\,dy$. The inner integral is for $x$, from 0 to 3.
A: 18 := integrate(x^2*y,(x,0,3),(y,0,2))
H: Inner integral: $y\cdot\frac{27}{3}=9y$.
S: $\int_0^3 x^2y\,dx=9y$
S: $\int_0^2 9y\,dy=\frac{9\times 4}{2}=18$
:::

## Two random things together

Two quantities, such as height and weight, can often be described by a **joint density** $f(x,y)$: a surface that is never below 0 and has the total volume 1. The probability of a region is the volume above it.

If you want only $X$, integrate $y$ away. The result is the **marginal density** of $X$. For $f(x,y)=x+y$ on the square from 0 to 1, it is $\int_0^1(x+y)\,dy=x+\frac{1}{2}$.

If the density is the same everywhere on a square, a probability is simply a share of the area. This makes a famous puzzle easy. Ana and Ben each arrive at a random time between 12 and 1 o'clock. All times are equally likely, and the two are independent of each other. Each one waits 20 minutes and then leaves. How likely is it that they meet?

::: sim meeting
Will they meet?
Each point is one day: across is Ana, up is Ben. In the blue area they meet. Try 200 days and compare. From how many minutes on is the chance more than 50%?
:::

They meet if their times differ by at most 20 minutes. They miss each other if one comes more than 20 minutes after the other. That leaves two white corners, triangles with sides of $60-20=40$ minutes. Together they make a square of $40\times 40$. So the probability is

$$1-\frac{40\times 40}{60\times 60}=1-\frac{4}{9}=\frac{5}{9}$$

For a chance of exactly 50%, the two white corners must fill half of the square. This happens for a waiting time of $60\times(1-\frac{1}{\sqrt{2}})\approx 17.6$ minutes.

## Worked examples

::: example Find the missing constant
Q: For which $c$ is $f(x,y)=c\,x\,y$ a density on the square from 0 to 1?
S: $\int_0^1\int_0^1 xy\,dy\,dx=\int_0^1\frac{x}{2}\,dx=\frac{1}{4}$
S: The volume must be 1, so $\frac{c}{4}=1$.
A: $c=4$.
:::

::: example A region that is not a rectangle
Q: Work out $\int_0^2\int_0^x y\,dy\,dx$.
S: The inner end depends on $x$. That is fine: $\int_0^x y\,dy=\frac{x^2}{2}$.
S: $\int_0^2\frac{x^2}{2}\,dx=\frac{8}{6}=\frac{4}{3}$
A: $\frac{4}{3}$.
:::

::: example Which one comes first?
Q: Two buses arrive independently. $X$ is spread evenly over 0 to 10 minutes, and $Y$ over 0 to 20 minutes. What is the probability that bus $X$ comes before bus $Y$?
S: The point $(X,Y)$ is spread evenly over a rectangle with the area $10\times 20=200$. So a probability is a share of this area.
S: "X comes before Y" means $x<y$. This is everything above the line $y=x$.
S: Below the line is a triangle with two sides of length 10. Its area is $10\times 10\div 2=50$.
S: Above the line: $200-50=150$. So the probability is $\frac{150}{200}=\frac{3}{4}$.
A: $\frac{3}{4}$.
:::

%% integrate(x+y,(y,0,1),(x,0,2)) == 3
%% integrate(y,(y,0,x),(x,0,2)) == 4/3
%% integrate(x*y,(x,0,1),(y,0,1)) == 1/4
%% 1-(40/60)**2 == 5/9

## In machine learning

::: note
A gray picture with a million dots is one point in a space with a million dimensions, one number for each dot. If a model treats the brightness of each dot as a continuous number, it can use a joint density over this whole space: it says which combinations of dots are likely in a real picture. Some integrals over a million variables are easy. For example, a density that is 1 everywhere on a box with sides of length 1 has the integral 1. But for the complicated densities of real pictures, cutting the space into small boxes and adding them up is hopeless. Finding good shortcuts is a large part of modern machine learning.
:::

## Practice

::: practice
Q: The height is 5 everywhere over a rectangle of 2 by 3. How large is the volume?
A: 30 := 5*2*3
H: It is a box.
S: $5\times 2\times 3=30$

Q: Work out $\displaystyle\int_0^3 xy\,dy$. Treat $x$ like a number.
A: 9x/2 := integrate(x*y,(y,0,3)) !expr
H: $\int_0^3 y\,dy=\frac{9}{2}$
S: $x\cdot\frac{9}{2}=\frac{9x}{2}$

Q: Now work out $\displaystyle\int_0^2\int_0^3 xy\,dy\,dx$.
A: 9 := integrate(x*y,(y,0,3),(x,0,2))
H: Use the result of the last question.
S: $\int_0^2\frac{9x}{2}\,dx=\frac{9}{2}\cdot 2=9$

Q: The joint density is $4xy$ on the square from 0 to 1. Find $P(X\le\frac{1}{2})$.
A: 1/4 := integrate(4*x*y,(y,0,1),(x,0,1/2))
H: First integrate $y$ away: $\int_0^1 4xy\,dy=2x$.
S: $\int_0^{1/2}2x\,dx=\left(\frac{1}{2}\right)^2=\frac{1}{4}$

Q: $X$ and $Y$ are spread evenly and independently over 0 to 1. Find $P(X+Y\le 1)$.
A: 1/2 := integrate(1,(y,0,1-x),(x,0,1))
H: Draw the square and the line $x+y=1$.
S: The line cuts the square into two equal triangles. The lower one has the area $\frac{1}{2}$.

Q: Ana and Ben wait 30 minutes instead of 20. What is the probability that they meet?
A: 3/4 := 1-(30/60)^2
H: The corners now have sides of 30 minutes.
S: $1-\frac{30\times 30}{60\times 60}=1-\frac{1}{4}=\frac{3}{4}$
:::

## Common mistakes

::: mistakes
Changing $x$ and $y$ at the same time in the inner integral. => One of them stands still.
Putting $x$ into the outer ends. => The outer ends must be numbers. Only the inner ends may depend on the other variable.
:::

## On your own

::: own
Q: The joint density is $f(x,y)=c$, the same everywhere on the triangle with $0\le y\le x\le 2$. Outside of it, the density is 0. Find $c$. Then find the marginal density of $X$ at $x=1$.
A: c || 1/2 := 1/2
A: at x = 1 || 1/2 := 1/2*1
S: The triangle has the area $2\times 2\div 2=2$. The volume must be 1, so $c=\frac{1}{2}$.
S: Integrate $y$ away: for a fixed $x$, $y$ goes from 0 to $x$. So $\int_0^x\frac{1}{2}\,dy=\frac{x}{2}$.
S: At $x=1$ this is $\frac{1}{2}$. Check: $\int_0^2\frac{x}{2}\,dx=1$.
:::

## Explain it yourself

::: tell
Q: What does it mean to "integrate $y$ away"? Explain it with a joint density of height and weight.
S: The joint density says how common each pair of height and weight is.
S: If you only want to know about the height, you add up all possible weights for this height.
S: What is left depends only on the height. This is the marginal density.
:::
