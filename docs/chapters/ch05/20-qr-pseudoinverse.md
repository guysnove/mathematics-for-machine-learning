---
title: QR and the Pseudo-Inverse
idea: Two safe ways to a best answer. One turns the problem into a staircase, the other one works even when no inverse exists.
needs: ["5.18", "5.13", "5.6"]
terms:
  QR decomposition: "A = QR: Q has orthonormal columns, and R is a triangular matrix."
  pseudo-inverse: "A⁺, a replacement for the inverse that exists for every matrix. It gives the shortest of the best answers."
---

In [[5.7]] you met the famous formula $\mathbf{b}=(X^TX)^{-1}X^T\mathbf{y}$. It is right, and still good programs avoid it. If two columns are almost the same, it loses many correct digits. And if two columns are dependent, there is no inverse at all. This lesson shows two better ways.

## Straighten the columns

Remember Gram-Schmidt from [[5.12]]: from a slanted set of vectors, you make one with right angles. If you also write down **what you took away**, you can go back. This is the **QR decomposition**:

$$A=QR$$

$Q$ has the straightened columns, all of length 1 and at right angles. $R$ is the notebook: a triangular matrix that says how to mix them to get $A$ back. This recipe needs independent columns. (So the matrix is square, or it has more rows than columns.) If they are dependent, nothing is left in some step, and you can't divide by the length 0. A QR decomposition still exists, but you must choose the missing direction yourself, and $R$ gets a 0 on its diagonal.

Take $A=\begin{pmatrix}3&1\\4&3\end{pmatrix}$ with the columns $\mathbf{a}_1=(3,4)$ and $\mathbf{a}_2=(1,3)$.

1. The length of $\mathbf{a}_1$ is 5. Write down 5. So $\mathbf{q}_1=(0.6,0.8)$.
2. The part of $\mathbf{a}_2$ along $\mathbf{q}_1$ is $1\times 0.6+3\times 0.8=3$. Write down 3, and take it away: $(1,3)-3\,(0.6,0.8)=(-0.8,0.6)$.
3. The length of what is left is 1. Write down 1. So $\mathbf{q}_2=(-0.8,0.6)$.

$$\begin{pmatrix}3&1\\4&3\end{pmatrix}=\begin{pmatrix}0.6&-0.8\\0.8&0.6\end{pmatrix}\begin{pmatrix}5&3\\0&1\end{pmatrix}$$

::: sim qrsteps
Straighten two arrows
Press "Next step" and see how R fills up. Then drag the blue arrow close to the yellow line. Which number in R becomes tiny?
:::

## The best line without an inverse

Put $X=QR$ into the normal equations $X^TX\,\mathbf{b}=X^T\mathbf{y}$. Because $Q^TQ=I$, almost everything cancels:

::: rule Least squares with QR
$$R\,\mathbf{b}=Q^T\mathbf{y}$$

$R$ is a staircase, so you only climb from the bottom up, as in [[5.6]]. There is no inverse to work out.
:::

::: why why the formula gets so short
Put $X=QR$ into both sides of $X^TX\,\mathbf{b}=X^T\mathbf{y}$. The transpose turns the order around, so $X^T=R^TQ^T$:

$$R^TQ^TQR\,\mathbf{b}=R^TQ^T\mathbf{y}$$

In the middle, $Q^TQ=I$ cancels, and $R^TR\,\mathbf{b}=R^TQ^T\mathbf{y}$ is left. The columns of $X$ are independent, so $R$ has no 0 on its diagonal. Then $R^T$ has an inverse, and you may remove it from both sides. What stays is $R\,\mathbf{b}=Q^T\mathbf{y}$.
:::

Why is it safer? The condition number from [[5.18]] says how much small errors can grow. If it is 1,000 for $X$, it is $1000^2=1{,}000{,}000$ for $X^TX$. The QR way never builds $X^TX$.

::: ask
Q: You have $R=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ and $Q^T\mathbf{y}=(5,9)$. Find $\mathbf{b}$.
A: 1, 3 := list(M([2,1],[0,3]).inv()*V(5,9)) !list
H: Start with the last row: $3b_2=9$.
S: $b_2=3$. Then $2b_1+3=5$, so $b_1=1$.
:::

## When there is no inverse

