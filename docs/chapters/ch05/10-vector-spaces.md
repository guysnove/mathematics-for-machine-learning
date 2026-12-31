---
title: Vector Spaces and Rank
idea: The rank counts how many really different directions a matrix has.
needs: ["5.9", "5.6"]
terms:
  vector space: "A collection of vectors that you can't leave by adding two of them or by multiplying one by a number."
  subspace: "A flat space through the origin: only the origin itself, a line, a plane, or a larger one."
  basis: "Independent vectors that reach the whole space. The smallest complete set of directions."
  dimension: "How many vectors a basis has."
  rank: "The largest number of independent columns that you can find in a matrix."
  column space: "All outputs Ax that a matrix can produce."
  null space: "All inputs that a matrix sends to zero."
---
A budget table has three columns: food, rent, and total. The total is food plus rent. So the table has three columns, but at most two pieces of information. If food and rent go up and down on their own, it is exactly two. (If the rent were always twice the food, it would be only one.) The number 2 is more honest than the number 3. It is called the rank.

## What is a vector space?

In this book, a **vector space** is a collection of vectors as you know them, with at least one vector in it. Two things are always allowed: you may add any two of them, and you may multiply any one by a number. The result never leaves the collection. The plane $\mathbb{R}^2$ is a vector space, and so is every $\mathbb{R}^n$. The vectors with only positive components are not one: multiply $(1,2)$ by $-1$, and you are outside.

## Flat spaces through the origin

Often a smaller vector space lies inside a larger one. A **subspace** is a part of space, with at least one vector in it, that you can't leave by adding and stretching. In $\mathbb{R}^3$, these are: the origin alone, a line through the origin, a plane through the origin, and the whole space.

Why through the origin? If you may stretch, you may multiply by 0, and then you are at the origin. So $y=3x$ is a subspace, but $y=3x-2$ is not.

## Basis and dimension

A **basis** is a set of independent vectors that reach the whole space. It has everything you need and nothing extra. For the plane, $(1,0)$ and $(0,1)$ are a basis. $(1,1)$ and $(1,-1)$ are another one.

Every basis of the same space has the same number of vectors. This number is the **dimension**. A line has the dimension 1, a plane has 2.

With another basis, the same point gets other coordinates. In the basis $(1,1),(1,-1)$, the point $(7,2)$ is $4.5(1,1)+2.5(1,-1)$.

::: ask
Q: Write $(5,3)$ in the basis $(1,0),(1,1)$: $(5,3)=a(1,0)+b(1,1)$.
A: $a=$ || 2 := 5-3
A: $b=$ || 3 := 3
H: Only $(1,1)$ has a second component.
S: Second component: $b=3$. First: $a+b=5$, so $a=2$.
:::

## What a matrix can reach, and what it forgets

::: sim squash
From a plane to a line
Move the slider to 2. The outputs fall onto one line. What do the pink inputs have in common?
:::

- The **column space** of $A$ is the set of all outputs $A\mathbf{x}$. It is the span of the columns.
- The **null space** is the set of all inputs that become zero. These are the directions that $A$ forgets.
- The **rank** is the dimension of the column space: the number of independent columns.

::: rule Nothing gets lost in the count
Rank + dimension of the null space = number of columns.
:::

::: why why the count is always right
Bring the matrix into a staircase. Every column either has a pivot or it has none.

The columns with a pivot are independent, and their number is the rank. A column without a pivot belongs to an unknown that you may choose freely. Each free unknown gives one direction in the null space: set it to 1, set the other free ones to 0, and climb up.

So every column is counted exactly once, on one side or on the other. In the matrix with the two columns $(1,2)$ and $(2,4)$, the first column has the pivot, and the second one is free.
:::

For $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$, the rank is 1. The outputs lie on the line through $(1,2)$. The null space is the line through $(2,-1)$, because $1\times 2+2\times(-1)=0$. And $1+1=2$ columns.

