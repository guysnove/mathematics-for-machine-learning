---
title: Gradients with Matrices
idea: Two short rules replace a page of partial derivatives.
needs: ["5.16", "4.7"]
terms:
  matrix calculus: "Rules for derivatives of functions of whole vectors and matrices."
---
In [[4.7]] you found the best line by writing down two partial derivatives. With 1,000 parameters you would need 1,000 lines. Nobody does that. With vectors, all partial derivatives fit into one line, and there are only a few rules.

## The gradient is a vector

For a function $f(\mathbf{x})$ of a whole vector, the gradient $\nabla f$ collects all partial derivatives. It has the same size as $\mathbf{x}$. For $f=x_1^2+3x_1x_2$ it is $(2x_1+3x_2,\ 3x_1)$.

## Two rules

You know that the derivative of $ax$ is $a$, and the derivative of $ax^2$ is $2ax$. With vectors it looks almost the same. This is **matrix calculus**:

::: rule The two most useful gradients
$\nabla(\mathbf{b}\cdot\mathbf{x})=\mathbf{b}$

$\nabla(\mathbf{x}^TA\mathbf{x})=2A\mathbf{x}$, if $A$ is symmetric
:::

::: why write it out for two components
Why are they true? Write them out for two components, and use only what you know from [[4.7]].

- $\mathbf{b}\cdot\mathbf{x}=b_1x_1+b_2x_2$. The partial derivatives are $b_1$ and $b_2$. Together they are $\mathbf{b}$.
- For $A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$ we have $\mathbf{x}^TA\mathbf{x}=ax_1^2+2bx_1x_2+cx_2^2$. The partial derivatives are $2ax_1+2bx_2$ and $2bx_1+2cx_2$. Take out the 2, and what is left is row 1 and row 2 of $A\mathbf{x}$. So together they are $2A\mathbf{x}$.

With more components it works in the same way.
:::

With $A=I$ the second one says: the gradient of $\|\mathbf{x}\|^2$ is $2\mathbf{x}$.

::: sim bowl {"grad":1}
Check the rule
Move the yellow point. The arrow is 2Ax. Does it cross the rings at a right angle? What is it at the origin?
:::

::: ask
Q: Let $f(\mathbf{x})=\mathbf{x}^TA\mathbf{x}$ with $A=\begin{pmatrix}1&2\\2&5\end{pmatrix}$. Find the gradient at $(1,1)$.
A: 6, 14 := list(2*M([1,2],[2,5])*V(1,1)) !list
H: $2A\mathbf{x}$
S: $A\mathbf{x}=(3,7)$, and two times this is $(6,14)$.
:::

## Least squares in three lines

The sum of the squared errors of a linear model is

$$S(\mathbf{b})=\|\mathbf{y}-X\mathbf{b}\|^2=\mathbf{y}^T\mathbf{y}-2\,\mathbf{b}^TX^T\mathbf{y}+\mathbf{b}^TX^TX\,\mathbf{b}$$

(The products $\mathbf{y}^TX\mathbf{b}$ and $\mathbf{b}^TX^T\mathbf{y}$ are the same number, so they appear together, with a 2.) Use the two rules:

$$\nabla S=-2X^T\mathbf{y}+2X^TX\,\mathbf{b}$$

Set it to zero, and there they are again, the normal equations: $X^TX\,\mathbf{b}=X^T\mathbf{y}$. The second derivatives are $2X^TX$. From [[5.16]] you know that this is a bowl, or a valley with a flat bottom if columns are dependent. So a flat point is always a minimum.

## Take steps instead of solving

You can also go to the minimum step by step, against the gradient:

$$\mathbf{x}_{\text{new}}=\mathbf{x}-\eta\,\nabla f(\mathbf{x})$$

The small number $\eta$ (the Greek letter eta) is the learning rate. For $f=x_1^2+x_2^2$ from $(2,4)$ with $\eta=0.1$: the gradient is $(4,8)$, so the next point is $(2,4)-0.1(4,8)=(1.6,3.2)$. This is gradient descent, and Chapter 6 is all about it.

## Worked examples

::: example The closest point
Q: Find the gradient of $f(\mathbf{x})=\|\mathbf{x}-\mathbf{c}\|^2$. Where is it zero?
S: Like $(x-c)^2$, whose derivative is $2(x-c)$.
A: $\nabla f=2(\mathbf{x}-\mathbf{c})$. It is zero at $\mathbf{x}=\mathbf{c}$, the closest point to $\mathbf{c}$.
:::

::: example Two steps
Q: Take two steps on $f(\mathbf{x})=\|\mathbf{x}-(4,2)\|^2$ from $(0,0)$ with $\eta=0.25$.
S: Gradient at $(0,0)$: $2(-4,-2)=(-8,-4)$. Step: $(0,0)-0.25(-8,-4)=(2,1)$.
S: Gradient at $(2,1)$: $(-4,-2)$. Step: $(2,1)+(1,0.5)=(3,1.5)$.
A: $(2,1)$ and then $(3,1.5)$. Each step covers half of the way that is left.
:::

::: example Least squares with a penalty
Q: Find the $\mathbf{b}$ that makes $f(\mathbf{b})=\|\mathbf{y}-X\mathbf{b}\|^2+\|\mathbf{b}\|^2$ smallest.
S: The gradient of the first part is $-2X^T\mathbf{y}+2X^TX\,\mathbf{b}$, as above.
S: The gradient of $\|\mathbf{b}\|^2$ is $2\mathbf{b}$, which is $2I\mathbf{b}$.
S: Set the sum to zero and divide by 2: $X^TX\,\mathbf{b}+I\,\mathbf{b}=X^T\mathbf{y}$.
S: Take out $\mathbf{b}$: $(X^TX+I)\,\mathbf{b}=X^T\mathbf{y}$.
S: $X^TX$ has no negative eigenvalue. So all eigenvalues of $X^TX+I$ are at least 1, and it always has an inverse.
A: $\mathbf{b}=(X^TX+I)^{-1}X^T\mathbf{y}$. This is called ridge regression, and you will meet it in [[6.10]].
:::

