---
title: Positive Definite Matrices
idea: Some matrices describe a bowl. In a bowl there is exactly one lowest point.
needs: ["5.15", "4.9"]
terms:
  quadratic form: "The function xᵀAx. For two variables: ax² + 2bxy + cy²."
  positive definite: "A symmetric matrix with xᵀAx > 0 for every x that is not zero. A bowl."
  covariance matrix: "The table of all variances and covariances of several quantities."
  covariance: "A number that says whether two quantities rise together (positive) or against each other (negative)."
---
Put a ball into a bowl, and it rolls to the one lowest point. Put it on a saddle, and it falls off to one side. Before you search for a minimum, it is good to know which of the two you have. For this there is a quick test, and it needs only two numbers.

## A matrix makes a landscape

Take a symmetric matrix $A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$ and form $\mathbf{x}^TA\mathbf{x}$:

$$\mathbf{x}^TA\mathbf{x}=ax^2+2bxy+cy^2$$

This is a **quadratic form**. For each point $(x,y)$ it gives a height.

::: sim bowl
Bowl, saddle or valley?
Green points are above zero and pink points are below. The matrix starts as a bowl. Make b larger until the bowl breaks.
:::

$A$ is **positive definite** if the height is positive everywhere except at the origin. Then the landscape is a bowl.

::: rule Two quick tests for a symmetric matrix
$2\times 2$: positive definite exactly when $a>0$ and $ac-b^2>0$.

Any size: positive definite exactly when all eigenvalues are positive.
:::

::: why why the eigenvalues decide
A symmetric matrix has eigenvectors at right angles. Take them with length 1, $\mathbf{q}_1$ and $\mathbf{q}_2$, and write any point as a mix: $\mathbf{x}=s\,\mathbf{q}_1+t\,\mathbf{q}_2$. Then $A\mathbf{x}=\lambda_1s\,\mathbf{q}_1+\lambda_2t\,\mathbf{q}_2$. In the dot product, the mixed parts are 0 because of the right angle, and

$$\mathbf{x}^TA\mathbf{x}=\lambda_1s^2+\lambda_2t^2$$

The squares are never negative. So if both eigenvalues are positive, the height is positive everywhere except at the origin. If one is negative, go in its direction, and the height is negative.

The test with two numbers follows from this. $ac-b^2$ is the determinant, so it is $\lambda_1\lambda_2$. If it is positive, both eigenvalues have the same sign. And $a>0$ is the height at $(1,0)$, so this sign must be plus.
:::

If some eigenvalues are positive and others negative, it is a saddle. If no eigenvalue is negative, we call the matrix positive **semidefinite**. If one of them is 0, the landscape has a flat direction, like a valley with a flat bottom.

::: ask
Q: What kind of matrix is $\begin{pmatrix}2&3\\3&4\end{pmatrix}$?
A: [ ] Positive definite, because all entries are positive :: The entries alone don't decide. Work out $ac-b^2$.
A: [x] A saddle :: Yes. $8-9=-1$ is negative.
A: [ ] A valley with a flat bottom :: For this, $ac-b^2$ would have to be 0.
S: $ac-b^2=2\times 4-3^2=-1<0$. So there are directions up and directions down.
:::

## Why XᵀX is so friendly

For any matrix $X$ and any vector $\mathbf{v}$:

$$\mathbf{v}^TX^TX\,\mathbf{v}=(X\mathbf{v})^T(X\mathbf{v})=\|X\mathbf{v}\|^2\ge 0$$

A squared length is never negative. So $X^TX$ is always positive semidefinite. If the columns of $X$ are independent, it is positive definite. That is why least squares then has exactly one best answer: its error is a bowl.

## The covariance matrix

The **covariance** of two quantities is like a variance for two: for each pair of values, take both differences from the mean and multiply them. Then take the mean of these products:

$$\text{Cov}(X,Y)=\frac{1}{n}\sum_{i=1}^{n}(x_i-\bar{x})(y_i-\bar{y})$$

Take $x=(1,1,3,3)$ and $y=(2,4,4,6)$. The means are 2 and 4.

| $x-2$ | $y-4$ | Product |
|---|---|---|
| $-1$ | $-2$ | 2 |
| $-1$ | 0 | 0 |
| 1 | 0 | 0 |
| 1 | 2 | 2 |

