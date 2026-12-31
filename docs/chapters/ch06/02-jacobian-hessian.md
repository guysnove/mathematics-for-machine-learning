---
title: Jacobian and Hessian
idea: The Jacobian collects all slopes. The Hessian collects all bends.
needs: ["6.1", "5.17"]
terms:
  Jacobian: "The matrix of all first derivatives. Row i belongs to output i."
  Hessian: "The matrix of all second derivatives of a function with one output."
  Newton's method: "Jump to the lowest point of the local bowl: x − H⁻¹∇f."
---
A function with one input has one slope. A function with 3 outputs and 100 inputs has 300 slopes. How do you keep them in order? You put them in a table. And a table of numbers is a matrix, so everything from Chapter 5 is ready to help.

## All slopes in one matrix

Let $\mathbf{f}$ have several inputs and several outputs. The **Jacobian** $J$ has one row for each output and one column for each input:

$$J_{ij}=\frac{\partial f_i}{\partial x_j}$$

For $\mathbf{f}(x,y)=(x^2y,\ x+3y)$:

$$J=\begin{pmatrix}2xy&x^2\\1&3\end{pmatrix}$$

At $(1,2)$ it is $\begin{pmatrix}4&1\\1&3\end{pmatrix}$.

## Up close, everything is a matrix

A curve looks like a line up close. In the same way, a bent map of the plane looks like a matrix up close, and this matrix is the Jacobian:

$$\mathbf{f}(\mathbf{x}+\mathbf{h})\approx\mathbf{f}(\mathbf{x})+J\mathbf{h}$$

::: sim localmap
Real map and prediction
The bent grid shows the real map. Make the square smaller. How well does the yellow shape predict the blue one?
:::

The size of the determinant of $J$ tells how much small areas grow. This is the Jacobian determinant from [[4.15]].

::: rule Chain rule with matrices
If you do $g$ first and then $f$, the Jacobian of both together is $J_f\,J_g$. A chain of functions becomes a product of matrices.
:::

::: why why a chain becomes a product
Take a small step $\mathbf{h}$. Up close, $g$ is a matrix, so its output moves by about $J_g\mathbf{h}$. This small change is the step that $f$ gets. Up close, $f$ is a matrix too, so its output moves by about

$$J_f\,(J_g\mathbf{h})=(J_f\,J_g)\,\mathbf{h}$$

So the matrix of both together is $J_f\,J_g$. The one that works first stands next to $\mathbf{h}$, as always.
:::

::: ask
Q: What is the first row of the Jacobian of $(x+y^2,\ 3xy)$ at $(2,1)$?
A: 1, 2 := [diff(x+y^2,x).subs({x:2,y:1}),diff(x+y^2,y).subs({x:2,y:1})] !list
H: The first row belongs to the first output, $x+y^2$.
S: $\frac{\partial}{\partial x}=1$ and $\frac{\partial}{\partial y}=2y=2$.
:::

## All bends in one matrix

For a function with **one** output, take all second derivatives. This is the **Hessian** $H$. For $f=x^3+2xy+y^2$ the first derivatives are $3x^2+2y$ and $2x+2y$, so

$$H=\begin{pmatrix}6x&2\\2&2\end{pmatrix}$$

If the second derivatives are continuous, it is symmetric: it does not matter which variable you use first. (At a corner, as in ReLU, there is no Hessian.)

Near a point, the function looks like its Taylor polynomial, now with vectors:

$$f(\mathbf{x}+\mathbf{h})\approx f(\mathbf{x})+\nabla f\cdot\mathbf{h}+\tfrac{1}{2}\mathbf{h}^TH\mathbf{h}$$

At a flat point the middle part is gone, and the Hessian usually decides.

::: rule Flat point: which kind?
These tests are for functions whose second derivatives have no jumps. "Minimum" and "maximum" mean here: compared with the points nearby.

$H$ positive definite: a minimum.

All eigenvalues negative: a maximum.

Some positive, some negative: a saddle point.

