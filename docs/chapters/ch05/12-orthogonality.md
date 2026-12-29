---
title: Orthogonality
idea: Directions at right angles don't disturb each other, and that makes everything easy.
needs: ["5.11", "5.10"]
terms:
  orthonormal: "Vectors that are orthogonal to each other and all have the length 1."
  orthogonal matrix: "A square matrix with orthonormal columns. Its inverse is its transpose."
  Gram-Schmidt: "A method that turns independent vectors into orthogonal ones."
---
In a city with a square street plan, it is easy to describe the way: so many blocks east, so many north. Going north never changes how far east you are. In a city with slanted streets, every step changes both. Right angles keep things separate.

## At right angles

Vectors are **orthogonal** if every pair has the dot product 0. If all of them also have the length 1, they are **orthonormal**. The usual directions $(1,0)$ and $(0,1)$ are orthonormal. So are $(0.6,0.8)$ and $(-0.8,0.6)$.

Orthogonal vectors (none of them zero) are always independent.

## Coordinates for free

In a slanted basis, you must solve equations to find the coordinates. In an orthonormal basis, each coordinate is simply a dot product. Take $\mathbf{q}_1=(0.6,0.8)$, $\mathbf{q}_2=(-0.8,0.6)$ and the point $(2,11)$:

$$(2,11)\cdot\mathbf{q}_1=1.2+8.8=10\qquad(2,11)\cdot\mathbf{q}_2=-1.6+6.6=5$$

So $(2,11)=10\,\mathbf{q}_1+5\,\mathbf{q}_2$.

## Matrices that only turn

Put orthonormal vectors into the columns of a square matrix $Q$. This is an **orthogonal matrix**.

::: rule Orthogonal matrix
$Q^TQ=I$, so $Q^{-1}=Q^T$.

$Q$ keeps all lengths and all angles. It turns or mirrors, and it never stretches.
:::

::: why why the inverse is the transpose
The entry in row $i$, column $j$ of $Q^TQ$ is the dot product of column $i$ and column $j$ of $Q$. The columns are orthonormal. So a column with itself gives 1, and two different columns give 0. That is exactly the identity matrix.

Now the lengths and angles. For any two vectors:

$$(Q\mathbf{x})^T(Q\mathbf{y})=\mathbf{x}^TQ^TQ\,\mathbf{y}=\mathbf{x}^T\mathbf{y}$$

So no dot product changes. Lengths and angles are made from dot products, so they don't change either.
:::

The inverse costs nothing: just swap rows and columns.

::: ask
Q: Let $Q=\begin{pmatrix}0.6&-0.8\\0.8&0.6\end{pmatrix}$. What is the first row of $Q^{-1}$?
A: 0.6, 0.8 := list(M([3/5,-4/5],[4/5,3/5]).inv())[0:2] !list
H: The inverse is the transpose.
S: The first column becomes the first row: $0.6,0.8$.
:::

## Make vectors orthogonal

The method **Gram-Schmidt** turns two independent vectors into two orthogonal ones. Keep the first. From the second, take away its shadow on the first:

$$\mathbf{w}_2=\mathbf{v}_2-\frac{\mathbf{v}_2\cdot\mathbf{v}_1}{\mathbf{v}_1\cdot\mathbf{v}_1}\,\mathbf{v}_1$$

::: sim gram
Take away the shadow
Pink is the shadow of the blue vector on the yellow line. Remove it. At which angle does the rest stand?
:::

For $\mathbf{v}_1=(1,2)$ and $\mathbf{v}_2=(3,1)$: the dot products are 5 and 5, so the shadow is $1\cdot(1,2)$. What is left is $(2,-1)$. Check: $1\times 2+2\times(-1)=0$.

## Errors stand at a right angle

Look at the best line through three points from [[5.7]]: $\hat{y}=\frac{5}{6}+\frac{3}{2}x$. The **residuals** (real value minus prediction) are $\frac{1}{6},-\frac{1}{3},\frac{1}{6}$. For example, $1-\frac{5}{6}=\frac{1}{6}$ for the first point. (In [[1.18]] an error was prediction minus real value. A residual has the opposite sign, and the size is the same.) Their sum is 0. And their dot product with the $x$ values $(0,1,2)$ is $-\frac{1}{3}+\frac{2}{6}=0$. The residuals are orthogonal to every column of $X$. That is no accident. In the next lesson you will see why.

## Worked examples

::: example Are they orthogonal?
Q: Check $(2,1,2)$, $(1,2,-2)$ and $(2,-2,-1)$. Then make them orthonormal.
S: First and second: $2+2-4=0$. First and third: $4-2-2=0$. Second and third: $2-4+2=0$.
S: Each length is $\sqrt{9}=3$.
A: They are orthogonal. Divide each one by 3 to make them orthonormal.
:::

::: example Keep the length
Q: $Q$ is orthogonal and $\mathbf{x}$ has the length 5. How long is $Q\mathbf{x}$?
S: $\|Q\mathbf{x}\|^2=(Q\mathbf{x})^T(Q\mathbf{x})=\mathbf{x}^TQ^TQ\,\mathbf{x}=\mathbf{x}^T\mathbf{x}$
A: Still 5.
:::

