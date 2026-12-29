---
title: The Transpose
idea: Turn rows into columns, and a new kind of product becomes possible.
needs: ["5.4"]
terms:
  transpose: "The matrix with rows and columns swapped, written Aᵀ."
  normal equations: "XᵀXb = Xᵀy. Their solution is the least squares fit."
---
You have a table with a row for each month and a column for each shop. Your boss wants a row for each shop and a column for each month. The numbers stay. Only the table is turned. This small operation is written with a raised T, and it appears in almost every formula from here on.

## Rows become columns

$$A=\begin{pmatrix}1&2&3\\4&5&6\end{pmatrix}\qquad A^T=\begin{pmatrix}1&4\\2&5\\3&6\end{pmatrix}$$

$A^T$ is the **transpose** of $A$. A $2\times 3$ matrix becomes $3\times 2$. The entry in row 1, column 3 moves to row 3, column 1.

::: sim pixels {"flip":1}
Flip the letter
This matrix shows the letter L. Mark an entry and press the button. Where does the entry go? What happens to its address?
:::

A symmetric matrix is its own transpose: $A^T=A$.

::: rule Rules for the transpose
$(A^T)^T=A$

$(A+B)^T=A^T+B^T$

$(AB)^T=B^TA^T$. The order turns around.
:::

::: why why the order turns around
Why does the order turn around? If $A$ is $2\times 3$ and $B$ is $3\times 4$, then $A^TB^T$ would be $(3\times 2)(4\times 3)$, and that does not fit. $B^TA^T$ does. And it has the right numbers: row $i$ of $B^T$ is column $i$ of $B$, and column $j$ of $A^T$ is row $j$ of $A$. So both sides multiply row $j$ of $A$ with column $i$ of $B$.
:::

## A row times a column

Take two column vectors $\mathbf{x}$ and $\mathbf{y}$. Then $\mathbf{x}^T$ is a row, and

$$\mathbf{x}^T\mathbf{y}=x_1y_1+x_2y_2+\dots+x_ny_n$$

is a single number. For $\mathbf{x}=(2,-1,3)$ and $\mathbf{y}=(1,4,2)$ it is $2-4+6=4$. And $\mathbf{x}^T\mathbf{x}$ is the squared length of $\mathbf{x}$.

::: ask
Q: Let $\mathbf{x}=(2,-3,6)$. Find $\mathbf{x}^T\mathbf{x}$.
A: 49 := 4+9+36
H: Multiply each component by itself and add.
S: $4+9+36=49$. The length is $\sqrt{49}=7$.
W: 7 :: This is the length. Here you need its square.
:::

## The formula for the best line

In [[4.7]] you searched for the line $a+bx$ that fits three points, $(0,1)$, $(1,2)$, $(2,4)$. You had to solve $3a+3b=7$ and $3a+5b=10$. Look what the transpose does:

$$X=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}\qquad X^TX=\begin{pmatrix}3&3\\3&5\end{pmatrix}\qquad X^T\mathbf{y}=\begin{pmatrix}7\\10\end{pmatrix}$$

These are exactly the numbers of the two equations. So for any data, the best parameters $\mathbf{b}$ solve

$$X^TX\,\mathbf{b}=X^T\mathbf{y}$$

These are the **normal equations**. Three points or a million points: the formula is the same.

## Worked examples

::: example Product with its own transpose
Q: Let $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$. Find $A^TA$.
S: $A^T=\begin{pmatrix}1&0\\2&1\end{pmatrix}$
S: Row 1 of $A^T$: $1\times 1+0=1$ and $1\times 2+0=2$. Row 2: $2\times 1+0=2$ and $2\times 2+1=5$.
A: $\begin{pmatrix}1&2\\2&5\end{pmatrix}$. It is symmetric.
:::

::: example Sizes
Q: $A$ has the size $3\times 5$. What are the sizes of $A^TA$ and $AA^T$?
S: $A^T$ is $5\times 3$.
S: $A^TA$: $(5\times 3)(3\times 5)$. $AA^T$: $(3\times 5)(5\times 3)$.
A: $5\times 5$ and $3\times 3$.
:::

::: example Always symmetric, never negative
Q: Let $A$ be any matrix. Show that $A^TA$ is always symmetric. Then show that $\mathbf{x}^TA^TA\,\mathbf{x}$ is never negative.
S: Symmetric means: the transpose is the same matrix. Use the rule: $(A^TA)^T=A^T(A^T)^T$.
S: $(A^T)^T=A$, so this is $A^TA$ again.
S: For the second part, put the brackets differently: $\mathbf{x}^TA^TA\,\mathbf{x}=(A\mathbf{x})^T(A\mathbf{x})$.
S: This is the squared length of the vector $A\mathbf{x}$, and a sum of squares is never negative.
A: Both are true for every matrix $A$. You will need this in [[5.16]].
:::