The equation $x+y=4$ has endlessly many solutions: $(4,0)$, $(3,1)$, $(0,4)$ and so on. The matrix is $A=\begin{pmatrix}1&1\end{pmatrix}$. It is not even square. Which solution should a program give you?

::: sim shortest
The shortest solution
Every point on the yellow line solves the equation. Move the point. Which solution has the shortest arrow? At which angle does the arrow meet the line?
:::

A fair choice is the **shortest** one: here $(2,2)$. The **pseudo-inverse** $A^+$ always gives you this one. You get it from the SVD $A=U\Sigma V^T$:

::: rule Pseudo-inverse
$$A^+=V\,\Sigma^+\,U^T$$

$\Sigma^+$ turns each singular value $\sigma$ that is not 0 into $\frac{1}{\sigma}$. A 0 stays 0. Then rows and columns are swapped.
:::

Dividing by 0 is not possible, so a direction that $A$ has squashed is simply left at 0. The vector $\mathbf{x}=A^+\mathbf{b}$ has two good properties:

- No other vector brings $A\mathbf{x}$ closer to $\mathbf{b}$.
- If several vectors are equally good, it is the shortest of them.

If $A$ has an inverse, then $A^+=A^{-1}$. If the columns of $A$ are independent, then $A^+=(A^TA)^{-1}A^T$. So the pseudo-inverse does not replace the old formulas. It contains them.

## Worked examples

::: example A best line with QR
Q: The columns of $X$ are $(1,2,2)$ and $(3,3,0)$, and $\mathbf{y}=(9,0,0)$. Find the best $\mathbf{b}$.
S: The length of the first column is 3, so $\mathbf{q}_1=\frac{1}{3}(1,2,2)$.
S: The second column along $\mathbf{q}_1$: $\frac{3+6+0}{3}=3$. What is left: $(3,3,0)-(1,2,2)=(2,1,-2)$, with the length 3. So $\mathbf{q}_2=\frac{1}{3}(2,1,-2)$.
S: $R=\begin{pmatrix}3&3\\0&3\end{pmatrix}$ and $Q^T\mathbf{y}=(3,6)$.
S: Last row: $3b_2=6$, so $b_2=2$. First row: $3b_1+6=3$, so $b_1=-1$.
A: $\mathbf{b}=(-1,2)$.
:::

::: example The pseudo-inverse of a matrix that squashes
Q: Find $A^+$ for $A=\begin{pmatrix}2&0\\0&0\end{pmatrix}$. Which $\mathbf{x}$ does it give for $\mathbf{b}=(6,1)$?
S: The singular values are 2 and 0. They become $\frac{1}{2}$ and 0.
S: $A^+=\begin{pmatrix}0.5&0\\0&0\end{pmatrix}$ and $A^+\mathbf{b}=(3,0)$.
S: Check: $A(3,0)=(6,0)$. The 1 can't be reached, because the second row of $A$ is zero.
A: $\mathbf{x}=(3,0)$. It is the shortest vector that comes as close to $\mathbf{b}$ as possible.
:::

::: example A pseudo-inverse with the formula
Q: Find $A^+$ for $A=\begin{pmatrix}1\\2\\2\end{pmatrix}$. Which number $x$ does it give for $\mathbf{b}=(3,3,0)$? What does it mean?
S: The only column is not zero, so it is independent: $A^+=(A^TA)^{-1}A^T$.
S: $A^TA=1+4+4=9$, so $A^+=\frac{1}{9}\begin{pmatrix}1&2&2\end{pmatrix}$.
S: $x=\frac{1}{9}(3+6+0)=1$.
S: $A\cdot 1=(1,2,2)$ is the point of the line that is closest to $(3,3,0)$. It is the projection from [[5.13]].
S: Check: what is left is $(2,1,-2)$, and $2+2-4=0$.
A: $A^+=\frac{1}{9}\begin{pmatrix}1&2&2\end{pmatrix}$ and $x=1$.
:::

%% M([3/5,-4/5],[4/5,3/5])*M([5,3],[0,1]) == M([3,1],[4,3])
%% M([1,3],[2,3],[2,0]).pinv()*V(9,0,0) == V(-1,2)
%% M([1/3,2/3],[2/3,1/3],[2/3,-2/3])*M([3,3],[0,3]) == M([1,3],[2,3],[2,0])
%% M([2,0],[0,0]).pinv() == M([1/2,0],[0,0])
%% M([1,1]).pinv()*4 == V(2,2)
%% M([3,4]).pinv()*25 == V(3,4)