::: example Gram-Schmidt with three vectors
Q: Make $(1,1,0)$, $(1,0,1)$ and $(0,1,1)$ orthogonal.
S: Keep $\mathbf{w}_1=(1,1,0)$.
S: The shadow of $(1,0,1)$ on it: $\frac{1}{2}(1,1,0)$. What is left: $\left(\frac{1}{2},-\frac{1}{2},1\right)$. To avoid fractions, take 2 times this: $\mathbf{w}_2=(1,-1,2)$.
S: From $(0,1,1)$ take away both shadows. On $\mathbf{w}_1$: $\frac{1}{2}(1,1,0)$. On $\mathbf{w}_2$: the dot products are $-1+2=1$ and $1+1+4=6$, so $\frac{1}{6}(1,-1,2)$.
S: First component: $0-\frac{1}{2}-\frac{1}{6}=-\frac{2}{3}$. Second: $1-\frac{1}{2}+\frac{1}{6}=\frac{2}{3}$. Third: $1-0-\frac{2}{6}=\frac{2}{3}$.
S: Check with $\mathbf{w}_2$: $-\frac{2}{3}-\frac{2}{3}+\frac{4}{3}=0$.
A: $(1,1,0)$, $(1,-1,2)$ and $\left(-\frac{2}{3},\frac{2}{3},\frac{2}{3}\right)$.
:::

%% V(2,1,2).dot(V(1,2,-2)) == 0
%% V(2,1,2).dot(V(2,-2,-1)) == 0
%% V(1,2,-2).dot(V(2,-2,-1)) == 0
%% V(3,1)-V(3,1).dot(V(1,2))/5*V(1,2) == V(2,-1)
%% V(1,2,4)-M([1,0],[1,1],[1,2])*V(5/6,3/2) == V(1/6,-1/3,1/6)

## In machine learning

::: note
In a very deep network, signals pass through many matrices. If each one stretches a little, the signal explodes. If each one shrinks a little, it dies. Orthogonal matrices do neither. So they are a good choice for starting values.
:::

## Practice

::: practice
Q: Are $(1,2,-1)$ and $(3,-1,1)$ orthogonal? Give their dot product.
A: 0 := 3-2-1
H: Multiply in pairs and add.
S: $3-2-1=0$. Yes, they are.

Q: Which vector is orthogonal to $(3,4)$?
A: [ ] $(4,3)$ :: $12+12=24$, not 0.
A: [x] $(-4,3)$ :: Yes. The dot product is $-12+12=0$.
A: [ ] $(-3,-4)$ :: This one points in exactly the opposite direction.
S: In the plane, swap the components and turn one sign.

Q: Use $\mathbf{q}_1=(0.6,0.8)$ and $\mathbf{q}_2=(-0.8,0.6)$. What are the coordinates of $(5,0)$?
A: For $\mathbf{q}_1$ || 3 := 5*0.6
A: For $\mathbf{q}_2$ || -4 := -5*0.8
H: Two dot products.
S: $5\times 0.6=3$ and $5\times(-0.8)=-4$.

Q: Use Gram-Schmidt on $\mathbf{v}_1=(2,0)$ and $\mathbf{v}_2=(3,4)$. Find $\mathbf{w}_2$.
A: 0, 4 := list(V(3,4)-V(3,4).dot(V(2,0))/4*V(2,0)) !list
H: What is the shadow of $(3,4)$ on the $x$-axis?
S: The shadow is $\frac{6}{4}(2,0)=(3,0)$. What is left is $(0,4)$.

Q: The residuals of a least squares line are $1,-2,3$ and one more. The line has a free height. What is the last residual?
A: -2 := -(1-2+3)
H: The residuals are orthogonal to the column of ones.
S: So they add up to 0: $1-2+3=2$, and the last one is $-2$.
:::

## Common mistakes

::: mistakes
An orthogonal matrix has orthogonal columns of any length. => The columns must also have the length 1.
Orthogonal and independent mean the same. => Orthogonal vectors are independent if none of them is zero. But $(1,0)$ and $(1,1)$ are independent without being orthogonal.
:::

## On your own

::: own
Q: The matrix $Q=\begin{pmatrix}0.28&-0.96\\0.96&0.28\end{pmatrix}$ is orthogonal. For which vector $\mathbf{x}$ is $Q\mathbf{x}=(5,10)$? You don't need to solve any equations.
A: first || 11 := 0.28*5+0.96*10
A: second || -2 := -0.96*5+0.28*10
S: $Q^{-1}=Q^T$, so $\mathbf{x}=Q^T(5,10)$.
S: The rows of $Q^T$ are the columns of $Q$: $0.28\times 5+0.96\times 10=1.4+9.6=11$.
S: $-0.96\times 5+0.28\times 10=-4.8+2.8=-2$.
S: Check the length: $121+4=125$ and $25+100=125$. It did not change.
:::

## Explain it yourself

::: tell
Q: Why is it so practical to have an orthonormal basis? Compare it with a slanted basis.
S: In a slanted basis the directions influence each other. You must solve equations to find the coordinates.
S: In an orthonormal basis, each coordinate is simply one dot product. The others don't matter.
S: And the inverse of the matrix is only its transpose, so undoing is easy.
:::