%% M([1,0],[1,1],[1,2]).T*M([1,0],[1,1],[1,2]) == M([3,3],[3,5])
%% M([1,0],[1,1],[1,2]).T*V(1,2,4) == V(7,10)
%% M([1,2],[0,1]).T*M([1,2],[0,1]) == M([1,2],[2,5])

## In machine learning

::: note
$X^TX$ compares every column of your data with every other column. It is always square and symmetric. You will meet it again in [[5.13]], [[5.16]] and [[5.17]]. Together with $X^T\mathbf{y}$, it holds all that you need to find the best line.
:::

## Practice

::: practice
Q: Let $A=\begin{pmatrix}3&8\\-1&2\end{pmatrix}$. Write $A^T$.
A: Row 1 || 3, -1 := list(M([3,8],[-1,2]).T)[0:2] !list
A: Row 2 || 8, 2 := list(M([3,8],[-1,2]).T)[2:4] !list
H: The first column becomes the first row.
S: Column 1 is $3,-1$. Column 2 is $8,2$.

Q: $A$ has the size $2\times 7$. How many rows does $A^T$ have?
A: 7 := 7
H: Rows and columns swap.
S: $A^T$ is $7\times 2$.

Q: Which one is equal to $(ABC)^T$?
A: [ ] $A^TB^TC^T$ :: The order must turn around.
A: [x] $C^TB^TA^T$ :: Yes. Use the rule two times.
A: [ ] $CBA$ :: Each matrix must be transposed as well.
S: $(ABC)^T=C^T(AB)^T=C^TB^TA^T$

Q: Let $\mathbf{x}=(1,1,1,1)$ and $\mathbf{y}=(5,9,4,6)$. Find $\mathbf{x}^T\mathbf{y}$.
A: 24 := 5+9+4+6
H: Every product has the factor 1.
S: $5+9+4+6=24$. A row of ones adds up the values.

Q: The $x$ values are 1, 2, 3, so $X=\begin{pmatrix}1&1\\1&2\\1&3\end{pmatrix}$. Write $X^TX$.
A: Row 1 || 3, 6 := list(M([1,1],[1,2],[1,3]).T*M([1,1],[1,2],[1,3]))[0:2] !list
A: Row 2 || 6, 14 := list(M([1,1],[1,2],[1,3]).T*M([1,1],[1,2],[1,3]))[2:4] !list
H: The entries are: how many, the sum of $x$, the sum of $x$ again, and the sum of the squares.
S: $1+1+1=3$, $1+2+3=6$ and $1+4+9=14$.
:::

## Common mistakes

::: mistakes
$(AB)^T$ is $A^TB^T$. => It is $B^TA^T$.
$\mathbf{x}^T\mathbf{x}$ is a matrix. => A row times a column is one number. $\mathbf{x}\mathbf{x}^T$ is a matrix.
:::

## On your own

::: own
Q: The points are $(1,3)$, $(2,5)$ and $(3,4)$. Write the matrix $X$ with a column of ones and a column of the $x$ values. Which two equations for $a$ and $b$ do you get from $X^TX\,\mathbf{b}=X^T\mathbf{y}$? What are $a$ and $b$?
A: a || 3 := 4-0.5*2
A: b || 0.5 := (3+10+12-3*2*4)/(14-3*4)
S: $X^TX=\begin{pmatrix}3&6\\6&14\end{pmatrix}$, because $1+2+3=6$ and $1+4+9=14$.
S: $X^T\mathbf{y}=(12,25)$, because $3+5+4=12$ and $1\times 3+2\times 5+3\times 4=25$.
S: The equations are $3a+6b=12$ and $6a+14b=25$.
S: Take 2 times the first one away from the second one: $2b=1$, so $b=0.5$. Then $3a=9$ and $a=3$.
:::

## Explain it yourself

::: tell
Q: Explain why $\mathbf{x}^T\mathbf{y}$ is a single number, but $\mathbf{x}\mathbf{y}^T$ is a whole table, if both vectors have 3 components.
S: $\mathbf{x}^T$ is a row, $1\times 3$, and $\mathbf{y}$ is a column, $3\times 1$. The result is $1\times 1$, one number.
S: $\mathbf{x}$ is a column, $3\times 1$, and $\mathbf{y}^T$ is a row, $1\times 3$. The result is $3\times 3$, a table with nine numbers.
S: In the first case the inner sizes are 3 and you add. In the second case they are 1, and every number meets every other number.
:::
