---
title: Matrix Operations
idea: Multiplying by a matrix moves space, and rows meet columns.
needs: ["5.3"]
terms:
  matrix-vector product: "Ax: each row of A meets x. It is also a mix of the columns of A."
  matrix product: "AB: every row of A meets every column of B."
---
A shop sells apples for 2 dollars and bread for 3. Customer 1 buys 4 apples and 1 bread. Customer 2 buys 1 apple and 5 breads. You can work out both bills at once, with one matrix. That is what matrices are made for: many small sums in one step.

## Adding and scaling

Matrices of the same size are added entry by entry. A scalar multiplies every entry. There is no surprise here.

## A matrix times a vector

$$\begin{pmatrix}4&1\\1&5\end{pmatrix}\begin{pmatrix}2\\3\end{pmatrix}=\begin{pmatrix}4\times 2+1\times 3\\1\times 2+5\times 3\end{pmatrix}=\begin{pmatrix}11\\17\end{pmatrix}$$

This is the **matrix-vector product**. Each row meets the vector: multiply in pairs, then add. The two bills are 11 and 17 dollars.

There is a second way to see it. $A\mathbf{x}$ is a mix of the **columns** of $A$: 2 times the first column plus 3 times the second.

## A matrix moves space

Every vector $\mathbf{x}$ goes to a new place, $A\mathbf{x}$. So a matrix is a machine that moves all points of the plane at once.

::: sim transform
Move the whole plane
The yellow arrow is the first column, the blue one is the second. Turn the picture by a quarter: first column (0, 1), second column (−1, 0). Then make a mirror image.
:::

::: rule Read a matrix as a movement
The first column shows where $(1,0)$ goes. The second column shows where $(0,1)$ goes. Everything else follows.
:::

## A matrix times a matrix

For $AB$, every row of $A$ meets every column of $B$. This is the **matrix product**.

::: sim rowcol
Row meets column
Choose a row of A and a column of B. Fill all four places of the result.
:::

::: rule Do the sizes fit?
$(m\times n)$ times $(n\times p)$ gives $m\times p$. The inner numbers must be equal.
:::

The order matters. $AB$ and $BA$ are usually different, and sometimes only one of them exists. In pictures: first turning and then stretching in one direction is not the same as first stretching and then turning. In $AB\mathbf{x}$, the matrix $B$ works first, because it stands next to $\mathbf{x}$.

::: ask
Q: $A$ has the size $4\times 2$ and $B$ has the size $2\times 5$. What is the size of $AB$?
A: [ ] $2\times 2$ :: The inner numbers disappear.
A: [x] $4\times 5$ :: Yes. The outer numbers stay.
A: [ ] It does not exist. :: The inner numbers, 2 and 2, are equal. So it exists.
S: $(4\times 2)(2\times 5)$: the inner numbers match, and the outer ones give $4\times 5$.
:::

::: note Where this leads
One layer of a neural network is a matrix product, plus a simple bend for each number. The chips used for machine learning are famous for one thing: they multiply large matrices extremely fast.
:::

::: example All predictions at once
Q: The model says $\hat{y}=0.5+2x$. Find the predictions for $x=1,2,3$ with one matrix.
S: Put a column of ones next to the $x$ values: $X=\begin{pmatrix}1&1\\1&2\\1&3\end{pmatrix}$. The parameters are $\mathbf{b}=(0.5,2)$.
S: Row by row: $0.5+2=2.5$, then $0.5+4=4.5$, then $0.5+6=6.5$.
A: $X\mathbf{b}=(2.5,4.5,6.5)$.
:::

::: example The order matters
Q: Let $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}3&0\\-1&2\end{pmatrix}$. Find $AB$ and $BA$.
S: $AB$: row 1 gives $1\times 3+2\times(-1)=1$ and $1\times 0+2\times 2=4$. Row 2 gives $-1$ and 2.
S: $BA$: row 1 gives 3 and 6. Row 2 gives $-1$ and $-2+2=0$.
A: $AB=\begin{pmatrix}1&4\\-1&2\end{pmatrix}$ and $BA=\begin{pmatrix}3&6\\-1&0\end{pmatrix}$. They are different.
:::

%% M([4,1],[1,5])*V(2,3) == V(11,17)
%% M([1,2],[0,1])*M([3,0],[-1,2]) == M([1,4],[-1,2])
%% M([3,0],[-1,2])*M([1,2],[0,1]) == M([3,6],[-1,0])
%% M([1,2],[3,4])*M([2,0],[1,1]) == M([4,2],[10,4])

## Practice

::: practice
Q: Find $\begin{pmatrix}3&1\\2&5\end{pmatrix}\begin{pmatrix}2\\-1\end{pmatrix}$.
A: 5, -1 := list(M([3,1],[2,5])*V(2,-1)) !list
H: Row 1: $3\times 2+1\times(-1)$.
S: $6-1=5$ and $4-5=-1$.

Q: Find $\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}1&-1\\4&2\end{pmatrix}$.
A: Row 1 || 6, 0 := list(M([2,1],[0,3])*M([1,-1],[4,2]))[0:2] !list
A: Row 2 || 12, 6 := list(M([2,1],[0,3])*M([1,-1],[4,2]))[2:4] !list
H: Row 1 of the first meets both columns of the second.
S: Row 1: $2+4=6$ and $-2+2=0$.
S: Row 2: $0+12=12$ and $0+6=6$.

Q: $A=\begin{pmatrix}2&7\\5&-3\end{pmatrix}$. Where does the vector $(1,0)$ go?
A: 2, 5 := list(M([2,7],[5,-3])*V(1,0)) !list
H: Look at the first column.
S: $A(1,0)$ is the first column: $(2,5)$.

Q: What does $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ do to the vector $(3,1)$?
A: -1, 3 := list(M([0,-1],[1,0])*V(3,1)) !list
H: Multiply row by row.
S: $0-1=-1$ and $3+0=3$. The vector turns by a quarter to the left.

Q: $A$ is $2\times 3$ and $B$ is $4\times 2$. Which product exists?
A: [ ] $AB$ :: The inner numbers are 3 and 4. They don't match.
A: [x] $BA$ :: Yes. The inner numbers are 2 and 2, and the result is $4\times 3$.
A: [ ] Both :: Check the inner numbers for $AB$.
S: $BA$: $(4\times 2)(2\times 3)$ fits. $AB$: $(2\times 3)(4\times 2)$ does not.
:::

## Common mistakes

::: mistakes
Multiplying two matrices entry by entry. => Rows meet columns.
$AB$ is always the same as $BA$. => Usually it is not.
:::
