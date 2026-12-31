---
title: Eigenvalues
idea: Most vectors are turned by a matrix. A few special ones are only stretched.
needs: ["5.8", "2.7"]
terms:
  eigenvector: "A vector, not zero, that a matrix only stretches: Av = λv."
  eigenvalue: "The factor λ by which the eigenvector is stretched."
  trace: "The sum of the diagonal entries. It equals the sum of the eigenvalues."
---
Spin a globe. Almost every point moves. But two points stay where they are: the North Pole and the South Pole. If you know this axis, you understand the whole movement. A matrix has such special directions too.

## Only stretched

A matrix usually turns a vector and changes its length. An **eigenvector** keeps its line. The matrix only stretches it, shrinks it, or flips it:

$$A\mathbf{v}=\lambda\mathbf{v}$$

The factor $\lambda$ is the **eigenvalue**.

::: sim eigen
Find the special directions
Turn the yellow vector until Av lies on the same line. There are two such directions for the first matrix. What are the eigenvalues? Then try the quarter turn.
:::

For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$: $A(1,1)=(3,3)$, so $\lambda=3$. And $A(1,-1)=(1,-1)$, so $\lambda=1$.

::: ask
Q: Let $A=\begin{pmatrix}1&3\\2&2\end{pmatrix}$ and $\mathbf{v}=(1,1)$. What is the eigenvalue?
A: $\lambda=$ || 4 := (M([1,3],[2,2])*V(1,1))[0]
H: Work out $A\mathbf{v}$. By which number was $\mathbf{v}$ multiplied?
S: $A\mathbf{v}=(4,4)=4(1,1)$, so $\lambda=4$.
:::

## Find them with an equation

::: why from the definition to an equation
$A\mathbf{v}=\lambda\mathbf{v}$ means $(A-\lambda I)\mathbf{v}=\mathbf{0}$. So the matrix $A-\lambda I$ sends a vector that is not zero to zero. Then it squashes the plane, and its determinant is 0.
:::

::: rule Find the eigenvalues
Solve $\det(A-\lambda I)=0$.

For a $2\times 2$ matrix this is $\lambda^2-(\text{trace})\,\lambda+\det A=0$, where the trace is $a+d$.
:::

Take $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ again. The trace is 4 and the determinant is 3: $\lambda^2-4\lambda+3=0$. The solutions are 1 and 3.

This gives you a quick check. The sum of the eigenvalues is the **trace**. Their product is the determinant. (Count an eigenvalue twice if it is a double solution of the equation. Complex solutions count too.)

## Special cases

- Triangular or diagonal matrix: the eigenvalues are the diagonal entries.
- An eigenvalue 0: the matrix has no inverse.
- A turn by 90°: no real eigenvalues. Every vector leaves its line.
- A symmetric matrix always has real eigenvalues, and its eigenvectors (for different eigenvalues) are orthogonal.

## Many steps become easy

If $A\mathbf{v}=2\mathbf{v}$, then $A$ used ten times gives $2^{10}\mathbf{v}=1024\,\mathbf{v}$. If you use $A$ again and again, the part along an eigenvector is multiplied by $\lambda$ each time. If $\lambda$ is larger than 1 in size, this part grows without end. If it is smaller than 1 in size, it fades away. (Can you split every vector into such parts? For many matrices, but not for all. [[5.15]] says when.) The eigenvalue itself never changes.

## Worked examples

::: example Two eigenvalues
Q: Find the eigenvalues of $\begin{pmatrix}5&2\\2&2\end{pmatrix}$.
S: Trace: $5+2=7$. Determinant: $10-4=6$.
S: $\lambda^2-7\lambda+6=0$, so $(\lambda-1)(\lambda-6)=0$.
A: 1 and 6. Check: $1+6=7$ and $1\times 6=6$.
:::

::: example Is it an eigenvector?
Q: Let $A=\begin{pmatrix}3&1\\2&2\end{pmatrix}$. Are $(1,2)$ and $(1,-2)$ eigenvectors?
S: $A(1,2)=(5,6)$. This is not a multiple of $(1,2)$.
S: $A(1,-2)=(1,-2)$. This is 1 times the vector.
A: $(1,2)$ no. $(1,-2)$ yes, with $\lambda=1$.
:::

