---
title: The Inverse
idea: The inverse undoes what a matrix did, if nothing was lost.
needs: ["5.5", "5.6"]
terms:
  inverse: "The matrix A⁻¹ that undoes A. A⁻¹A is the identity matrix."
  singular: "A square matrix without an inverse. It loses information."
---
You put on your socks, then your shoes. To undo it, you take off the shoes first, then the socks. Some things can be undone, and some can't: you can't unmix paint. Matrices are like this as well.

## Undo a matrix

For numbers, multiplying by $\frac{1}{5}$ undoes multiplying by 5. For a square matrix $A$, the **inverse** $A^{-1}$ undoes $A$:

$$A^{-1}A=I$$

::: sim undo
There and back again
Do A, then the inverse. Try all four matrices. Why does the last one have no way back?
:::

A square matrix without an inverse is called **singular**. It squashes the plane onto a line or a point. Many inputs land on the same output, so nobody can tell where they came from.

## Two by two

::: rule Inverse of a $2\times 2$ matrix
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$

If $ad-bc=0$, there is no inverse.
:::

::: why where the formula comes from
Multiply the matrix by the one with swapped places and turned signs, and see what happens:

$$\begin{pmatrix}d&-b\\-c&a\end{pmatrix}\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}ad-bc&0\\0&ad-bc\end{pmatrix}$$

In the corners, everything cancels: $db-bd=0$ and $-ca+ac=0$. What is left is the identity, multiplied by the number $ad-bc$. Divide by this number, and you have exactly $I$. If the number is 0, you can't divide.
:::

Swap $a$ and $d$. Turn the signs of $b$ and $c$. Divide by $ad-bc$.

For $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$ we have $ad-bc=6-5=1$. So $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.

::: ask
Q: For which $k$ has $\begin{pmatrix}k&6\\2&3\end{pmatrix}$ no inverse?
A: $k=$ || 4 := solve(3*k-12,k)[0]
H: $ad-bc$ must be 0.
S: $3k-12=0$, so $k=4$. Then the first row is 2 times the second.
:::

## Larger matrices

For a $3\times 3$ matrix, use the row operations from [[5.6]]. Write $A$ on the left and the identity $I$ on the right. Then change the rows until the left side is $I$. What stands on the right is the inverse. Take

$$\left(\begin{array}{ccc|ccc}1&0&1&1&0&0\\1&1&1&0&1&0\\0&1&1&0&0&1\end{array}\right)$$

- Row 2 minus row 1: $(0,1,0)$ on the left, $(-1,1,0)$ on the right.
- Row 3 minus the new row 2: $(0,0,1)$ and $(1,-1,1)$.
- Now clear the 1 at the end of row 1: row 1 minus the new row 3 gives $(1,0,0)$ and $(0,1,-1)$.

$$\left(\begin{array}{ccc|ccc}1&0&0&0&1&-1\\0&1&0&-1&1&0\\0&0&1&1&-1&1\end{array}\right)$$

So the inverse is

$$A^{-1}=\begin{pmatrix}0&1&-1\\-1&1&0\\1&-1&1\end{pmatrix}$$

Why does it work? Every row operation is a small matrix that multiplies from the left. All of them together turn $A$ into $I$. So together they are $A^{-1}$, and the right side, which started as $I$, has become $A^{-1}$.

If a row of zeros appears on the left, stop. Then $A$ has no inverse.

## Solve a system in one line

The system $2x+y=5$, $5x+3y=13$ is one matrix equation, $A\mathbf{x}=\mathbf{b}$. Multiply both sides by $A^{-1}$ from the left:

$$\mathbf{x}=A^{-1}\mathbf{b}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}\begin{pmatrix}5\\13\end{pmatrix}=\begin{pmatrix}2\\1\end{pmatrix}$$

So $x=2$ and $y=1$.

For two matrices, the order turns around, as with socks and shoes: $(AB)^{-1}=B^{-1}A^{-1}$.

## The best line, solved

The normal equations $X^TX\,\mathbf{b}=X^T\mathbf{y}$ now have a solution in one line:

$$\mathbf{b}=(X^TX)^{-1}X^T\mathbf{y}$$

This is one of the most famous formulas in statistics. It works if $X^TX$ has an inverse.

## Worked examples

::: example Find an inverse
Q: Find the inverse of $\begin{pmatrix}4&2\\3&2\end{pmatrix}$.
S: $ad-bc=8-6=2$
S: Swap and turn the signs: $\begin{pmatrix}2&-2\\-3&4\end{pmatrix}$.
S: Divide by 2.
A: $\begin{pmatrix}1&-1\\-1.5&2\end{pmatrix}$.
:::

::: example The best line for three points
Q: $X^TX=\begin{pmatrix}3&3\\3&5\end{pmatrix}$ and $X^T\mathbf{y}=(7,10)$. Find $\mathbf{b}$.
S: $ad-bc=15-9=6$, so the inverse is $\frac{1}{6}\begin{pmatrix}5&-3\\-3&3\end{pmatrix}$.
S: $\frac{1}{6}(35-30,\ -21+30)=\frac{1}{6}(5,9)$
A: $\mathbf{b}=\left(\frac{5}{6},\frac{3}{2}\right)$. It is the line that you found by hand in [[4.7]].
:::

