---
title: Review
idea: One small data set, and every tool of the chapter.
needs: ["5.13", "5.16", "5.19", "5.20", "5.22"]
---
Four students studied 1, 2, 3 and 4 hours. They got 2, 3, 5 and 6 points. With this tiny table you can use almost everything from this chapter.

## Four points, all tools

::: sim regress
The whole story in one picture
This is the data set from above. Look at the line and at the residuals. Then change the points and see which rules stay true.
:::

| Step | Tool | Result |
|---|---|---|
| Write the data | Matrix, vector | $X$ is $4\times 2$, $\mathbf{y}=(2,3,5,6)$ |
| Compare the columns | Transpose, product | $X^TX=\begin{pmatrix}4&10\\10&30\end{pmatrix}$, $X^T\mathbf{y}=\begin{pmatrix}16\\47\end{pmatrix}$ |
| Is there one answer? | Determinant | $4\times 30-10^2=20$, not 0: yes |
| Find the line | Inverse | $\hat{y}=0.5+1.4x$ |
| Check the residuals | Orthogonality | Residuals $0.1,-0.3,0.3,-0.1$: the sum is 0, and with the hours $0.1-0.6+0.9-0.4=0$ |
| Is it a minimum? | Positive definite | $4>0$ and $20>0$: a bowl |

## The chapter on one page

| Idea | In one sentence |
|---|---|
| Vector | A list, and an arrow |
| Matrix | A table, and a movement of space |
| Gaussian elimination | Make a staircase, then climb from the bottom up |
| Determinant | How much areas grow; a minus sign means a mirror image |
| Independent | No vector can be made from the others |
| Rank | The number of independent directions |
| Dot product | How much two vectors agree |
| Projection | The closest point, a shadow |
| Eigenvector | Only stretched, not turned |
| PageRank | A page is important if important pages link to it |
| Positive definite | A bowl with one lowest point |
| SVD | Turn, stretch, turn; for every matrix |
| PCA | Keep the directions with the largest variance |
| QR | $Q$ has right angles, $R$ is a staircase: climb from the bottom up |
| Pseudo-inverse | The shortest of the best answers |
| Tensor | A table with any number of axes |
| Gradient | $\nabla(\mathbf{x}^TA\mathbf{x})=2A\mathbf{x}$, if $A$ is symmetric |

::: rule Shapes first
Before you calculate, write the shape under every letter. $X^TX$ is $(2\times 4)(4\times 2)$, and that gives $2\times 2$. If the shapes don't fit, the formula is wrong.
:::

## Worked examples

::: example Correlation from a covariance matrix
Q: $\Sigma=\begin{pmatrix}9&6\\6&9\end{pmatrix}$. Find the correlation, and the share of the first main direction.
S: Correlation: covariance divided by both standard deviations, $\frac{6}{3\times 3}\approx 0.67$.
S: Eigenvalues: trace 18, determinant 45. $\lambda^2-18\lambda+45=0$ gives 15 and 3.
S: Share: $\frac{15}{18}\approx 0.83$.
A: About 0.67 and 83%.
:::

::: example Singular values, condition number, determinant
Q: A $2\times 2$ matrix has the singular values 4 and 0.5. What is its condition number? What is the size of its determinant?
S: $4\div 0.5=8$
S: The determinant is the product, up to the sign: $4\times 0.5=2$.
A: 8 and 2.
:::

::: example One matrix, five questions
Q: Let $A=\begin{pmatrix}2&2\\1&3\end{pmatrix}$. Find the determinant, the eigenvalues, the eigenvectors, and $A^3\mathbf{x}$ for $\mathbf{x}=(4,1)$.
S: Determinant: $6-2=4$. Trace: 5. So $\lambda^2-5\lambda+4=0$, and the eigenvalues are 4 and 1.
S: For $\lambda=4$: $-2x+2y=0$, so $(1,1)$. For $\lambda=1$: $x+2y=0$, so $(2,-1)$.
S: Write $\mathbf{x}$ as a mix: $a(1,1)+b(2,-1)=(4,1)$. So $a+2b=4$ and $a-b=1$. This gives $b=1$ and $a=2$.
S: $A^3\mathbf{x}=2\cdot 4^3(1,1)+1\cdot 1^3(2,-1)=(128,128)+(2,-1)$.
A: Determinant 4, eigenvalues 4 and 1, eigenvectors $(1,1)$ and $(2,-1)$, and $A^3\mathbf{x}=(130,127)$.
:::