The equation $A\mathbf{x}=\mathbf{b}$ has a solution exactly when $\mathbf{b}$ lies in the column space.

## How to find the rank

For a small matrix you can see the rank. For a larger one, use the staircase from [[5.6]].

::: rule Count the pivots
Use row operations until you have a staircase. The number of pivots is the rank.
:::

Take $A=\begin{pmatrix}1&2&3\\2&4&6\\1&3&5\end{pmatrix}$.

- Row 2 minus 2 times row 1: $(0,0,0)$. Row 3 minus row 1: $(0,1,2)$.
- Swap rows 2 and 3. The staircase is $(1,2,3)$, $(0,1,2)$, $(0,0,0)$.

There are two pivots, so the rank is 2. Then the null space has the dimension $3-2=1$. The staircase finds it too. The last unknown $z$ has no pivot, so choose $z=1$. Row 2 says $y+2z=0$, so $y=-2$. Row 1 says $x+2y+3z=0$, so $x=1$. The null space is the line through $(1,-2,1)$.

## Worked examples

::: example Food, rent, total
Q: The table is $\begin{pmatrix}4&9&13\\5&9&14\\3&8&11\end{pmatrix}$, with the columns food, rent, total. Find the rank and a vector in the null space.
S: The third column is the sum of the first two. The first two are independent.
S: So the rank is 2, and the null space has the dimension $3-2=1$.
S: Food + rent − total = 0 in every row.
A: Rank 2, and $(1,1,-1)$ is in the null space.
:::

::: example Reachable or not?
Q: Let $A=\begin{pmatrix}2&4\\1&2\end{pmatrix}$. Are $(6,3)$ and $(1,1)$ in the column space?
S: Both columns are multiples of $(2,1)$. So all outputs are multiples of $(2,1)$.
S: $(6,3)=3(2,1)$. But $(1,1)$ is not a multiple of $(2,1)$.
A: $(6,3)$ yes, $(1,1)$ no.
:::

::: example Two spaces of one matrix
Q: Let $A=\begin{pmatrix}1&2&0&3\\0&0&1&2\\1&2&1&5\end{pmatrix}$. Find the rank and a basis of the null space.
S: Row 3 minus row 1: $(0,0,1,2)$. Row 3 minus row 2: $(0,0,0,0)$.
S: The staircase has pivots in column 1 and in column 3. So the rank is 2.
S: The unknowns $x_2$ and $x_4$ are free. The rows say $x_3=-2x_4$ and $x_1=-2x_2-3x_4$.
S: For $x_2=1,\ x_4=0$: $(-2,1,0,0)$. For $x_2=0,\ x_4=1$: $(-3,0,-2,1)$.
S: Check the second one in row 3: $-3+0-2+5=0$.
A: Rank 2, and the null space has the basis $(-2,1,0,0)$, $(-3,0,-2,1)$. And $2+2=4$ columns.
:::

%% M([1,2,3],[2,4,6],[1,3,5]).rank() == 2
%% M([1,2,3],[2,4,6],[1,3,5])*V(1,-2,1) == V(0,0,0)
%% M([4,9,13],[5,9,14],[3,8,11]).rank() == 2
%% M([4,9,13],[5,9,14],[3,8,11])*V(1,1,-1) == V(0,0,0)
%% 9/2*V(1,1)+5/2*V(1,-1) == V(7,2)
%% M([1,2],[2,4])*V(2,-1) == V(0,0)

## In machine learning

::: note
Large models can be adapted to a new task by adding a matrix of very low rank to the big ones. Low rank means few numbers to train. This trick is called LoRA, for "low-rank adaptation".
:::

## Practice

::: practice
Q: Find the rank of $\begin{pmatrix}1&3\\2&6\end{pmatrix}$.
A: 1 := M([1,3],[2,6]).rank()
H: Compare the two columns.
S: The second column is 3 times the first. Only one direction is left.

