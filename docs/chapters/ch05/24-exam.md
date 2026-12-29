---
title: Chapter Exam
idea: 22 questions, 88 points. Vectors, matrices, and everything they can do.
needs: ["5.23"]
exam: true
---
Take paper, a pencil and a simple calculator. Plan about 60 minutes. Type a vector as numbers with commas between them, such as 3, -1, 2. Write the shapes first: this catches most mistakes.

## Part A: short questions

::: exam
Q: Some data have the mean 20 and the standard deviation 3. Every value $x$ becomes $2x-5$.
A: New mean || 35 := 2*20-5
A: New standard deviation || 6 := 2*3
S: $2\times 20-5=35$ and $2\times 3=6$. See [[5.1]].
P: 2

Q: How long is $(1,-2,2)$?
A: 3 := sqrt(1+4+4)
S: $\sqrt{1+4+4}=3$. See [[5.2]].
P: 2

Q: Find $\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}1\\4\end{pmatrix}$.
A: 6, 12 := list(M([2,1],[0,3])*V(1,4)) !list
S: $2+4=6$ and $0+12=12$. See [[5.4]].
P: 2

Q: $A$ is $3\times 2$ and $B$ is $2\times 5$. What is true?
A: [x] $AB$ is $3\times 5$, and $BA$ does not exist. :: Yes. For $BA$ the inner numbers are 5 and 3.
A: [ ] $AB$ is $2\times 2$, and $BA$ is $5\times 5$. :: Keep the outer numbers, not the inner ones.
A: [ ] Neither exists. :: The inner numbers of $AB$ are 2 and 2.
S: $(3\times 2)(2\times 5)$ gives $3\times 5$. See [[5.4]].
P: 2

Q: What is $(ABC)^T$?
A: [ ] $A^TB^TC^T$ :: The order must turn around.
A: [x] $C^TB^TA^T$ :: Yes. The order turns around.
A: [ ] $CBA$ :: Each matrix must be transposed.
S: Transposing turns the order around. See [[5.5]].
P: 2

Q: Find the first row of the inverse of $\begin{pmatrix}5&3\\3&2\end{pmatrix}$.
A: 2, -3 := list(M([5,3],[3,2]).inv())[0:2] !list
S: The determinant is 1. Swap 5 and 2, and turn the signs: $\begin{pmatrix}2&-3\\-3&5\end{pmatrix}$. See [[5.7]].
P: 2

Q: Find $\det\begin{pmatrix}6&4\\3&2\end{pmatrix}$.
A: 0 := 12-12
S: $12-12=0$. The matrix has no inverse. See [[5.8]].
P: 2

Q: Find $(3,1)\cdot(2,-6)$.
A: 0 := 6-6
S: $6-6=0$, so the vectors are orthogonal. See [[5.11]].
P: 2

Q: Find the eigenvalues of $\begin{pmatrix}2&0\\5&-3\end{pmatrix}$. Type both.
A: -3, 2 := [-3,2] !set
S: The matrix is triangular, so they stand on the diagonal. See [[5.14]].
P: 2

Q: A page has the PageRank 0.24 and links to 3 pages. There are no jumps. How much of its rank does it give to each of them?
A: 0.08 := 0.24/3
S: The rank is shared equally: $0.24\div 3=0.08$. See [[5.16]].
P: 2

Q: Row 1 is $(1,3,2)$ and row 2 is $(4,5,1)$. Take 4 times row 1 away from row 2.
A: 0, -7, -7 := [4-4*1,5-4*3,1-4*2] !list
S: $5-4\times 3=-7$ and $1-4\times 2=-7$. See [[5.6]].
P: 2

Q: The eigenvalues of a covariance matrix are 7, 2 and 1. What percentage of the variance does the first principal component keep?
A: 70 := 7/(7+2+1)*100 !u%
S: $\frac{7}{10}=70\%$. See [[5.19]].
P: 2

Q: What is the shape of a $(6,1,4)$ tensor plus a $(3,1)$ tensor?
A: 6, 3, 4 := [6,3,4] !list
S: Line up on the right: 4 and 1 give 4, 1 and 3 give 3, and the 6 stays. See [[5.22]].
P: 2

Q: Find the gradient of $\|\mathbf{x}\|^2$ at $(1,4)$.
A: 2, 8 := [2,8] !list
S: $2\mathbf{x}=(2,8)$. See [[5.21]].
P: 2
:::

## Part B: several steps

::: exam
Q: What is the dimension of the span of $(1,2,1)$, $(2,1,0)$ and $(3,3,1)$?
A: 2 := M([1,2,3],[2,1,3],[1,0,1]).rank()
S: The third one is the sum of the first two. Two independent vectors are left. See [[5.10]].
P: 5