%% M([1,1],[1,2],[1,3],[1,4]).T*M([1,1],[1,2],[1,3],[1,4]) == M([4,10],[10,30])
%% M([4,10],[10,30]).inv()*V(16,47) == V(1/2,7/5)
%% V(2,3,5,6)-M([1,1],[1,2],[1,3],[1,4])*V(1/2,7/5) == V(1/10,-3/10,3/10,-1/10)
%% M([9,6],[6,9]).eigenvals() == {15:1,3:1}
%% M([6,2],[2,3]).eigenvals() == {7:1,2:1}

## Mixed practice

::: practice
Q: Find $3(1,-1,2)-2(0,2,1)$.
A: 3, -7, 4 := [3,-3-4,6-2] !list
H: Stretch both, then subtract.
S: $(3,-3,6)-(0,4,2)=(3,-7,4)$

Q: Solve $x+2y=5$ and $3x+4y=11$.
A: $x=$ || 1 := (M([1,2],[3,4]).inv()*V(5,11))[0]
A: $y=$ || 2 := (M([1,2],[3,4]).inv()*V(5,11))[1]
H: The determinant is $-2$.
S: The inverse is $\begin{pmatrix}-2&1\\1.5&-0.5\end{pmatrix}$. Times $(5,11)$: $-10+11=1$ and $7.5-5.5=2$.

Q: For which positive $k$ are $(1,k)$ and $(k,4)$ dependent?
A: $k=$ || 2 := sqrt(4)
H: The determinant must be 0.
S: $4-k^2=0$, so $k=2$.

Q: Project $(4,2,0)$ onto the line through the origin and $(1,1,1)$.
A: 2, 2, 2 := [2,2,2] !list
H: $\frac{6}{3}$
S: $\frac{4+2+0}{3}(1,1,1)=2(1,1,1)$

Q: Find the eigenvalues of $\begin{pmatrix}4&2\\2&1\end{pmatrix}$. Type both.
A: 0, 5 := solve(x^2-5*x,x) !set
H: The trace is 5 and the determinant is 0.
S: $\lambda^2-5\lambda=0$ gives 0 and 5.

Q: Is $3x^2-4xy+2y^2$ a bowl? Give $ac-b^2$.
A: 2 := 3*2-(-2)^2
H: $2b=-4$, so $b=-2$.
S: $3\times 2-(-2)^2=6-4=2>0$, and $a=3>0$. Yes, it is a bowl.

Q: The covariance matrix is $\begin{pmatrix}6&2\\2&3\end{pmatrix}$. Which percentage of the variance does the first principal component keep? Give one digit after the point.
A: 77.8 := 7/9*100 !~0.05 !u% !decimal
H: The trace is 9 and the determinant is 14.
S: $\lambda^2-9\lambda+14=0$ gives 7 and 2.
S: $\frac{7}{7+2}\approx 0.778$

Q: $A$ is $3\times 2$ and $\mathbf{x}$ has 2 components. What is the shape of $A^TA\mathbf{x}$?
A: [ ] $3\times 1$ :: $A\mathbf{x}$ has this shape. Then $A^T$ follows.
A: [x] $2\times 1$ :: Yes. $(2\times 3)(3\times 2)(2\times 1)$.
A: [ ] $2\times 2$ :: This is the shape of $A^TA$ alone.
S: $(2\times 3)(3\times 2)(2\times 1)$: the inner numbers cancel, and $2\times 1$ is left.
:::

## Common mistakes

::: mistakes
$AB=BA$ => For matrices the order matters.
$(AB)^{-1}=A^{-1}B^{-1}$ => $(AB)^{-1}=B^{-1}A^{-1}$. The last step is undone first.
:::

## On your own

::: own
Q: A table has three columns: hours of sleep, hours awake, and the points in a test. For each person, sleep and awake together are 24. A colleague wants to fit a line with an intercept and all three facts as they are: a column of ones, sleep, and awake, to predict the points. What is the rank of this $X$, if there are 100 people with different hours of sleep?
A: rank || 2 := 3-1
S: The matrix has three columns: ones, sleep, awake.
S: Sleep + awake = 24 times the column of ones. So one column is a mix of the others.
S: Ones and sleep are independent, because the hours of sleep differ. So the rank is 2.
S: $X^TX$ has no inverse, and there is no single best answer. Leave out one of the three columns.
:::

## Explain it yourself

::: tell
Q: Tell the story of the best line in your own words: from the table of data to the normal equations. Use the words "column space", "projection" and "right angle".
S: All predictions that the model can make form the column space of $X$.
S: The real values usually lie outside. The best prediction is the projection, the closest point in this space.
S: The residuals stand at a right angle to all columns. Written as a formula, this is $X^T(\mathbf{y}-X\mathbf{b})=\mathbf{0}$, and these are the normal equations.
:::