## In machine learning

::: note
In Python, `lstsq(A, b)` from NumPy gives you the best answer, and it works with the SVD. Many large neural networks have more weights than data points. Then there are often endlessly many settings that fit the data equally well. Which one you get matters a lot. "Prefer the small one" is the same idea as regularization in [[6.12]].
:::

## Practice

::: practice
Q: The first column of $A$ is $(4,3)$. What is $\mathbf{q}_1$?
A: 0.8, 0.6 := [4/5,3/5] !list
H: Divide by the length.
S: The length is $\sqrt{16+9}=5$, so $\mathbf{q}_1=(0.8,0.6)$.

Q: The second column of the same matrix is $(5,0)$. Find two entries of $R$.
A: Part along $\mathbf{q}_1$ || 4 := 5*0.8+0*0.6
A: Length of what is left || 3 := sqrt((5-4*0.8)^2+(0-4*0.6)^2)
H: First the dot product $(5,0)\cdot(0.8,0.6)$. Take 4 times $\mathbf{q}_1$ away.
S: $5\times 0.8=4$
S: $(5,0)-4\,(0.8,0.6)=(1.8,-2.4)$, with the length $\sqrt{3.24+5.76}=3$.

Q: Which numbers $x$ and $y$ solve $3x+4y=25$ and make the shortest vector $(x,y)$?
A: 3, 4 := [25*3/25,25*4/25] !list
H: The shortest arrow stands at a right angle to the line. So it is a multiple of $(3,4)$.
S: Try $k\,(3,4)$: $9k+16k=25$ gives $k=1$.
S: So $(3,4)$, with the length 5.

Q: $\Sigma$ has 4 and 0 on its diagonal. What does $\Sigma^+$ have there?
A: 0.25, 0 := [1/4,0] !list
H: What happens to a 0?
S: 4 becomes $\frac{1}{4}$, and 0 stays 0.

Q: Why do good programs avoid $(X^TX)^{-1}$?
A: [ ] The formula is wrong. :: It is correct on paper. The problem is rounding.
A: [x] $X^TX$ can make rounding errors grow much more. :: Yes. The condition number is squared.
A: [ ] $X^TX$ is never square. :: It is always square.
S: A condition number of 1,000 becomes 1,000,000. So many more digits get lost.

Q: $A$ is square and has an inverse. What is $A^+$?
A: [x] $A^{-1}$ :: Yes. There is exactly one solution, so there is nothing to choose.
A: [ ] $A^T$ :: Only if $A$ is an orthogonal matrix.
A: [ ] The zero matrix :: That happens only if $A$ itself is zero.
S: No singular value is 0, so $V\Sigma^{-1}U^T$ is exactly the inverse.
:::

## Common mistakes

::: mistakes
$\Sigma^+$ has $\frac{1}{0}$ for a singular value 0. => A 0 stays 0. This is the whole trick.
If $A^+$ exists, the equation $A\mathbf{x}=\mathbf{b}$ has a solution. => $A^+$ always exists. It gives the best answer, which may still miss $\mathbf{b}$.
:::

## On your own

::: own
Q: A model has two weights and only one data point: $3w_1+4w_2=10$. Many settings fit exactly. Which one does the pseudo-inverse choose? How long is this vector?
A: w1 || 1.2 := 3*10/25
A: w2 || 1.6 := 4*10/25
A: length || 2 := 10/5
S: The shortest solution stands at a right angle to the line of all solutions. So it is a multiple of $(3,4)$: $(3t,4t)$.
S: Put it in: $9t+16t=10$, so $t=0.4$.
S: $(1.2,1.6)$, and its length is $\sqrt{1.44+2.56}=2$.
:::

## Explain it yourself

::: tell
Q: An equation has endlessly many solutions, and your program still returns one. Which one is it, and why is this a fair choice?
S: The pseudo-inverse returns the shortest solution.
S: Longer solutions contain an extra part from the null space. This part changes nothing in the result.
S: So the shortest one uses nothing that the data did not ask for.
:::
