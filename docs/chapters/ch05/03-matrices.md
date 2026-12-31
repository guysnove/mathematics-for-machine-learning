---
title: Matrices
idea: A matrix is a table of numbers, and each number has an address.
needs: ["5.2"]
terms:
  matrix: "A table of numbers with rows and columns."
  entry: "One number in a matrix. a₂₃ stands in row 2, column 3."
  identity matrix: "The square matrix with 1 on the diagonal and 0 everywhere else. It changes nothing."
  symmetric: "A square matrix that stays the same when you mirror it at its diagonal."
---
Look very closely at a black-and-white photo on a phone. It is a grid of tiny squares, and each square has a brightness. Write these numbers in a table, and you have the whole photo. A photo is a matrix.

## Rows, columns, addresses

A **matrix** is a table of numbers. This one has 2 rows and 3 columns, so its size is $2\times 3$:

$$A=\begin{pmatrix}3&-1&0\\4&2&6\end{pmatrix}$$

Each number is an **entry**. It has an address: $a_{23}$ is the entry in row 2, column 3. Here $a_{23}=6$. Rows always come first.

::: sim pixels
A picture made of numbers
Tap a cell, or choose its row and column. Then change its brightness. Can you draw your own picture?
:::

::: ask
Q: Let $B=\begin{pmatrix}7&-3&1\\0&4&2\end{pmatrix}$. Find $b_{12}$.
A: -3 := -3
H: Row 1, column 2.
S: Row 1 is $7,-3,1$. The second number is $-3$.
W: 0 :: This is $b_{21}$. Rows come first.
:::

## Data as a matrix

In this book, each row of a data table is one case, and each column is one kind of fact. (Some other books turn the table around. Check this first.) For 200 people with 5 facts each, the matrix has the size $200\times 5$. The name $x_{ij}$ means: fact $j$ of person $i$.

::: rule Data matrix
In this book, rows are cases and columns are features.
:::

::: why why one address can only fit one way
Why always rows first? It is only an agreement, but everybody must follow it. In a $200\times 5$ table, $x_{34}$ is fact 4 of person 3. If somebody reads the address the other way around, he takes fact 3 of person 4. Both numbers exist, so no error appears. You would simply calculate with a wrong number.

A symmetric matrix is the only case where it does not matter, because there $a_{ij}=a_{ji}$. This also tells you why a symmetric matrix must be square: if $a_{13}$ exists, then $a_{31}$ must exist too.
:::

## Matrices with special names

- **Square matrix:** as many rows as columns. The entries $a_{11},a_{22},\dots$ are its **diagonal**.
- **Identity matrix** $I$: 1 on the diagonal, 0 everywhere else. It plays the part of the number 1.
- **Diagonal matrix:** only the diagonal may have numbers other than 0.
- **Triangular matrix:** all entries on one side of the diagonal are 0.
- **Symmetric** matrix: mirrored at the diagonal, it stays the same. So $a_{12}=a_{21}$, and so on.

$$I=\begin{pmatrix}1&0\\0&1\end{pmatrix}\qquad S=\begin{pmatrix}2&-1\\-1&3\end{pmatrix}$$

$S$ is symmetric. A table of distances between cities is symmetric too: from Rome to Paris is as far as from Paris to Rome.

## Worked examples

::: example Fill in a rule
Q: Write the $2\times 3$ matrix with $a_{ij}=i\times j$.
S: Row 1: $1\times 1,\ 1\times 2,\ 1\times 3$. So 1, 2, 3.
S: Row 2: $2\times 1,\ 2\times 2,\ 2\times 3$. So 2, 4, 6.
A: $\begin{pmatrix}1&2&3\\2&4&6\end{pmatrix}$.
:::

