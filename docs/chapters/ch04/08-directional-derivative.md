---
title: The Slope in Any Direction
idea: Two slopes, east and north, tell you the slope in every direction. The gradient is the steepest one.
needs: ["4.7", "4.6"]
terms:
  directional derivative: "The slope of a function when you walk in one chosen direction."
---

You stand on a hill. If you walk east, it rises by 3 meters for each meter. If you walk north, it rises by 4. How steep is it if you walk exactly between, to the north-east? Many people say 7. That can't be right, and at the end of this lesson you will know the true number.

In [[4.7]] you read that the gradient points in the steepest direction. Now you will see why.

## A direction has length 1

A slope is a rise **for one meter**. So we describe a direction by a step of length 1. Turn by an angle $\theta$ from east (the Greek letter theta). From [[4.6]] you know where a step of length 1 takes you:

$$\mathbf{u}=(\cos\theta,\ \sin\theta)$$

East is $(1,0)$ and north is $(0,1)$. If somebody gives you a direction with another length, first divide it by its length. The step $(3,4)$ has the length $\sqrt{3^2+4^2}=5$, so its direction is $\left(\frac{3}{5},\frac{4}{5}\right)=(0.6,0.8)$.

## A small step

Take a small step of length $h$ in the direction $(u_1,u_2)$. You go $h\,u_1$ to the east and $h\,u_2$ to the north. Close to your place, each part of the step adds its own rise:

$$\text{rise}\approx\frac{\partial f}{\partial x}\cdot h\,u_1+\frac{\partial f}{\partial y}\cdot h\,u_2$$

Divide by $h$ and let the step shrink. What is left is the **directional derivative**.

::: rule Slope in a direction
For a direction $\mathbf{u}=(u_1,u_2)$ of length 1:

$$D_{\mathbf{u}}f=\frac{\partial f}{\partial x}\,u_1+\frac{\partial f}{\partial y}\,u_2$$
:::

It is a mix of the two slopes you already have. You need no new measurement. (The function must be smooth, without corners, as all functions in this chapter are at the places we use.)

::: ask
Q: The gradient is $(3,4)$. What is the slope in the direction $(0.6,0.8)$?
A: 5 := 3*0.6+4*0.8
H: First slope times first number, second slope times second number. Then add.
S: $3\times 0.6+4\times 0.8=1.8+3.2=5$
W: 7 :: You added the two slopes. Each one counts only with its part of the step.
:::

::: sim compass
Turn like a compass
Turn the direction all the way around. The wave below shows the slope for each angle. Near which angle is the top? Compare it with the pink arrow, the gradient.
:::

## Why the gradient is the steepest way

::: why the slope is a wave with one top
Let the gradient be $(a,b)$, and not $(0,0)$. The slope in the direction $\theta$ is

$$D(\theta)=a\cos\theta+b\sin\theta$$

This is a wave. Where is its top? As always, look where the derivative is 0:

$$-a\sin\theta+b\cos\theta=0\quad\text{so}\quad a\sin\theta=b\cos\theta$$

This is true when $(\cos\theta,\sin\theta)$ is a multiple of $(a,b)$. There are two such directions: **along** the gradient, and exactly **against** it. Divide $(a,b)$ by its length to get the direction, and put it in:

$$D=\frac{a\cdot a+b\cdot b}{\sqrt{a^2+b^2}}=\sqrt{a^2+b^2}$$
:::

::: rule What the gradient tells you
If the gradient is not $(0,0)$:

The gradient points in the direction of the steepest way up. Its **length** is the slope in this direction.

Against the gradient the slope is the same number with a minus sign. That is the steepest way down.

At a right angle to the gradient, the slope is 0. You start along a contour line.
:::

For the hill with the slopes 3 and 4, the steepest slope is $\sqrt{9+16}=5$. No direction can give you 7. North-east is the direction $\left(\frac{1}{\sqrt{2}},\frac{1}{\sqrt{2}}\right)$, and the slope there is $\frac{3+4}{\sqrt{2}}\approx 4.95$. That is almost the steepest way, but not quite.

## Worked examples

::: example From the function to the slope
Q: Let $f(x,y)=x^2y$. Find the slope at $(1,2)$ if you walk in the direction of $(3,4)$.
S: Partial derivatives: $2xy$ and $x^2$. At $(1,2)$ the gradient is $(4,1)$.
S: The step $(3,4)$ has the length 5, so the direction is $(0.6,0.8)$.
S: $4\times 0.6+1\times 0.8=2.4+0.8=3.2$
A: 3.2.
:::

::: example Steepest up, steepest down, and flat
Q: The gradient at your place is $(6,-8)$. What is the steepest slope? In which direction is it? Name a direction in which the height does not change at first.
S: Length: $\sqrt{36+64}=10$. This is the steepest slope.
S: Direction: divide by 10. That is $(0.6,-0.8)$.
S: Swap the two numbers and turn one sign: $(0.8,0.6)$. Test: $6\times 0.8-8\times 0.6=0$.
A: The steepest slope is 10, in the direction $(0.6,-0.8)$. In the direction $(0.8,0.6)$ the slope is 0.
:::

