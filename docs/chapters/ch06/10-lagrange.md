---
title: Best with a Condition
idea: At the best allowed point, the contour line just touches the condition.
needs: ["6.5", "5.14"]
terms:
  constraint: "A condition that a solution must satisfy, such as x + y = 20."
  Lagrange multiplier: "The number λ in ∇f = λ∇g. It tells how much a looser condition is worth."
---
You want the largest garden, but you have only 40 meters of fence. You want the best model, but it must fit into a phone. In real life, "as good as possible" nearly always comes with a condition. The slope is then usually not zero at the best point. Something else is true there.

## Touch, don't cross

A garden has the sides $x$ and $y$ and 40 meters of fence. So $x+y=20$. The area is $xy$. You may walk only along the line $x+y=20$, and you want to get as high as possible.

::: sim lagrange
Move along the fence line
The white line is the condition. The blue curve joins all gardens with the same area. Move x until the blue curve only touches the line. Compare the directions of the two arrows.
:::

If the contour curve **crosses** the line, you can still improve: move along the line to the better side. At the best point the curve only **touches** the line. Then both gradients point along the same line:

::: rule Lagrange multipliers
For smooth functions, at the best point of $f$ under the condition $g=c$ (where $\nabla g$ is not zero):

$$\nabla f=\lambda\,\nabla g\qquad\text{and}\qquad g=c$$
:::

::: why why both gradients lie on one line
You may move only along the curve $g=c$. Let $\mathbf{t}$ be the direction of this curve at your point. Along the curve, $g$ does not change, so its slope in this direction is 0: $\nabla g\cdot\mathbf{t}=0$.

At the best point, the slope of $f$ along the curve must be 0 too. Otherwise you could take a small step forward or back and improve. So $\nabla f\cdot\mathbf{t}=0$.

Both gradients stand at a right angle to the same direction $\mathbf{t}$. In the plane there is only one such line. So $\nabla f$ is a multiple of $\nabla g$, and we call the factor $\lambda$.
:::

The condition is called a **constraint**. The number $\lambda$ is the **Lagrange multiplier**.

For the garden: $\nabla f=(y,x)$ and $\nabla g=(1,1)$. So $y=\lambda$ and $x=\lambda$. Both sides are equal, and with $x+y=20$ you get $x=y=10$. The area is 100.

::: ask
Q: For which $x$ and $y$ is $xy$ as large as possible, if $x+2y=8$?
A: $x=$ || 4 := solve([y-lam,x-2*lam,x+2*y-8],[x,y,lam])[x]
A: $y=$ || 2 := solve([y-lam,x-2*lam,x+2*y-8],[x,y,lam])[y]
H: $\nabla f=(y,x)$ and $\nabla g=(1,2)$.
S: $y=\lambda$ and $x=2\lambda$, so $x=2y$.
S: $2y+2y=8$ gives $y=2$ and $x=4$. The largest value is 8.
:::

## What λ tells you

$\lambda$ has a meaning: it is the price of the condition. For the garden, $\lambda=10$. If $x+y$ may grow from 20 to 21, the best area grows by about 10. (Exactly: $10.5^2=110.25$.) So one more meter in $x+y$ is worth about 10 square meters.

## Conditions with ≥ and ≤

If the condition is an inequality, there are two cases. Take $(x-2)^2$ with $x\ge 3$. Without the condition the best point is 2, but that is not allowed. So the best allowed point is at the border, $x=3$. With $x\ge 1$, the point 2 is allowed, and the condition plays no role at all. The next lesson, [[6.11]], gives one rule for both cases.

## Eigenvectors, once more

In which direction do data vary most? You look for a unit vector $\mathbf{w}$ that makes $\mathbf{w}^T\Sigma\mathbf{w}$ as large as possible. The condition is $\mathbf{w}^T\mathbf{w}=1$. Lagrange says

$$2\Sigma\mathbf{w}=\lambda\cdot 2\mathbf{w}\qquad\text{so}\qquad\Sigma\mathbf{w}=\lambda\mathbf{w}$$

This is the equation for eigenvectors, so the best direction is one of them. Which one? Multiply both sides by $\mathbf{w}^T$ from the left. Because $\mathbf{w}^T\mathbf{w}=1$, you get $\mathbf{w}^T\Sigma\mathbf{w}=\lambda$. So the variance in this direction is the eigenvalue itself. Take the eigenvector with the largest eigenvalue. In [[5.14]] and [[5.19]] this was a claim. Now it is proved.

## Worked examples

::: example The closest point of a line
Q: Which point on the line $x+y=2$ is closest to the origin?
S: Make $f=x^2+y^2$ small, with $g=x+y=2$.
S: $\nabla f=(2x,2y)$ and $\nabla g=(1,1)$. So $2x=\lambda=2y$, and $x=y$.
A: $(1,1)$. The squared distance is 2.
:::

::: example On a circle
Q: Find the largest and the smallest value of $x+y$ on the circle $x^2+y^2=2$.
S: $(1,1)=\lambda(2x,2y)$, so $x=y$.
S: $2x^2=2$ gives $x=1$ or $x=-1$.
A: The largest value is 2, at $(1,1)$. The smallest is $-2$, at $(-1,-1)$.
:::

