---
title: Linear Independence
idea: A vector is useful only if the others can't already make it.
needs: ["5.8", "5.2"]
terms:
  span: "All the places you can reach with linear combinations of some vectors."
  linearly independent: "No vector of the group can be made from the others."
  linearly dependent: "At least one vector can be made from the others. It adds nothing new."
---
A data table has the columns "height in centimeters" and "height in inches". Do you know more than with one column? No. The second one is only the first one, multiplied by a number. It takes space, and it brings nothing new. Worse, it can break your model.

## What can you reach?

Take two vectors. Stretch them as you like, and add them. All the places that you can reach are their **span**.

::: sim combo
Reach the circle
Choose the two numbers so that the green point hits the pink circle. The gray points show where you have been.
:::

With $(2,1)$ and $(-1,2)$ you can reach every point of the plane. Now take $(1,2)$ and $(2,4)$. The second one is 2 times the first one.

::: sim combo {"v":[1,2],"w":[2,4],"t":[5,-3]}
Stuck on a line
Try to reach the circle now. What shape do the gray points make?
:::

::: rule Independent or dependent
Vectors are **linearly dependent** if one of them is a linear combination of the others.

Vectors are **linearly independent** if the only way to get the zero vector is $0\mathbf{v}_1+0\mathbf{v}_2+\dots$
:::

## Quick tests

- **Two vectors:** is one a multiple of the other? Then they are dependent.
- **$n$ vectors in $\mathbb{R}^n$:** put them into the columns of a matrix. If the determinant is 0, they are dependent.
- **Too many vectors:** three vectors in the plane are always dependent. Two directions are enough to reach everything. In general, $\mathbb{R}^n$ has room for at most $n$ independent vectors.

::: ask
Q: For which $k$ are $(2,k)$ and $(6,9)$ dependent?
A: $k=$ || 3 := solve(18-6*k,k)[0]
H: $(6,9)$ must be a multiple of $(2,k)$.
S: From 2 to 6 is times 3. So $3k=9$ and $k=3$.
:::

## Trouble in a model

If two columns of $X$ are dependent, then $\det(X^TX)=0$. The formula $(X^TX)^{-1}$ does not exist. There is no single best answer: many different parameters give exactly the same predictions. If the columns are almost dependent, there is an answer, but it jumps wildly when the data change a little.

::: note Where this leads
Data people call this "multicollinearity". The usual cure is to remove one of the columns, or to use regularization, which you will meet in [[6.10]].
:::

::: example Find the relation
Q: Are $(1,0,1)$, $(0,1,1)$ and $(1,1,2)$ independent?
S: Try to make the third one: $(1,0,1)+(0,1,1)=(1,1,2)$.
S: That works, so the third one brings nothing new.
A: They are dependent.
:::

::: example With the determinant
Q: Are $(3,1)$ and $(2,5)$ independent?
S: $\det\begin{pmatrix}3&2\\1&5\end{pmatrix}=15-2=13$
A: This is not 0, so they are independent.
:::

%% M([1,0,1],[0,1,1],[1,1,2]).det() == 0
%% M([3,2],[1,5]).det() == 13
%% 2*V(2,1)+3*V(-1,2) == V(1,8)
%% (M([1,2],[2,4]).T*M([1,2],[2,4])).det() == 0

## Practice

::: practice
Q: Are $(4,6)$ and $(-6,-9)$ independent?
A: [ ] Yes :: Try to multiply the first one by $-1.5$.
A: [x] No :: Right. The second one is $-1.5$ times the first one.
A: [ ] You can't know :: For two vectors, check whether one is a multiple of the other.
S: $-1.5\times 4=-6$ and $-1.5\times 6=-9$. So they are dependent.

Q: Are $(1,2)$, $(3,4)$ and $(5,6)$ independent? Try it without a calculation.
A: [ ] Yes :: In the plane, at most two vectors can be independent.
A: [x] No :: Right. Three vectors in the plane are always dependent.
A: [ ] Only if you reorder them :: The order plays no role.
S: Two independent vectors already reach the whole plane. So the third one can be made from them.

Q: $(1,1,0)$ and $(0,1,1)$ make the vector $(1,2,1)$. With which numbers? $a(1,1,0)+b(0,1,1)=(1,2,1)$.
A: $a=$ || 1 := 1
A: $b=$ || 1 := 1
H: Look at the first component: only $a$ appears there.
S: First component: $a=1$. Third component: $b=1$. Second: $1+1=2$. It fits.

Q: What is the span of $(3,-1)$ alone?
A: [ ] The point $(3,-1)$ :: You may stretch the vector.
A: [x] A line through the origin :: Yes. All multiples of one vector lie on a line.
A: [ ] The whole plane :: For the plane you need two independent vectors.
S: The multiples $c(3,-1)$ make a line through $(0,0)$.

Q: A data table has 12 rows and 15 columns. Can all its columns be independent?
A: [ ] Yes, if the data are good :: Each column is a vector in $\mathbb{R}^{12}$. How many can be independent?
A: [x] No, at most 12 of them :: Yes. In $\mathbb{R}^{12}$ there is room for only 12 independent vectors.
A: [ ] Yes, always :: With more columns than rows, some column can be made from the others.
S: The columns live in $\mathbb{R}^{12}$. More than 12 vectors there are always dependent.
:::

## Common mistakes

::: mistakes
Different vectors are independent. => $(1,2)$ and $(2,4)$ are different, but dependent.
A group with the zero vector can be independent. => The zero vector adds nothing. Such a group is always dependent.
:::
