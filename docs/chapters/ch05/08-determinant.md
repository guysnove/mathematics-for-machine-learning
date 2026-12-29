---
title: The Determinant
idea: One number tells you how much a matrix stretches areas, and whether it can be undone.
needs: ["5.7"]
terms:
  determinant: "Its size is the factor by which a matrix multiplies areas. It is negative for a mirror image, and 0 if the matrix squashes the plane."
---
In the last lesson the number $ad-bc$ decided whether a matrix has an inverse. Where does this strange combination come from? It has a simple meaning: it is an area.

## The area of the moved square

Take the unit square with the corners $(0,0)$ and $(1,1)$. Its area is 1. A matrix moves it to a slanted shape with four sides, a parallelogram. The area of this shape is the **determinant**, up to its sign.

::: sim transform {"det":1}
Look at the green area
Change the columns and look at the area of the green shape. Make the area 0. Then make the determinant negative. What happened to the letter F?
:::

::: rule Determinant of a $2\times 2$ matrix
$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$$

Its size says how many times larger every area becomes. A negative sign says that the picture is mirrored. If it is 0, the plane is squashed, and the matrix has no inverse.
:::

::: ask
Q: Find $\det\begin{pmatrix}3&1\\2&4\end{pmatrix}$.
A: 10 := 3*4-1*2
H: $ad-bc$
S: $3\times 4-1\times 2=10$. Every area becomes 10 times larger.
W: 14 :: You added the two products. Subtract them.
:::

## Three by three

For a $3\times 3$ matrix, the determinant is the factor for volumes, again up to its sign. Go along the first row with the signs $+,-,+$. Each time, cross out the row and the column of the entry, and take the small determinant that is left:

$$\det\begin{pmatrix}1&2&0\\3&1&4\\0&2&1\end{pmatrix}=1\cdot(1-8)-2\cdot(3-0)+0=-13$$

So every volume becomes 13 times larger, and the minus sign says that space is mirrored.

If the matrix is triangular, it is much easier: multiply the numbers on the diagonal.

## Rules

- $\det(AB)=\det A\cdot\det B$. Two stretches, one after the other, multiply.
- $\det(A^T)=\det A$.
- $\det(A^{-1})=\frac{1}{\det A}$.
- If you multiply a whole $n\times n$ matrix by $c$, the determinant grows by $c^n$. In the plane, both directions are stretched, so it is $c^2$.

::: note Where this leads
In [[4.15]] the Jacobian determinant told you how a density gets thinner when you change variables. Now you can see why: its size is the factor for small areas. If areas become 6 times larger, the density becomes 6 times lower.
:::

::: example Area of a parallelogram
Q: Two sides of a parallelogram are the vectors $(4,1)$ and $(2,3)$. How large is its area?
S: Put the vectors into the columns: $\begin{pmatrix}4&2\\1&3\end{pmatrix}$.
S: $4\times 3-2\times 1=10$
A: 10.
:::

::: example Two matrices together
Q: $A$ and $B$ are $2\times 2$ matrices with $\det A=3$ and $\det B=-2$. Find $\det(AB)$ and $\det(3A)$.
S: $\det(AB)=3\times(-2)=-6$
S: $3A$ stretches 3 times more in both directions: $3^2\times 3=27$.
A: $-6$ and 27.
:::

%% M([1,2,0],[3,1,4],[0,2,1]).det() == -13
%% M([4,2],[1,3]).det() == 10
%% (3*M([3,0],[0,1])).det() == 27
%% M([3,1,9],[0,-2,5],[0,0,5]).det() == -30

## Practice

::: practice
Q: Find $\det\begin{pmatrix}1&-4\\2&-3\end{pmatrix}$.
A: 5 := 1*(-3)-(-4)*2
H: Watch the signs: $-3-(-8)$.
S: $1\times(-3)-(-4)\times 2=-3+8=5$
W: -11 :: Look at the second product. Minus a negative number is plus.

Q: Two sides of a parallelogram are $(5,2)$ and $(1,4)$. Find its area.
A: 18 := 5*4-1*2
H: Put the vectors into the columns.
S: $5\times 4-1\times 2=18$

Q: Find the determinant of $\begin{pmatrix}3&1&9\\0&-2&5\\0&0&5\end{pmatrix}$.
A: -30 := 3*(-2)*5
H: The matrix is triangular.
S: Multiply the diagonal: $3\times(-2)\times 5=-30$.

Q: Find $\det\begin{pmatrix}1&0&2\\2&1&0\\0&3&1\end{pmatrix}$.
A: 13 := M([1,0,2],[2,1,0],[0,3,1]).det()
H: Go along the first row: $1\cdot(\dots)-0+2\cdot(\dots)$.
S: $1\cdot(1-0)-0+2\cdot(6-0)=1+12=13$

Q: $\det A=4$. What is $\det(A^{-1})$?
A: 0.25 := 1/4
H: $A$ makes areas 4 times larger. What must the way back do?
S: $\frac{1}{4}$

Q: What does $\det A=0$ mean?
A: [ ] $A$ changes nothing. :: Then areas would stay the same, and the determinant would be 1.
A: [x] $A$ squashes the plane, and it has no inverse. :: Yes. The area becomes 0, and the way back is lost.
A: [ ] All entries of $A$ are 0. :: The matrix with the rows $(1,2)$ and $(2,4)$ has the determinant 0 too.
S: The unit square becomes flat. Different points land on the same place.
:::

## Common mistakes

::: mistakes
For a $2\times 2$ matrix, $\det(3A)=3\det A$. => Both directions are stretched: $\det(3A)=9\det A$.
$\det(A+B)$ is $\det A+\det B$. => There is no such rule. It works only for products.
:::