If an eigenvalue is 0 and the others don't have mixed signs, this test can't decide.
:::

::: sim bowl
The Hessian makes the landscape
Think of the matrix as the Hessian at a flat point. Set a = 2, b = 0, c = −2. Then find all three kinds of flat points. (The board draws the height $\mathbf{x}^TA\mathbf{x}$, so its Hessian is really $2A$. The kind of point is the same.)
:::

## Newton's method

If you know the bend, and the Hessian is positive definite, you can jump straight to the lowest point of the local bowl:

$$\mathbf{x}_{\text{new}}=\mathbf{x}-H^{-1}\nabla f$$

This is **Newton's method**. (Without a bowl, the same formula can jump to a top or to a saddle.) If the function really is a bowl of the form in [[5.17]], one step is enough.

::: why where Newton's step comes from
The gradient changes when you take a step $\mathbf{h}$. Its Jacobian is the Hessian, so the new gradient is about $\nabla f+H\mathbf{h}$. You want to land where the gradient is zero:

$$\nabla f+H\mathbf{h}=\mathbf{0}\quad\text{so}\quad\mathbf{h}=-H^{-1}\nabla f$$
:::

## Worked examples

::: example Saddle or bowl?
Q: What kind of point is $(0,0)$ for $f=x^2-4xy+y^2$?
S: The gradient $(2x-4y,\ -4x+2y)$ is zero at $(0,0)$.
S: $H=\begin{pmatrix}2&-4\\-4&2\end{pmatrix}$, with the determinant $4-16=-12$.
A: The determinant is negative, so it is a saddle.
:::

::: example One Newton step
Q: Take one Newton step from $(0,0)$ for $f=x^2+y^2-2x-4y$.
S: Gradient at $(0,0)$: $(-2,-4)$. Hessian: $\begin{pmatrix}2&0\\0&2\end{pmatrix}$.
S: $H^{-1}\nabla f=(-1,-2)$, so the new point is $(0,0)-(-1,-2)=(1,2)$.
A: $(1,2)$. There the gradient is zero, so one step was enough.
:::

::: example Two flat points
Q: Find all flat points of $f=x^3+y^3-3xy$, and say which kind each one is.
S: Gradient: $(3x^2-3y,\ 3y^2-3x)$. Both are zero when $y=x^2$ and $x=y^2$.
S: Put the first into the second: $x=x^4$, so $x(x^3-1)=0$. This gives $x=0$ and $x=1$. The points are $(0,0)$ and $(1,1)$.
S: $H=\begin{pmatrix}6x&-3\\-3&6y\end{pmatrix}$.
S: At $(0,0)$ the determinant is $0-9=-9$. It is negative, so this is a saddle point.
S: At $(1,1)$: $6>0$ and $36-9=27>0$. Positive definite, so this is a minimum.
A: $(0,0)$ is a saddle point. $(1,1)$ is a minimum, at least compared with the points nearby.
:::

%% M([diff(x**2*y,x),diff(x**2*y,y)],[1,3]).subs({x:1,y:2}) == M([4,1],[1,3])
%% hessian(x**3+2*x*y+y**2,(x,y)) == M([6*x,2],[2,2])
%% M([2,-4],[-4,2]).det() == -12
%% hessian(x**2*y+y**3,(x,y)).subs({x:1,y:1}) == M([2,2],[2,6])
%% solve([2*x-2,2*y-4],[x,y]) == {x:1,y:2}

## In machine learning

::: note
Why are large networks not trained with the plain form of Newton's method? With a million parameters, the Hessian has a million times a million entries. With 4 bytes for each entry, that is 4 terabytes, far more than the memory of a normal computer, and you would need it again in every step. So most people use only the gradient, and take many small steps. (Some methods use a part of the curvature without ever writing down the whole Hessian.)
:::

## Practice