Q: Solve $2x+3y=8$ and $x+2y=5$.
A: $x=$ || 1 := (M([2,3],[1,2]).inv()*V(8,5))[0]
A: $y=$ || 2 := (M([2,3],[1,2]).inv()*V(8,5))[1]
S: The inverse is $\begin{pmatrix}2&-3\\-1&2\end{pmatrix}$. $16-15=1$ and $-8+10=2$. See [[5.7]].
P: 5

Q: Project $(3,4)$ onto the line through the origin and $(2,1)$.
A: Projection || 4, 2 := list(V(3,4).dot(V(2,1))/5*V(2,1)) !list
A: What is left || -1, 2 := list(V(3,4)-2*V(2,1)) !list
S: $\frac{10}{5}(2,1)=(4,2)$ and $(3,4)-(4,2)=(-1,2)$. See [[5.13]].
P: 5

Q: Find the correlation of $\mathbf{x}=(2,4,6,8)$ and $\mathbf{y}=(1,3,2,6)$. Give two digits after the point.
A: 0.84 := V(-3,-1,1,3).dot(V(-2,0,-1,3))/(norm(V(-3,-1,1,3))*norm(V(-2,0,-1,3))) !~0.005 !decimal
S: Centered: $(-3,-1,1,3)$ and $(-2,0,-1,3)$. Dot product: $6+0-1+9=14$.
S: $\frac{14}{\sqrt{20}\times\sqrt{14}}\approx 0.84$. See [[5.11]].
P: 5

Q: $\Sigma=\begin{pmatrix}5&2\\2&1\end{pmatrix}$ is a covariance matrix.
A: Its determinant || 1 := 5-4
A: Variance of $X-2Y$ || 1 := V(1,-2).dot(M([5,2],[2,1])*V(1,-2))
S: $5-4=1>0$ and $5>0$, so it is positive definite.
S: $\Sigma(1,-2)=(1,0)$, and $(1,-2)\cdot(1,0)=1$. See [[5.17]].
P: 5
:::

## Part C: longer problems

::: exam
Q: Fit a line $\hat{y}=a+bx$ to the points $(0,1)$, $(1,3)$, $(2,2)$.
A: First row of $X^TX$ || 3, 3 := list(M([1,0],[1,1],[1,2]).T*M([1,0],[1,1],[1,2]))[0:2] !list
A: $X^T\mathbf{y}$ || 6, 7 := list(M([1,0],[1,1],[1,2]).T*V(1,3,2)) !list
A: $a=$ || 1.5 := (M([3,3],[3,5]).inv()*V(6,7))[0]
A: $b=$ || 0.5 := (M([3,3],[3,5]).inv()*V(6,7))[1]
S: $X^TX=\begin{pmatrix}3&3\\3&5\end{pmatrix}$ and $X^T\mathbf{y}=(6,7)$.
S: $\frac{1}{6}\begin{pmatrix}5&-3\\-3&3\end{pmatrix}(6,7)=\frac{1}{6}(9,3)=(1.5,0.5)$. See [[5.23]].
P: 12

Q: A machine that works today works tomorrow with probability 0.7. A broken one works tomorrow with probability 0.2.
A: It works today. Probability that it works in two days || 0.55 := 0.7*0.7+0.3*0.2
A: Long-run probability that it works || 0.4 := solve(w-0.7*w-0.2*(1-w),w)[0]
A: The second eigenvalue || 0.5 := 0.7-0.2
S: $0.7\times 0.7+0.3\times 0.2=0.55$
S: $w=0.7w+0.2(1-w)$ gives $0.5w=0.2$, so $w=0.4$. The second eigenvalue is $0.7-0.2=0.5$. See [[5.15]].
P: 11

Q: Let $A=\begin{pmatrix}2&2\\1&-1\end{pmatrix}$.
A: First row of $A^TA$ || 5, 3 := list(M([2,2],[1,-1]).T*M([2,2],[1,-1]))[0:2] !list
A: Both eigenvalues of $A^TA$ || 2, 8 := solve(x^2-10*x+16,x) !set
A: Condition number of $A$ || 2 := sqrt(8)/sqrt(2)
S: $A^TA=\begin{pmatrix}5&3\\3&5\end{pmatrix}$, with the trace 10 and the determinant 16. So the eigenvalues are 8 and 2.
S: The singular values are $\sqrt{8}$ and $\sqrt{2}$, and $\frac{\sqrt{8}}{\sqrt{2}}=2$. See [[5.18]].
P: 12
:::