::: example From two slopes to the gradient
Q: At your place the slope in the direction $(0.6,0.8)$ is 10, and the slope to the east, $(1,0)$, is 6. What is the gradient? How steep is the steepest way?
S: Let the gradient be $(a,b)$. To the east: $a\times 1+b\times 0=a$. So $a=6$.
S: In the other direction: $0.6a+0.8b=10$. With $a=6$: $3.6+0.8b=10$.
S: $0.8b=6.4$, so $b=8$.
S: The steepest slope is the length: $\sqrt{36+64}=10$. So the direction $(0.6,0.8)$ was already the steepest one.
A: The gradient is $(6,8)$, and the steepest slope is 10.
:::

%% diff(x**2*y,x).subs({x:1,y:2})*3/5+diff(x**2*y,y).subs({x:1,y:2})*4/5 == 16/5
%% 7/sqrt(2) ~ 4.95
%% simplify(diff(a*cos(t)+b*sin(t),t)-(-a*sin(t)+b*cos(t))) == 0
%% simplify((a*a+b*b)/sqrt(a**2+b**2)-sqrt(a**2+b**2)) == 0
%% diff((3+t*3/5)**2+(4+t*4/5)**2,t).subs(t,0) == 10

## In machine learning

::: note
A model can have millions of weights, so there are endlessly many directions in which you could change them. Trying them all is hopeless. But the same proof works for any number of variables: the best direction for a small step is against the gradient. This is why training is called gradient **descent**.
:::

## Practice

::: practice
Q: The gradient is $(2,-1)$. What is the slope in the direction $(0.8,0.6)$?
A: 1 := 2*0.8-1*0.6
H: The second part is negative.
S: $2\times 0.8-1\times 0.6=1.6-0.6=1$
W: 2.2 :: Look at the sign of the second slope.

Q: Write the direction of $(6,8)$ as a step of length 1.
A: 0.6, 0.8 := [6/10,8/10] !list
H: How long is $(6,8)$?
S: The length is $\sqrt{36+64}=10$, so divide both numbers by 10.

Q: Let $f(x,y)=x^2+y^2$. What is the steepest slope at $(3,4)$?
A: 10 := sqrt(6^2+8^2)
H: Find the gradient first. Then find its length.
S: The gradient is $(2x,2y)=(6,8)$, and $\sqrt{36+64}=10$.
W: 14 :: You added the two slopes. The steepest slope is the length of the gradient.
W: 5 :: This is the length of $(3,4)$. First take the derivatives.

Q: Let $f(x,y)=xy$. Find the slope at $(2,5)$ in the direction $(0.6,-0.8)$.
A: 1.4 := 5*0.6-2*0.8
H: The gradient is $(y,x)$.
S: At $(2,5)$ the gradient is $(5,2)$.
S: $5\times 0.6-2\times 0.8=3-1.6=1.4$

Q: The gradient is $(3,4)$. What is the slope if you walk exactly against it?
A: -5 := -sqrt(3^2+4^2)
H: It is the steepest way down.
S: The length of the gradient is 5, so the slope against it is $-5$.
W: 5 :: This is the way up.

Q: The gradient is $(0,5)$. You walk east. What happens to your height at first?
A: [x] At this point the slope is 0. :: Yes. East is at a right angle to the gradient.
A: [ ] It rises by 5 for each meter. :: This happens if you walk north.
A: [ ] It falls with a slope below 0. :: For a negative slope you need a direction with a part to the south.
S: East is $(1,0)$, and $0\times 1+5\times 0=0$.
S: This tells you only the slope at this point. A few steps further, the ground may rise or fall.
:::

## Common mistakes

::: mistakes
East 3 and north 4 make 7 to the north-east. => A step of one meter goes only about 0.71 east and 0.71 north. The slope is about 4.95.
Using $(3,4)$ as a direction. => First divide by the length 5: $(0.6,0.8)$. Otherwise the slope is 5 times too large.
:::

## On your own

::: own
Q: The height of a hill is $f(x,y)=100-x^2-2y^2$. You stand at $(4,1)$. A path starts here on which the height does not change at first. Its direction has the length 1, and its first number is positive. Which direction is it? You may type a root, as in `3/sqrt(7)`, or a decimal number with three digits after the point.
A: x || 0.447 := 1/sqrt(5) !~0.0006
A: y || -0.894 := -2/sqrt(5) !~0.0006
S: The gradient is $(-2x,-4y)$, and at $(4,1)$ this is $(-8,-4)$.
S: At a right angle: swap the two numbers and turn one sign: $(4,-8)$. Check: $-8\times 4-4\times(-8)=0$.
S: Divide by its length $\sqrt{16+64}=\sqrt{80}$: $4\div\sqrt{80}\approx 0.447$ and $-8\div\sqrt{80}\approx -0.894$.
:::

## Explain it yourself

::: tell
Q: The slope is 3 to the east and 4 to the north. Explain to a friend why it is not 7 to the north-east.
S: A slope is the rise for one meter of walking.
S: One meter to the north-east is not one meter east and one meter north. It is only about 0.71 meters of each.
S: So the rise is $\frac{3+4}{\sqrt{2}}$, about 4.95. The steepest slope of all is 5.
:::