::: example The way back from the eigenvalues
Q: A symmetric matrix $\begin{pmatrix}a&3\\3&d\end{pmatrix}$ has the eigenvalues 1 and 11. Find $a$ and $d$, with $a>d$.
S: The sum of the eigenvalues is the trace: $a+d=12$.
S: Their product is the determinant: $ad-9=11$, so $ad=20$.
S: Two numbers with the sum 12 and the product 20: 10 and 2.
S: Check: $\lambda^2-12\lambda+11=(\lambda-1)(\lambda-11)$.
A: $a=10$ and $d=2$.
:::

%% M([2,1],[1,2])*V(1,1) == 3*V(1,1)
%% M([2,1],[1,2])*V(1,-1) == V(1,-1)
%% solve(x**2-7*x+6,x) == [1,6]
%% M([3,1],[2,2])*V(1,2) == V(5,6)
%% M([3,1],[2,2])*V(1,-2) == V(1,-2)
%% M([5,2],[2,2]).eigenvals() == {1:1,6:1}

## In machine learning

::: note
Take the covariance matrix of your data: the table with all variances and covariances ([[5.17]]). Its eigenvectors show the main directions. Each eigenvalue is the variance in its direction, and their sum is the whole variance. The largest one belongs to the direction in which the data are spread out most. Keeping only the strongest directions is called principal component analysis, PCA. It can turn 1,000 columns into 20. [[5.19]] is about it.
:::

## Practice

::: practice
Q: Find the eigenvalues of $\begin{pmatrix}3&0\\5&-1\end{pmatrix}$. Type both.
A: -1, 3 := [-1,3] !set
H: The matrix is triangular.
S: They stand on the diagonal: 3 and $-1$.

Q: Find the eigenvalues of $\begin{pmatrix}3&2\\2&3\end{pmatrix}$. Type both.
A: 1, 5 := solve(x^2-6*x+5,x) !set
H: The trace is 6 and the determinant is 5.
S: $\lambda^2-6\lambda+5=0$ gives 1 and 5.

Q: A $2\times 2$ matrix has the trace 9 and the determinant 14. Find both eigenvalues.
A: 2, 7 := solve(x^2-9*x+14,x) !set
H: Which two numbers have the sum 9 and the product 14?
S: $2+7=9$ and $2\times 7=14$.

Q: $A\mathbf{v}=2\mathbf{v}$. You use $A$ three times on $\mathbf{v}$. By which number is $\mathbf{v}$ multiplied?
A: 8 := 2^3
H: Each time by 2.
S: $2\times 2\times 2=8$
W: 6 :: The factors multiply. They don't add.

Q: One eigenvalue of $A$ is 0. What follows?
A: [ ] All entries of $A$ are 0. :: The matrix with the rows $(1,2)$ and $(2,4)$ has an eigenvalue 0, too.
A: [x] $A$ has no inverse. :: Yes. The determinant is the product of the eigenvalues, so it is 0.
A: [ ] $A$ is the identity matrix. :: Its eigenvalues are all 1.
S: Some vector that is not zero becomes zero. This can't be undone.

Q: The variance table of some data has the eigenvalues 6 and 1. Which share of the whole variance lies in the main direction? Give a fraction.
A: 6/7 := 6/(6+1) !fraction
H: The whole variance is the sum of the eigenvalues.
S: $\frac{6}{6+1}=\frac{6}{7}$, about 86%.
:::

## Common mistakes

::: mistakes
The zero vector is an eigenvector. => It is not allowed. It would fit every $\lambda$.
The eigenvalues are always the diagonal entries. => You can be sure of this only for triangular and diagonal matrices.
:::

## On your own

::: own
Q: A $2\times 2$ matrix $A$ has the eigenvalues 2 and 5. What are the eigenvalues of $A+3I$, and what is the determinant of $A+3I$?
A: eigenvalues || 5, 8 := 2+3,5+3 !set
A: determinant || 40 := 5*8
S: Take an eigenvector: $A\mathbf{v}=2\mathbf{v}$. Then $(A+3I)\mathbf{v}=2\mathbf{v}+3\mathbf{v}=5\mathbf{v}$.
S: The eigenvector stays the same, and the eigenvalue grows by 3. So the new ones are 5 and 8.
S: The determinant is the product: $5\times 8=40$.
:::

## Explain it yourself

::: tell
Q: Explain to a friend what an eigenvector is, without a formula. Use a globe or a rubber sheet.
S: A matrix moves all arrows. Most of them turn and point in a new direction afterwards.
S: An eigenvector stays on its own line. It is only stretched, shrunk or flipped.
S: The eigenvalue says by which factor.
:::