The covariance is $\frac{2+0+0+2}{4}=1$. It is positive if the two quantities rise together, and negative if one rises while the other falls.

Put all variances on a diagonal and all covariances next to it. This is the **covariance matrix** $\Sigma$. (The Greek letter $\Sigma$ is only a name here, not a sum.) For the example, the variances are 1 and 2:

$$\Sigma=\begin{pmatrix}1&1\\1&2\end{pmatrix}$$

For a centered data table $X$ there is a short way to write it: $\Sigma=\frac{1}{n}X^TX$.

The size of a covariance depends on the units. Divide it by both standard deviations, and the units disappear. What you get is the correlation $r$ from [[5.11]]:

$$r=\frac{\text{Cov}(X,Y)}{\sigma_X\,\sigma_Y}=\frac{1}{\sqrt{1}\,\sqrt{2}}\approx 0.71$$

The covariance matrix also answers questions about mixtures. For the mixture $\mathbf{w}\cdot(X,Y)$, the variance is $\mathbf{w}^T\Sigma\,\mathbf{w}$. So

$$\text{Var}(X+Y)=\text{Var}(X)+\text{Var}(Y)+2\,\text{Cov}(X,Y)$$

A variance is never negative. So every covariance matrix is positive semidefinite.

## Worked examples

::: example Test a matrix
Q: Is $\begin{pmatrix}3&2\\2&5\end{pmatrix}$ positive definite? Write its quadratic form.
S: $a=3>0$ and $ac-b^2=15-4=11>0$.
A: Yes. The form is $3x^2+4xy+5y^2$.
:::

::: example Variance of a mixture
Q: $\text{Var}(X)=9$, $\text{Var}(Y)=4$, $\text{Cov}(X,Y)=3$. Find the variance of $X+2Y$.
S: $\Sigma=\begin{pmatrix}9&3\\3&4\end{pmatrix}$ and $\mathbf{w}=(1,2)$.
S: $\Sigma\mathbf{w}=(9+6,\ 3+8)=(15,11)$
S: $\mathbf{w}\cdot(15,11)=15+22=37$
A: 37.
:::

::: example Mix two investments
Q: Investment X has the variance 4 and investment Y has the variance 9. Their covariance is $-2$. You put the share $w$ into X and the share $1-w$ into Y. For which $w$ is the variance of the mix smallest, and how small is it?
S: The variance is $\mathbf{w}^T\Sigma\,\mathbf{w}=4w^2+2\cdot(-2)\,w(1-w)+9(1-w)^2$.
S: Multiply out: $4w^2-4w+4w^2+9-18w+9w^2=17w^2-22w+9$.
S: Derivative: $34w-22=0$ gives $w=\frac{11}{17}\approx 0.65$.
S: The variance there: $9-\frac{22^2}{4\times 17}=9-\frac{484}{68}\approx 1.88$.
A: About 65% in X. The variance is then about 1.88, less than for each one alone. (This only shows the mathematics. It is not financial advice.)
:::

%% V(-1,-1,1,1).dot(V(-2,0,0,2))/4 == 1
%% V(-2,0,0,2).dot(V(-2,0,0,2))/4 == 2
%% 1/sqrt(2) ~ 0.71
%% V(1,2).dot(M([9,3],[3,4])*V(1,2)) == 37
%% expand((V(x,y).T*M([3,2],[2,5])*V(x,y))[0]) == 3*x**2+4*x*y+5*y**2
%% M([3,2],[2,5]).is_positive_definite == True
%% V(1,1).dot(M([5,-1],[-1,2])*V(1,1)) == 5
%% V(1,-1).dot(M([5,-1],[-1,2])*V(1,-1)) == 9

## In machine learning

::: note
For the error of a model, the matrix of second derivatives (the Hessian) plays the part of $A$. If it is positive definite at a flat point, you stand at the bottom of a bowl. This is the second derivative test of [[4.9]] for many variables. More about it in [[6.2]].
:::

## Practice

::: practice
Q: Write the quadratic form of $\begin{pmatrix}4&-1\\-1&2\end{pmatrix}$.
A: 4x^2-2xy+2y^2 := 4*x^2-2*x*y+2*y^2 !expr
H: $ax^2+2bxy+cy^2$
S: $a=4$, $2b=-2$, $c=2$.

