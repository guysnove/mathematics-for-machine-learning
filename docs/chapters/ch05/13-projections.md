---
title: Projections
idea: The shadow of a vector is the closest point, and least squares is nothing but a shadow.
needs: ["5.12", "5.7"]
terms:
  projection: "The point of a line or plane that is closest to a given point. Its shadow."
  fitted values: "The predictions of a model for the data it was trained on, written ŷ."
  residual: "Real value minus prediction. The error that is left."
---
Imagine that you float above flat ground, and the sun stands straight above you. Your shadow falls on the ground exactly below you. No other point of the ground is closer to you. This picture explains one of the most used methods in all of statistics.

## The shadow on a line

::: sim project
Find the closest point
Drag the blue vector. The yellow one is its shadow. At which angle does the pink line meet the white one? Turn the line until the pink part is as short as possible.
:::

The **projection** of $\mathbf{v}$ onto the line through the origin and $\mathbf{u}$ (not zero) is the point of the line that is closest to $\mathbf{v}$:

::: rule Projection onto a line
$$\text{proj}=\frac{\mathbf{v}\cdot\mathbf{u}}{\mathbf{u}\cdot\mathbf{u}}\,\mathbf{u}$$

What is left, $\mathbf{v}-\text{proj}$, is orthogonal to $\mathbf{u}$.
:::

::: why where the formula comes from
The shadow lies on the line, so it is $c\,\mathbf{u}$ for some number $c$. The way from the shadow to $\mathbf{v}$ must stand at a right angle to the line. If it did not, you could move along the line a little and come closer. So the dot product with $\mathbf{u}$ is 0:

$$(\mathbf{v}-c\,\mathbf{u})\cdot\mathbf{u}=0$$

Multiply out: $\mathbf{v}\cdot\mathbf{u}-c\,(\mathbf{u}\cdot\mathbf{u})=0$. So $c=\frac{\mathbf{v}\cdot\mathbf{u}}{\mathbf{u}\cdot\mathbf{u}}$, and this is the number in the rule.
:::

For $\mathbf{v}=(1,3)$ and $\mathbf{u}=(2,1)$: the dot products are 5 and 5. So the projection is $1\cdot(2,1)=(2,1)$. What is left is $(-1,2)$, with the length $\sqrt{5}$. That is the distance from the point to the line.

::: ask
Q: Project $(3,1)$ onto the line through the origin and $(1,2)$.
A: 1, 2 := list(V(3,1).dot(V(1,2))/5*V(1,2)) !list
H: $\mathbf{v}\cdot\mathbf{u}=5$ and $\mathbf{u}\cdot\mathbf{u}=5$.
S: $\frac{5}{5}(1,2)=(1,2)$
:::

## A model is a shadow

Now think big. You have $n$ data points. All real values together are one vector $\mathbf{y}$ in $\mathbb{R}^n$. Your model can only make predictions of the form $X\mathbf{b}$. These are the points of the column space of $X$, a flat space through the origin. Usually $\mathbf{y}$ does not lie in it. Real data have noise.

What is the best the model can do? Take the point of this flat space that is closest to $\mathbf{y}$: its shadow. These are the **fitted values** $\hat{\mathbf{y}}$. What is left, $\mathbf{y}-\hat{\mathbf{y}}$, are the **residuals**. They are orthogonal to every column of $X$:

$$X^T(\mathbf{y}-X\mathbf{b})=\mathbf{0}\quad\text{so}\quad X^TX\,\mathbf{b}=X^T\mathbf{y}$$

These are the normal equations. You have now found them in three ways: with calculus, with the transpose, and with a shadow.

::: sim regress
Pull on the data
Drag the points. The line follows. The residuals (real value minus prediction) always add up to zero, because the line may move up and down freely. Pull one point far away: what does it do to the line?
:::

## Worked examples

::: example The simplest model
Q: The data are 4, 7, 7, 10. The model may only use one constant for all of them. What are the fitted values and the residuals?
S: $X$ is a column of ones. Project $\mathbf{y}$ onto $(1,1,1,1)$: $\frac{4+7+7+10}{4}=7$.
S: So every prediction is 7, the mean.
A: Fitted values 7, 7, 7, 7. Residuals $-3,0,0,3$.
:::

::: example Distance to a line
Q: How far is $(5,0)$ from the line through the origin and $(3,4)$?
S: Projection: $\frac{15}{25}(3,4)=(1.8,2.4)$.
S: What is left: $(3.2,-2.4)$.
S: $\sqrt{10.24+5.76}=\sqrt{16}=4$
A: 4.
:::