::: example Find the matrix in the middle
Q: Let $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$ and $C=\begin{pmatrix}4&1\\11&2\end{pmatrix}$. For which matrix $X$ is $AX=C$?
S: For numbers you would divide. Here you multiply by the inverse, and from the left, because $A$ stands on the left: $X=A^{-1}C$.
S: From above: $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$.
S: Row 1: $3\times 4-11=1$ and $3\times 1-2=1$. Row 2: $-20+22=2$ and $-5+4=-1$.
S: Check: $\begin{pmatrix}2&1\\5&3\end{pmatrix}\begin{pmatrix}1&1\\2&-1\end{pmatrix}=\begin{pmatrix}4&1\\11&2\end{pmatrix}$.
A: $X=\begin{pmatrix}1&1\\2&-1\end{pmatrix}$.
:::

%% M([1,0,1],[1,1,1],[0,1,1]).inv() == M([0,1,-1],[-1,1,0],[1,-1,1])
%% M([2,1],[5,3]).inv() == M([3,-1],[-5,2])
%% M([4,2],[3,2]).inv() == M([1,-1],[-3/2,2])
%% M([3,3],[3,5]).inv()*V(7,10) == V(5/6,3/2)
%% M([2,1],[5,3])*V(2,1) == V(5,13)

## In machine learning

::: note
Computers rarely work out an inverse. They solve $A\mathbf{x}=\mathbf{b}$ directly, which is faster and more exact. They use the staircase from [[5.6]]. If you see `inv(A) @ b` in Python code, `solve(A, b)` is usually the better choice.
:::

## Practice

::: practice
Q: Find the inverse of $\begin{pmatrix}3&5\\1&2\end{pmatrix}$.
A: Row 1 || 2, -5 := list(M([3,5],[1,2]).inv())[0:2] !list
A: Row 2 || -1, 3 := list(M([3,5],[1,2]).inv())[2:4] !list
H: $ad-bc=1$
S: Swap 3 and 2, turn the signs of 5 and 1, and divide by 1.

Q: Use it to solve $3x+5y=1$ and $x+2y=0$.
A: $x=$ || 2 := (M([3,5],[1,2]).inv()*V(1,0))[0]
A: $y=$ || -1 := (M([3,5],[1,2]).inv()*V(1,0))[1]
H: Multiply the inverse by $(1,0)$.
S: The result is the first column of the inverse: $(2,-1)$.

Q: Which matrix has no inverse?
A: [ ] $\begin{pmatrix}1&2\\3&4\end{pmatrix}$ :: $4-6=-2$, which is not 0.
A: [x] $\begin{pmatrix}6&3\\4&2\end{pmatrix}$ :: Yes. Here $ad-bc=12-12=0$.
A: [ ] $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ :: $0-1=-1$. This matrix is its own inverse.
S: Check $ad-bc$. Only the second one gives 0.

Q: What is the inverse of the diagonal matrix with 4 and $-1$ on the diagonal? Type the new diagonal.
A: 0.25, -1 := [1/4,-1] !list
H: Undo each stretch separately.
S: The inverse of 4 is $\frac{1}{4}$, and the inverse of $-1$ is $-1$.

Q: You first do $A$, then $B$. How do you undo it?
A: [ ] First undo $A$, then undo $B$ :: Think of socks and shoes.
A: [x] First undo $B$, then undo $A$ :: Yes. The last step is undone first.
A: [ ] The order does not matter :: With matrices, the order usually matters.
S: The last thing you did must be undone first.

Q: Let $A=\begin{pmatrix}1&0&0\\2&1&0\\0&0&1\end{pmatrix}$. What is row 2 of $A^{-1}$?
A: -2, 1, 0 := list(M([1,0,0],[2,1,0],[0,0,1]).inv().row(1)) !list
H: Write $I$ next to $A$. Which one row operation turns the left side into $I$?
S: Row 2 minus 2 times row 1. On the right: $(0,1,0)-2\,(1,0,0)=(-2,1,0)$.
:::

## Common mistakes

::: mistakes
The inverse has the entries $\frac{1}{a},\frac{1}{b}$ and so on. => Use the rule: swap, turn two signs, divide by $ad-bc$.
Every square matrix has an inverse. => Not if $ad-bc=0$.
:::

## On your own

::: own
Q: A matrix $A$ satisfies $A^2=3A-2I$. It has an inverse, and you can write it as $A^{-1}=pI+qA$. Find $p$ and $q$ as decimal numbers, without knowing $A$.
A: p || 1.5 := 3/2 !decimal
A: q || -0.5 := -1/2 !decimal
S: Bring the terms with $A$ to one side: $3A-A^2=2I$.
S: Take out $A$: $A(3I-A)=2I$.
S: Divide by 2: $A\cdot\frac{1}{2}(3I-A)=I$. So the second factor is the inverse.
S: $A^{-1}=1.5I-0.5A$.
:::

## Explain it yourself

::: tell
Q: Why can't you undo a matrix that squashes the whole plane onto a line? Explain it without a formula.
S: Many different points land on the same point of the line.
S: If you only see the result, you can't know which of them it was.
S: To undo means that every output leads back to exactly one input. That is not possible here.
:::
