---
title: Derivatives
idea: The derivative is the slope of a curve at one single point.
needs: ["4.1", "2.10"]
terms:
  derivative: "The slope of a function at a point: the limit of the slopes over smaller and smaller gaps."
  tangent line: "The line that touches a curve at a point and has the same slope there."
---
Your car drives 60 kilometers in one hour. But the speedometer did not show 60 all the time. It showed 0 at the red light and 90 on the highway. How can a car have a speed at one single moment, when no time passes at all?

## Two points come closer

The slope of a line needs two points. On a curve, take the point at $a$ and another one a little further, at $a+h$. The slope between them is

$$\frac{f(a+h)-f(a)}{h}$$

This is the average speed over the gap $h$. (For a function that is not a distance, it is called the average rate of change. It can be negative.) Now let the gap shrink.

::: sim secant
Shrink the gap
Make h smaller. The pink point runs towards the blue one. What happens to the slope? Then choose |x| and a = 0.
:::

The number that the slopes come closer to is the **derivative** of $f$ at $a$. We write it $f'(a)$ and say "f prime of a".

::: rule Derivative
$$f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}$$
:::

## Work it out once

For $f(x)=x^2$:

::: why the slope of x²
$$\frac{(x+h)^2-x^2}{h}=\frac{2xh+h^2}{h}=2x+h$$

When $h$ goes to 0, this goes to $2x$. So the slope of $x^2$ is $2x$, at every place. At 3 it is 6, at 0 it is 0, at $-1$ it is $-2$.
:::

The derivative is itself a function. It tells you the slope for every $x$. Another way to write it is $\frac{dy}{dx}$. Think of it as "a tiny change of $y$ divided by a tiny change of $x$".

::: sim slopes
Draw the slope
Walk along the white curve from left to right. The pink curve records its slope. Where is pink zero?
:::

::: ask
Q: What is the slope of $x^2$ at $x=-2$?
A: -4 := diff(x^2,x).subs(x,-2)
H: The derivative is $2x$.
S: $2\times(-2)=-4$. The curve goes down there.
W: 4 :: This is the height, or the size without the sign. Left of 0 the curve falls.
:::

## The tangent line

The line through the point with this slope is the **tangent line**. Close to the point, the curve and the tangent almost agree. So a line can stand in for a curve, as long as you stay near:

$$y=f(a)+f'(a)(x-a)$$

For $x^2$ at 3, the tangent is $y=9+6(x-3)$. At 2.9 it gives $9-0.6=8.4$. The true value is $2.9^2=8.41$.

## Where there is no derivative

At a corner, as in $|x|$ at 0, the slope from the left and the slope from the right differ. So there is no derivative. At a jump there is none either. If a function has a derivative at a point, it is continuous there. The opposite is not always true.

## Worked examples

::: example From the definition
Q: Find the derivative of $f(x)=x^2+4x$ from the definition.
S: $f(x+h)-f(x)=(x+h)^2+4(x+h)-x^2-4x=2xh+h^2+4h$
S: Divide by $h$: $2x+h+4$.
S: Let $h$ go to 0.
A: $f'(x)=2x+4$.
:::

::: example Average speed
Q: What is the average slope of $x^2+1$ between 2 and 5?
S: Heights: $2^2+1=5$ and $5^2+1=26$.
S: $\frac{26-5}{5-2}=\frac{21}{3}=7$
A: 7.
:::

::: example The derivative of 1 divided by x
Q: Find the derivative of $f(x)=\frac{1}{x}$ from the definition, for $x$ not 0.
S: First the difference: $\frac{1}{x+h}-\frac{1}{x}=\frac{x-(x+h)}{x(x+h)}=\frac{-h}{x(x+h)}$.
S: Divide by $h$: $\frac{-1}{x(x+h)}$.
S: Let $h$ go to 0. Then $x+h$ goes to $x$.
A: $f'(x)=-\frac{1}{x^2}$. The slope is negative everywhere, because $\frac{1}{x}$ falls on both sides.
:::

%% diff(x**2+4*x,x) == 2*x+4
%% limit(((x+k)**2-x**2)/k,k,0) == 2*x
%% 9+6*(2.9-3) == 8.4

## In machine learning

::: note
This is the most important lesson in the chapter. The derivative answers: "if I make this number a little larger, does the error grow or shrink, and how fast?" Many models learn by asking this question again and again.
:::

## Practice

::: practice
Q: What is the average slope of $x^3$ between 1 and 3?
A: 13 := (3^3-1)/(3-1)
H: Up divided by across.
S: $\frac{27-1}{3-1}=\frac{26}{2}=13$

Q: Let $f(x)=x^2$, $a=2$, $h=0.1$. What is $\frac{f(a+h)-f(a)}{h}$?
A: 4.1 := (2.1^2-4)/0.1
H: $2.1^2=4.41$
S: $\frac{4.41-4}{0.1}=\frac{0.41}{0.1}=4.1$. The derivative is 4.

Q: What is the derivative of $5x-7$?
A: 5 := diff(5*x-7,x)
H: The graph is a line. What is its slope?
S: The slope of the line is 5 everywhere.

Q: Use the tangent of $x^2$ at 3 to estimate $3.02^2$ without a calculator.
A: 9.12 := 9+6*0.02
H: $9+6(x-3)$
S: $9+6\times 0.02=9.12$. The true value is 9.1204.

Q: Which one has no derivative at 0?
A: [ ] $x^2$ :: The curve is flat at 0. Its derivative is 0, and that is a number.
A: [ ] $5$ :: A flat line has the slope 0.
A: [x] $|x|$ :: Yes. The slope is $-1$ from the left and 1 from the right.
S: A corner has two different slopes, so there is no single one.

Q: The derivative of a function is negative at a point. What do you know?
A: [ ] The value of the function is negative there. :: The derivative says nothing about the height.
A: [x] The function falls there. :: Yes. A negative slope goes down to the right.
A: [ ] The function has a maximum there. :: At a smooth maximum, the slope would be 0.
S: The derivative is the slope. Negative means down.
:::

## Common mistakes

::: mistakes
Mixing up the height $f(a)$ and the slope $f'(a)$. => $x^2$ at 1 has the height 1 and the slope 2.
Putting $h=0$ in at once. => This gives $\frac{0}{0}$. Simplify first.
:::

## On your own

::: own
Q: A line touches the curve $y=x^2$ in one point as a tangent. The line goes through the point $(0,-9)$. At which positive $x$ does it touch the curve?
A: 3 := sqrt(9)
S: The tangent at $a$ is $y=a^2+2a(x-a)$.
S: At $x=0$ its height is $a^2-2a^2=-a^2$.
S: This must be $-9$, so $a^2=9$ and $a=3$.
S: Check: the tangent at 3 is $y=9+6(x-3)=6x-9$, and at 0 it is $-9$.
:::

## Explain it yourself

::: tell
Q: How can a car have a speed at one single moment? Explain it with average speeds.
S: An average speed needs two moments: distance divided by time.
S: Take the second moment closer and closer to the first. The average speeds come closer to one number.
S: This number, the limit, is the speed at the moment. It is the derivative of the distance.
:::