Q: Which one is a subspace of the plane?
A: [x] The line $y=3x$ :: Yes. It goes through the origin.
A: [ ] The line $y=3x-2$ :: It does not contain $(0,0)$.
A: [ ] The circle around the origin with radius 1 :: Stretch a vector by 2 and you leave the circle.
S: You must be able to add and stretch without leaving it. This works for a line through the origin.

Q: A matrix has 3 rows, 5 columns and the rank 3. What is the dimension of its null space?
A: 2 := 5-3
H: Rank + dimension of the null space = number of columns.
S: $5-3=2$
W: 0 :: You used the rows. The columns count here.

Q: What is the dimension of the span of $(1,0,2)$, $(0,1,1)$ and $(1,1,3)$?
A: 2 := M([1,0,1],[0,1,1],[2,1,3]).rank()
H: Can you make the third one from the others?
S: $(1,0,2)+(0,1,1)=(1,1,3)$. So only two are independent.

Q: Which vector is in the null space of $\begin{pmatrix}2&4\\1&2\end{pmatrix}$?
A: [ ] $(2,1)$ :: $2\times 2+4\times 1=8$, not 0.
A: [x] $(-2,1)$ :: Yes. $-4+4=0$ and $-2+2=0$.
A: [ ] $(1,1)$ :: $2+4=6$, not 0.
S: Multiply the matrix by each vector. Only $(-2,1)$ becomes zero.

Q: A centered vector has the five components $2,-1,0,3$ and one more. What is the last one?
A: -4 := -(2-1+0+3)
H: The components of a centered vector add up to 0.
S: $2-1+0+3=4$, so the last one is $-4$. Only four of the five are free. Statisticians say: four degrees of freedom.

Q: Find the rank of $\begin{pmatrix}1&1&2\\2&2&4\\3&4&7\end{pmatrix}$ with a staircase.
A: 2 := M([1,1,2],[2,2,4],[3,4,7]).rank()
H: Use row 1 to clear the first column. Then count the pivots.
S: Row 2 minus 2 times row 1: $(0,0,0)$. Row 3 minus 3 times row 1: $(0,1,1)$.
S: Two rows with a pivot are left, so the rank is 2.

Q: Which one is a vector space?
A: [ ] All vectors of the length 1 :: Add $(1,0)$ and $(0,1)$. The sum has the length $\sqrt{2}$, so it is outside.
A: [x] All vectors $(x,y,z)$ :: Yes. This is $\mathbb{R}^3$. Adding and stretching never lead out of it.
A: [ ] All vectors with positive components :: Multiply one by $-1$, and you are outside.
S: Test both rules: adding two vectors, and multiplying one by any number, also by a negative one or by 0.
:::

## Common mistakes

::: mistakes
The rank is the number of columns. => It is the number of **independent** columns.
Every line is a subspace. => Only the lines through the origin.
:::

## On your own

::: own
Q: Look at all vectors $(x,y,z)$ with $x+2y-z=0$. Is this a subspace of $\mathbb{R}^3$? What is its dimension?
A: dimension || 2 := 3-1
S: Add two such vectors, or multiply one by a number: the equation is still true. So you never leave the collection. It is a subspace, a plane through the origin.
S: It is the null space of the matrix $\begin{pmatrix}1&2&-1\end{pmatrix}$, which has the rank 1.
S: Rank + dimension = number of columns, so the dimension is $3-1=2$.
S: A basis is, for example, $(1,0,1)$ and $(0,1,2)$.
:::

## Explain it yourself

::: tell
Q: Explain the null space of a matrix to a friend, without a formula. Why is it a problem for a model if the null space of $X$ is more than the zero vector?
S: The null space holds the inputs that the matrix turns into zero. The matrix can't see them.
S: If you add such a vector to the parameters, the predictions don't change at all.
S: So many different parameters fit the data equally well, and the data can't decide which ones are right.
:::