Q: What is its value at $(1,2)$?
A: 8 := 4-4+8
H: Put $x=1$ and $y=2$ in.
S: $4-4+8=8$

Q: The eigenvalues of a symmetric matrix are 3, 1 and 0.2. What is the matrix?
A: [x] Positive definite :: Yes. All eigenvalues are positive.
A: [ ] A saddle :: There is no negative eigenvalue.
A: [ ] Only semidefinite, because 0.2 is small :: Small is enough, as long as it is above 0.
S: All eigenvalues are above 0, so it is a bowl.

Q: For which $b$ is $\begin{pmatrix}1&b\\b&9\end{pmatrix}$ exactly at the border, with a flat bottom? Type the positive one.
A: $b=$ || 3 := sqrt(9)
H: $ac-b^2=0$
S: $9-b^2=0$, so $b=3$ (or $-3$).

Q: $\Sigma=\begin{pmatrix}5&-1\\-1&2\end{pmatrix}$.
A: Variance of $X+Y$ || 5 := 5+2-2
A: Variance of $X-Y$ || 9 := 5+2+2
H: $\text{Var}(X)+\text{Var}(Y)\pm 2\,\text{Cov}(X,Y)$
S: $5+2-2=5$ and $5+2+2=9$.

Q: Why can a covariance matrix not have a negative eigenvalue?
A: [ ] Because its entries are positive :: Covariances can be negative.
A: [x] Because then some mixture would have a negative variance :: Yes. A variance is a mean of squares.
A: [ ] Because it is square :: Many square matrices have negative eigenvalues.
S: Take an eigenvector of length 1. In its direction, the variance is the eigenvalue. A variance is never negative.

Q: Find the covariance of $x=(2,4,6)$ and $y=(9,6,3)$.
A: -4 := V(-2,0,2).dot(V(3,0,-3))/3
H: The means are 4 and 6. Multiply the differences in pairs, then take the mean.
S: Differences: $(-2,0,2)$ and $(3,0,-3)$. Products: $-6$, 0, $-6$.
S: $-12\div 3=-4$. It is negative: when $x$ rises, $y$ falls.

Q: $\text{Var}(X)=4$, $\text{Var}(Y)=9$ and $\text{Cov}(X,Y)=3$. Find the correlation.
A: 0.5 := 3/(sqrt(4)*sqrt(9))
H: First take the roots of the variances.
S: The standard deviations are 2 and 3, so $r=\frac{3}{2\times 3}=0.5$.
:::

## Common mistakes

::: mistakes
A matrix with only positive entries is positive definite. => $\begin{pmatrix}2&3\\3&4\end{pmatrix}$ is a saddle.
Using $b$ instead of $2b$ in the quadratic form. => The entry $b$ appears two times in the matrix.
:::

## On your own

::: own
Q: Look at $f(x,y)=x^2+4xy+ky^2$. For which numbers $k$ is it a bowl? Type the number that $k$ must be larger than. What is the lowest value of $x^2+4xy+5y^2$?
A: k is larger than || 4 := (4/2)^2/1
A: lowest value || 0 := 0^2+0^2
S: The matrix is $\begin{pmatrix}1&2\\2&k\end{pmatrix}$. The 4 is $2b$, so $b=2$.
S: $a=1>0$ and $ac-b^2=k-4>0$. So $k>4$.
S: For $k=5$ it is a bowl, and its lowest point is the origin, with the value 0.
S: You can also see it: $x^2+4xy+5y^2=(x+2y)^2+y^2$. A sum of squares is never negative.
:::

## Explain it yourself

::: tell
Q: What does a positive covariance tell you about two quantities? What does a negative one tell you? Give an example for each, and explain why the number itself is hard to read.
S: For each pair, multiply the two differences from the mean. The covariance is the mean of these products.
S: Positive: the products with a plus sign weigh more. All in all, the two rise together, for example height and weight. (A few very large products can weigh more than many small ones with the other sign.)
S: Negative: the products with a minus sign weigh more. All in all, one falls when the other one rises, for example outside temperature and heating costs.
S: The number depends on the units. The correlation removes the units and always lies between $-1$ and 1.
:::