::: practice
Q: $\mathbf{f}(x,y)=(xy,\ x-y)$. Give the first row of the Jacobian at $(3,5)$.
A: 5, 3 := [5,3] !list
H: The first output is $xy$.
S: $\frac{\partial}{\partial x}=y=5$ and $\frac{\partial}{\partial y}=x=3$.

Q: A function has 100 inputs and 3 outputs. What is the size of its Jacobian?
A: [x] $3\times 100$ :: Yes. One row for each output, one column for each input.
A: [ ] $100\times 3$ :: Rows belong to the outputs.
A: [ ] $100\times 100$ :: This would be the size of a Hessian, for a function with one output.
S: Rows are outputs, columns are inputs: $3\times 100$.

Q: What is the Jacobian of $\mathbf{f}(\mathbf{x})=A\mathbf{x}$?
A: [ ] $A^T$ :: Look at one output: $a_{i1}x_1+a_{i2}x_2$. What are its derivatives?
A: [x] $A$ :: Yes. The best linear map for a linear map is the map itself.
A: [ ] $2A$ :: The 2 appears for $\mathbf{x}^TA\mathbf{x}$.
S: Output $i$ is $a_{i1}x_1+a_{i2}x_2+\dots$, and its derivatives are row $i$ of $A$.

Q: Let $f=x^4+xy+2y^2$. Which number stands in row 1, column 1 of the Hessian at $(1,0)$?
A: 12 := diff(x^4+x*y+2*y^2,x,2).subs({x:1,y:0})
H: Differentiate two times for $x$.
S: $4x^3+y$, then $12x^2$. At $x=1$ this is 12.

Q: At a flat point the Hessian is $\begin{pmatrix}4&2\\2&2\end{pmatrix}$. What kind of point is it?
A: [x] A minimum :: Yes. $4>0$ and $8-4=4>0$, so the matrix is positive definite.
A: [ ] A saddle :: The determinant is $8-4=4$, which is positive.
A: [ ] A maximum :: For this, the first entry would have to be negative.
S: Positive definite means a bowl, so it is a minimum.

Q: Take one Newton step for $f(x)=x^2-6x$ from $x=0$. Where do you land?
A: 3 := 0-(-6)/2
H: $f'(0)=-6$ and $f''=2$.
S: $0-\frac{-6}{2}=3$. That is exactly the minimum.
:::

## Common mistakes

::: mistakes
Rows and columns of the Jacobian mixed up. => Rows are outputs, columns are inputs.
Forgetting the $\frac{1}{2}$ in front of $\mathbf{h}^TH\mathbf{h}$. => It is the $\frac{1}{2!}$ of the Taylor polynomial.
:::

## On your own

::: own
Q: Look for the lowest point of $f(x)=\frac{x^3}{3}-5x$ for $x>0$ with Newton's method. Start at $x=2$. Where are you after one step (exactly), and after two steps (four digits after the point)? Which famous number do you come close to?
A: after one step || 2.25 := 2-(4-5)/4
A: after two steps || 2.2361 := 2.25-(2.25^2-5)/4.5 !~0.00006 !decimal
S: $f'(x)=x^2-5$ and $f''(x)=2x$. So the step is $x-\frac{x^2-5}{2x}$.
S: From 2: $2-\frac{-1}{4}=2.25$.
S: From 2.25: $2.25-\frac{0.0625}{4.5}\approx 2.2361$.
S: The flat point is where $x^2=5$. So you come close to $\sqrt{5}$, with four right digits after only two steps.
:::

## Explain it yourself

::: tell
Q: What is the difference between the Jacobian and the Hessian? Explain it with a landscape and with a map.
S: The Jacobian holds all first derivatives. It says how the outputs react to small steps, like a small map of the function near one point.
S: The Hessian holds all second derivatives of a function with one output. It says how the landscape bends.
S: At a flat point the Hessian usually tells you if you stand in a bowl, on a hill or on a saddle. If an eigenvalue is 0, it may not be enough: $x^4+y^2$ and $-x^4+y^2$ have the same Hessian at the origin, but only the first one has a minimum there.
:::