::: example Make it symmetric
Q: For which $x$ and $y$ is $\begin{pmatrix}1&x&4\\7&5&y\\4&-1&6\end{pmatrix}$ symmetric?
S: $a_{12}$ must equal $a_{21}$: $x=7$.
S: $a_{23}$ must equal $a_{32}$: $y=-1$.
S: And $a_{13}=a_{31}=4$ already fits.
A: $x=7$ and $y=-1$.
:::

::: example How many different numbers?
Q: A table holds the distances between 6 cities. How many entries does it have? How many of them must you really measure?
S: The matrix is $6\times 6$, so it has 36 entries.
S: On the diagonal is the distance from a city to itself: 6 zeros. So $36-6=30$ entries are left.
S: The table is symmetric. Each distance appears twice, once on each side of the diagonal. So $30\div 2=15$.
A: 36 entries, but only 15 distances to measure. In general it is $\frac{n(n-1)}{2}$.
:::

%% M([1,2,3],[2,4,6])[1,2] == 6
%% M([1,7,4],[7,5,-1],[4,-1,6]) == M([1,7,4],[7,5,-1],[4,-1,6]).T
%% eye(2)*V(3,5) == V(3,5)

## In machine learning

::: note
A color photo has three such matrices: one each for red, green and blue. A model that reads images receives nothing else. No cat, no tree, only three tables of numbers.
:::

## Practice

::: practice
Q: A matrix has 4 rows and 2 columns. How many entries does it have?
A: 8 := 4*2
H: Rows times columns.
S: $4\times 2=8$

Q: Two matrices are equal: $\begin{pmatrix}x&2\\3&y+1\end{pmatrix}=\begin{pmatrix}5&2\\3&4\end{pmatrix}$.
A: $x=$ || 5 := 5
A: $y=$ || 3 := 4-1
H: Compare entries with the same address.
S: $x=5$. And $y+1=4$ gives $y=3$.

Q: In a $50\times 4$ data matrix, the columns are age, height, weight and income. What is $x_{73}$?
A: [x] The weight of person 7 :: Yes. Row 7, column 3.
A: [ ] The height of person 73 :: There are two numbers in the address: 7 and 3.
A: [ ] The seventh fact of person 3 :: Rows come first, and there are only 4 facts.
S: Row 7 is person 7. Column 3 is the weight.

Q: Which matrix is symmetric?
A: [ ] $\begin{pmatrix}1&2\\3&1\end{pmatrix}$ :: The entries 2 and 3 should be equal.
A: [x] $\begin{pmatrix}4&5\\5&-1\end{pmatrix}$ :: Yes. The two entries off the diagonal are equal.
A: [ ] $\begin{pmatrix}1&2&3\\2&1&3\end{pmatrix}$ :: Only a square matrix can be symmetric.
S: Mirror it at the diagonal. The 5 meets the 5.

Q: How many ones does the $5\times 5$ identity matrix have?
A: 5 := 5
H: They stand on the diagonal.
S: One in each row, so 5.
W: 25 :: All entries off the diagonal are 0.
:::

## Common mistakes

::: mistakes
Reading $a_{23}$ as row 3, column 2. => Rows come first: row 2, column 3.
Calling a matrix with 5 rows and 2 columns $2\times 5$. => It is $5\times 2$.
:::

## On your own

::: own
Q: A photo is a matrix with 3 rows and 4 columns. Its entries follow the rule $a_{ij}=10i-j$. Which number is in row 3, column 2? What is the sum of all entries in row 1?
A: row 3, column 2 || 28 := 10*3-2
A: sum of row 1 || 30 := 4*10-(1+2+3+4)
S: Row 3 means $i=3$, and column 2 means $j=2$: $30-2=28$.
S: Row 1: $9+8+7+6=30$.
:::

## Explain it yourself

::: tell
Q: Explain to a friend how a photo becomes a matrix. What do the rows, the columns and the entries mean? And what changes with a color photo?
S: The photo is a grid of tiny squares. Each square is one place in the table.
S: The row and the column say where the square is. The entry says how bright it is.
S: A color photo needs three such tables, for red, green and blue.
:::