%% diff(a*x**2+2*b*x*y+c*y**2,x) == 2*a*x+2*b*y
%% diff(a*x**2+2*b*x*y+c*y**2,y) == 2*b*x+2*c*y
%% diff(x**2+3*x*y,x) == 2*x+3*y
%% 2*M([1,2],[2,5])*V(1,1) == V(6,14)
%% V(2,4)-V(4,8)/10 == V(8/5,16/5)
%% V(2,1)-V(-4,-2)/4 == V(3,3/2)
%% diff((V(x,y).T*M([3,1],[1,2])*V(x,y))[0],x) == 6*x+2*y

## In machine learning

::: note
Libraries such as PyTorch find gradients for you, for models with billions of parameters. You will still need this lesson, because you must know what the gradient means, and which shape it has. If the shapes don't fit, the formula is wrong. If they fit, it can still be wrong: a missing factor 2 does not change a shape.
:::

## Practice

::: practice
Q: Find the gradient of $5x_1+2x_2-x_3$.
A: 5, 2, -1 := [5,2,-1] !list
H: It is $\mathbf{b}\cdot\mathbf{x}$.
S: The gradient of $\mathbf{b}\cdot\mathbf{x}$ is $\mathbf{b}=(5,2,-1)$, everywhere.

Q: Find the gradient of $\|\mathbf{x}\|^2$ at $(3,-1,2)$.
A: 6, -2, 4 := [6,-2,4] !list
H: $2\mathbf{x}$
S: $2(3,-1,2)=(6,-2,4)$

Q: $f=x_1^2+x_2^2$. Start at $(1,-2)$ and take one step with $\eta=0.1$.
A: 0.8, -1.6 := list(V(1,-2)-V(2,-4)/10) !list
H: The gradient is $(2,-4)$.
S: $(1,-2)-(0.2,-0.4)=(0.8,-1.6)$

Q: $f(x)=x^2$ and $\eta=1$. You start at 3. Where are you after one step?
A: -3 := 3-6
H: The gradient at 3 is 6.
S: $3-6=-3$. The next step brings you back to 3. You jump forever.

Q: $X$ has 1,000 rows and 20 columns. Which size has the gradient of the squared error with respect to $\mathbf{b}$?
A: [ ] 1,000 :: This is the number of examples. $\mathbf{b}$ has one entry for each column.
A: [x] 20 :: Yes. The gradient has the same size as $\mathbf{b}$.
A: [ ] $1000\times 20$ :: This is the size of $X$.
S: There is one partial derivative for each parameter, so 20.

Q: Where is the gradient of $\mathbf{x}^TA\mathbf{x}-2\,\mathbf{b}\cdot\mathbf{x}$ zero? ($A$ is symmetric and has an inverse.)
A: [ ] At $\mathbf{x}=\mathbf{b}$ :: Set $2A\mathbf{x}-2\mathbf{b}$ to zero.
A: [x] At $\mathbf{x}=A^{-1}\mathbf{b}$ :: Yes. $2A\mathbf{x}=2\mathbf{b}$, so $A\mathbf{x}=\mathbf{b}$.
A: [ ] At $\mathbf{x}=\mathbf{0}$ :: There the gradient is $-2\mathbf{b}$.
S: $2A\mathbf{x}-2\mathbf{b}=\mathbf{0}$ means $A\mathbf{x}=\mathbf{b}$.
:::

## Common mistakes

::: mistakes
The gradient of $\mathbf{x}^TA\mathbf{x}$ is $A\mathbf{x}$. => For a symmetric $A$ it is $2A\mathbf{x}$. For any square $A$ it is $(A+A^T)\mathbf{x}$.
The gradient has another size than $\mathbf{x}$. => One partial derivative for each component.
:::

## On your own

::: own
Q: Find the lowest point of $f(x_1,x_2)=x_1^2+x_1x_2+x_2^2-5x_1-4x_2$ with vectors. First write it as $\mathbf{x}^TA\mathbf{x}-\mathbf{b}\cdot\mathbf{x}$. What are $x_1$ and $x_2$?
A: x1 || 2 := (2*5-4)/3
A: x2 || 1 := (2*4-5)/3
S: $A=\begin{pmatrix}1&0.5\\0.5&1\end{pmatrix}$, because $2b=1$. And $\mathbf{b}=(5,4)$.
S: Gradient: $2A\mathbf{x}-\mathbf{b}=\mathbf{0}$, so $\begin{pmatrix}2&1\\1&2\end{pmatrix}\mathbf{x}=(5,4)$.
S: From $2x_1+x_2=5$ and $x_1+2x_2=4$ you get $x_1=2$ and $x_2=1$.
S: $A$ is positive definite, because $1>0$ and $1-0.25>0$. So it is a bowl, and this is the lowest point.
:::

## Explain it yourself

::: tell
Q: Why does the gradient always have the same shape as the vector of the parameters? How can this help you find mistakes?
S: The gradient has one partial derivative for each parameter. So there are exactly as many numbers.
S: In a step you subtract the gradient from the parameters. That only works if the shapes are equal.
S: If your formula gives another shape, it is wrong. If the shape fits, the formula can still be wrong, for example by a factor of 2.
:::