::: example The shadow on a plane
Q: Project $\mathbf{y}=(1,2,6)$ onto the plane that is spanned by $(1,1,0)$ and $(0,0,1)$. How far is $\mathbf{y}$ from this plane?
S: The two vectors are orthogonal: $1\times 0+1\times 0+0\times 1=0$. So you may project onto each one alone, and add.
S: Onto $(1,1,0)$: $\frac{1+2}{2}(1,1,0)=(1.5,1.5,0)$.
S: Onto $(0,0,1)$: $\frac{6}{1}(0,0,1)=(0,0,6)$.
S: The shadow is $(1.5,1.5,6)$. What is left is $(-0.5,0.5,0)$.
S: Its length is $\sqrt{0.25+0.25}=\sqrt{0.5}\approx 0.71$.
A: The projection is $(1.5,1.5,6)$, and the distance is about 0.71.
:::

%% V(1,3).dot(V(2,1))/5*V(2,1) == V(2,1)
%% V(5,0)-V(5,0).dot(V(3,4))/25*V(3,4) == V(16/5,-12/5)
%% (M([1,1],[1,2],[1,3],[1,4]).T*M([1,1],[1,2],[1,3],[1,4])).inv()*M([1,1],[1,2],[1,3],[1,4]).T*V(2,3,5,6) == V(1/2,7/5)
%% V(2,1,2).dot(V(1,0,1))/2*V(1,0,1) == V(2,0,2)

## In machine learning

::: note
One point far away can pull the whole line towards it, because its error is squared. This is a real danger with real data. Look at your data before you fit a model.
:::

## Practice

::: practice
Q: Project $(2,5)$ onto the $x$-axis, the line through the origin and $(1,0)$.
A: 2, 0 := [2,0] !list
H: Where does the shadow fall?
S: $\frac{2}{1}(1,0)=(2,0)$

Q: Project $(2,1,2)$ onto the line through the origin and $(1,0,1)$.
A: 2, 0, 2 := list(V(2,1,2).dot(V(1,0,1))/2*V(1,0,1)) !list
H: $\mathbf{v}\cdot\mathbf{u}=4$ and $\mathbf{u}\cdot\mathbf{u}=2$.
S: $2(1,0,1)=(2,0,2)$

Q: How far is $(6,2)$ from the line through the origin and $(1,1)$? Give two digits after the point.
A: 2.83 := norm(V(6,2)-4*V(1,1)) !~0.005 !decimal
H: First find the projection: $\frac{8}{2}(1,1)$.
S: The projection is $(4,4)$. What is left is $(2,-2)$.
S: $\sqrt{4+4}=\sqrt{8}\approx 2.83$

Q: You project a point onto a line. Then you project the result onto the same line again. What happens?
A: [ ] It moves closer to the origin. :: It already lies on the line. What is its closest point?
A: [x] Nothing. :: Yes. The shadow lies on the line, and it is its own shadow.
A: [ ] It returns to the first point. :: The first point is lost. A projection has no inverse.
S: The closest point of the line is now the point itself.

Q: The model has one constant for all data: 2, 5, 8.
A: Fitted value || 5 := 5
A: Sum of the squared residuals || 18 := 9+0+9
H: The best constant is the mean.
S: The mean is 5. The residuals are $-3,0,3$, and $9+0+9=18$.

Q: Why are the residuals orthogonal to the columns of $X$?
A: [ ] Because the data are normal :: No condition on the data is needed.
A: [x] Because the closest point is exactly below :: Yes. If the angle were not 90°, a closer point would exist.
A: [ ] Because $X$ is orthogonal :: It usually is not, and it does not have to be.
S: The shortest way from a point to a flat space meets it at a right angle.
:::

## Common mistakes

::: mistakes
Dividing by the length of $\mathbf{u}$ instead of $\mathbf{u}\cdot\mathbf{u}$. => Use the squared length, unless $\mathbf{u}$ is a unit vector.
The residuals are zero if the model is the best one. => They are as small as possible, together. They are all zero only if every point lies exactly on the line.
:::

## On your own

::: own
Q: A model without an intercept says $\hat{y}=bx$. The data are $\mathbf{x}=(1,2,2)$ and $\mathbf{y}=(2,3,5)$. Find $b$ with a projection. What is the sum of the residuals?
A: b || 2 := (2+6+10)/(1+4+4)
A: sum of the residuals || 0 := (2-2)+(3-4)+(5-4)
S: The predictions $b\,\mathbf{x}$ are the points of a line through the origin. So project $\mathbf{y}$ onto $\mathbf{x}$.
S: $b=\frac{2+6+10}{1+4+4}=\frac{18}{9}=2$.
S: Fitted values: 2, 4, 4. Residuals: 0, $-1$ and 1. Their sum is 0 here, but this is luck. Without a column of ones it does not have to be 0.
S: What must be 0 is the dot product with $\mathbf{x}$: $0-2+2=0$.
:::

## Explain it yourself

::: tell
Q: Explain with a shadow what a least squares model does with the real values $\mathbf{y}$.
S: All possible predictions of the model form a flat space, like the ground.
S: The real values $\mathbf{y}$ usually lie outside of it, above the ground.
S: The model takes the point of the ground that is closest to $\mathbf{y}$: its shadow. What is left stands at a right angle to the ground. These are the residuals.
:::