::: example The most uncertain guess
Q: Three probabilities add up to 1. For which ones is the **entropy** $f=-(p_1\ln p_1+p_2\ln p_2+p_3\ln p_3)$ largest? (The entropy measures how uncertain you are.)
S: The condition is $g=p_1+p_2+p_3=1$, so $\nabla g=(1,1,1)$.
S: The derivative of $-p\ln p$ is $-\ln p-1$.
S: Lagrange: $-\ln p_1-1=\lambda$, and the same for $p_2$ and $p_3$. So all three logarithms are equal, and all three probabilities are equal.
S: With the condition: $3p=1$, so $p=\frac{1}{3}$.
S: The entropy there is $-3\cdot\frac{1}{3}\ln\frac{1}{3}=\ln 3\approx 1.10$. If one of them is 1 and the others are 0, it is 0. (Here $0\ln 0$ counts as 0, because $p\ln p$ goes to 0 when $p$ does.)
S: Why is it the largest value of all? The second derivative of $-p\ln p$ is $-\frac{1}{p}$, which is negative. So the curve bends down everywhere, and a flat point under this condition is the highest one.
A: $p_1=p_2=p_3=\frac{1}{3}$. You are most uncertain when all answers are equally likely.
:::

%% 10.5**2 == 110.25
%% solve([2*x-lam,2*y-lam,x+y-2],[x,y,lam]) == {x:1,y:1,lam:2}
%% solve([y-2*lam,x-lam,2*x+y-12],[x,y,lam]) == {x:3,y:6,lam:3}
%% solve([2*x-lam,2*y-2*lam,x+2*y-5],[x,y,lam]) == {x:1,y:2,lam:2}

## In machine learning

::: note
"Make the error small, but keep the weights small too." This is a constrained problem. With a Lagrange multiplier it becomes "error plus $\lambda$ times the size of the weights". (Here $\lambda$ is not negative. We make the error small and allow the size to be at most some limit, so the penalty must push the size down.) That is regularization, the topic of [[6.12]]. The $\lambda$ there plays the same role: it is the price for large weights.
:::

## Practice

::: practice
Q: The distance around a rectangle is 60 meters. How large can its area be?
A: 225 := 15*15 !usquare_meters
H: $x+y=30$
S: The best rectangle is a square with sides of 15: $15\times 15=225$.

Q: Find the largest value of $xy$ if $2x+y=12$.
A: 18 := 3*6
H: $y=2\lambda$ and $x=\lambda$.
S: $y=2x$, so $4x=12$ and $x=3$. Then $y=6$ and $3\times 6=18$.

Q: Which point on the line $x+2y=5$ is closest to the origin?
A: 1, 2 := [1,2] !list
H: $(2x,2y)=\lambda(1,2)$
S: $y=2x$, so $x+4x=5$ and $x=1$, $y=2$.

Q: Find the smallest value of $(x-1)^2$ if $x\ge 4$.
A: 9 := (4-1)^2
H: Is $x=1$ allowed?
S: 1 is not allowed. The closest allowed point is $x=4$, and $(4-1)^2=9$.
W: 0 :: This would need $x=1$, which is not allowed.

Q: The best profit has $\lambda=15$ for the condition "at most 100 hours of work". What does this mean?
A: [ ] The profit is 15. :: $\lambda$ is not the profit itself.
A: [x] One more hour would bring about 15 more profit. :: Yes. $\lambda$ is the price of the condition.
A: [ ] You need 15 more hours. :: $\lambda$ is measured in profit for each hour.
S: $\lambda$ says how fast the best value grows when the condition becomes looser.

Q: Why are the two gradients parallel at the best point?
A: [ ] Because both are zero :: Usually neither of them is zero.
A: [x] Because the two curves touch there :: Yes. A gradient stands at a right angle to its curve, and touching curves have the same direction.
A: [ ] Because $\lambda=1$ :: $\lambda$ can be any number.
S: Each gradient is at a right angle to its own contour. Where the contours touch, these directions agree.
:::

## Common mistakes

::: mistakes
Setting $\nabla f=\mathbf{0}$ and forgetting the condition. => With a condition, use $\nabla f=\lambda\nabla g$ together with $g=c$.
Stopping after one solution. => On a circle there are often two: one largest and one smallest.
:::

## On your own

::: own
Q: Find the smallest value of $x^2+2y^2$ if $x+y=6$. At which point is it? How large is $\lambda$?
A: x || 4 := 6*2/3
A: y || 2 := 6/3
A: lambda || 8 := 2*4
A: smallest value || 24 := 4^2+2*2^2
S: $\nabla f=(2x,4y)$ and $\nabla g=(1,1)$. So $2x=\lambda$ and $4y=\lambda$, which gives $x=2y$.
S: With the condition: $3y=6$, so $y=2$ and $x=4$. The value is $16+8=24$.
S: $\lambda=2\times 4=8$. If the 6 becomes 6.1, the smallest value grows by about $0.1\times 8=0.8$.
:::

## Explain it yourself

::: tell
Q: Explain with a hiking map why the best point on a path is where a contour line touches the path, and not where it crosses it.
S: A contour line joins places with the same height.
S: If the path crosses the contour line, it goes from lower to higher ground there. So you can get higher by walking on.
S: At the highest point of the path you can't get higher in either direction. There the path only touches the contour line.
:::
