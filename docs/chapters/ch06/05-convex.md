---
title: Convex Functions
idea: In a convex landscape, every valley is the deepest one.
needs: ["6.2", "4.9"]
terms:
  convex set: "A set in which the straight line between any two points stays inside."
  convex function: "A function whose chords never lie below the graph."
---
You walk downhill in the fog until the ground is flat. Are you at the lowest point of the whole country? Usually you can't know. There may be a deeper valley behind the next hill. But for some landscapes you can be certain, and it is good to know which ones.

## Shapes without dents

In a **convex set** you can connect any two points with a straight line, and the line stays inside. A filled circle is a convex set. A ring or a crescent moon is not.

## Functions without dents

Take two points on a graph and connect them. This line is a chord. In a **convex function**, no chord ever lies below the graph.

::: sim chord
Test with a chord
Try the first three functions. The chord never lies below the curve. Then choose "two valleys" and find a pair of points that breaks the rule.
:::

::: rule How to test
These tests work for functions that you can differentiate twice.

One variable: $f$ is convex if $f''(x)\ge 0$ everywhere.

Many variables: $f$ is convex if the Hessian is positive semidefinite everywhere.
:::

$x^2$ and $e^x$ are convex. $|x|$ is convex too, although it has a corner. $x^4-2x^2$ is not: its second derivative $12x^2-4$ is negative at 0.

::: ask
Q: Is $x^2+4xy+y^2$ convex?
A: [ ] Yes, it has squares with plus signs. :: Test the Hessian. The mixed term is strong.
A: [x] No :: Right. The Hessian has the determinant $4-16=-12$, so it is a saddle.
A: [ ] Only for positive $x$ and $y$ :: The Hessian is the same everywhere.
S: $H=\begin{pmatrix}2&4\\4&2\end{pmatrix}$ has the determinant $-12$. So it goes down in some direction.
:::

## Why it is so useful

For a convex function, each tangent lies below the graph or touches it. So if the tangent is flat at some point, no other point can be lower.

::: rule The great advantage
If $f$ is convex and the gradient is zero at a point, this point is a **global** minimum.
:::

There may be several equally good points, on a flat bottom. If the bend is strictly positive everywhere, there is at most one.

You can also build convex functions from others: sums, positive multiples, the larger one of two convex functions, and a convex function of $A\mathbf{x}+\mathbf{b}$.

## What does this mean for models?

| Model | Loss | Convex? |
|---|---|---|
| Linear regression | squared error | Yes |
| Logistic regression (you will train one in [[6.11]]) | log loss | Yes |
| Neural network with hidden layers | almost any | No, in general |

::: note Where this leads
Neural networks are not convex, and still they learn well. Why? This is not fully understood. One observation: in very large networks, many different places in the landscape are almost equally good. You don't need the lowest point. You need a good one.
:::

::: example The chord test with numbers
Q: Check the chord of $x^2$ between $-1$ and 3 in the middle.
S: The heights are 1 and 9. The middle of the chord has the height $(1+9)\div 2=5$.
S: The middle of $-1$ and 3 is 1, and $1^2=1$.
A: $1\le 5$, so the graph lies below the chord. It fits.
:::

::: example Two errors added
Q: Find the minimum of $f(w)=(w-2)^2+(w-4)^2$. Why is it the global one?
S: Both parts are convex, so the sum is convex.
S: $f'(w)=2(w-2)+2(w-4)=4w-12$, which is 0 at $w=3$.
A: $w=3$. The function is convex, so no other place can be lower.
:::

%% diff(x**4-2*x**2,x,2) == 12*x**2-4
%% M([2,4],[4,2]).det() == -12
%% solve(diff((w-2)**2+(w-4)**2,w),w) == [3]
%% M([2,1],[1,2]).is_positive_definite == True

## Practice

::: practice
Q: Which set is convex?
A: [x] A full square :: Yes. The line between any two points stays inside.
A: [ ] A ring :: Connect two points on opposite sides. The line crosses the hole.
A: [ ] The letter L :: Connect both ends. The line leaves the letter.
S: Only the square has no hole and no dent.

Q: Let $f(x)=x^2+3x-5$. At which $x$ is its global minimum?
A: -1.5 := -3/2
H: $f''=2$ is positive, so it is convex. Set $f'$ to 0.
S: $2x+3=0$ gives $x=-1.5$.

Q: Check the chord of $x^2$ between 0 and 4, at the point $x=3$. What is the height of the chord there?
A: 12 := 16*3/4
H: The chord goes from height 0 to height 16.
S: At $x=3$ it is at three quarters of the way: $\frac{3}{4}\times 16=12$. The graph has $3^2=9$, which is lower.

Q: Is $e^x+x^2$ convex?
A: [x] Yes, the sum of convex functions is convex :: Yes. The second derivative $e^x+2$ is always positive.
A: [ ] No, because $e^x$ is not a bowl :: It does not have to be a bowl. It only must bend upward.
A: [ ] Only for $x>0$ :: $e^x+2$ is positive for negative $x$ too.
S: $f''(x)=e^x+2>0$ for every $x$.

Q: A convex function has the gradient zero at a point. What do you know?
A: [ ] It is a saddle point. :: A convex function never goes down on the other side.
A: [x] It is a global minimum. :: Yes. No other point is lower.
A: [ ] It is the only minimum. :: There may be a flat bottom with many equally low points.
S: Tangents of a convex function lie below the graph. A flat tangent means that nothing is lower.

Q: $f(x)=|x-1|+|x+1|$ is convex. What is its smallest value?
A: 2 := Abs(0-1)+Abs(0+1)
H: Try $x=0$, then $x=0.5$ and $x=1$.
S: Between $-1$ and 1 the two distances always add up to 2. So all these points are minima.
:::

## Common mistakes

::: mistakes
Convex means shaped like a hill. => It bends upward, like a bowl. The other one is called concave.
A convex function always has a minimum. => $e^x$ is convex and goes down forever without reaching a lowest point.
:::
