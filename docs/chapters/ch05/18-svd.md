---
title: Singular Value Decomposition
idea: Every matrix is a turn, a stretch, and another turn. The largest stretches often carry most of the picture.
needs: ["5.15", "5.12"]
terms:
  singular value decomposition: "A = UΣVᵀ: turn, stretch along the axes, turn again. It exists for every matrix."
  singular value: "One of the stretches in Σ. Never negative, sorted from large to small."
  low-rank approximation: "A simpler matrix made of only the most important layers."
---
A photo from your phone would be far too large to send if nobody had found a trick: most of its numbers are not needed. Which ones? There is a way to take any matrix apart into layers, sorted by importance. Then you keep the first few, and forget the rest.

## Every matrix: turn, stretch, turn

::: rule Singular value decomposition
Every matrix can be written as

$$A=U\,\Sigma\,V^T$$

$U$ and $V$ are orthogonal: they only turn or mirror. $\Sigma$ is diagonal: it stretches. Its entries $\sigma_1\ge\sigma_2\ge\dots\ge 0$ are the singular values.
:::

This is the **singular value decomposition**, or SVD. A diagonalization exists only for some square matrices. The SVD exists for every matrix, of any shape.

::: sim ellipse
A circle becomes an ellipse
Change the matrix. The dashed blue and pink directions become the longest and the shortest half of the ellipse. When does the ellipse become a line?
:::

Each **singular value** is the length of one half of the ellipse. How do you find them? They are the square roots of the eigenvalues of $A^TA$.

For $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$: $A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}$ has the eigenvalues 45 and 5. So $\sigma_1=\sqrt{45}\approx 6.71$ and $\sigma_2=\sqrt{5}\approx 2.24$.

::: ask
Q: $A^TA$ has the eigenvalues 16 and 1. What are the singular values of $A$?
A: 4, 1 := [4,1] !list
H: Take the roots.
S: $\sqrt{16}=4$ and $\sqrt{1}=1$.
:::

## One matrix, all three parts

Now find $U$ and $V$ for the same matrix.

::: rule How to find the SVD
1. Find the eigenvalues of $A^TA$. Their roots are the singular values. (For an $m\times n$ matrix, take only the largest ones: as many as the smaller one of the two numbers $m$ and $n$.)
2. The eigenvectors of $A^TA$, made to length 1 and at right angles to each other, are $\mathbf{v}_1,\mathbf{v}_2,\dots$, the columns of $V$. (For different eigenvalues the right angles come by themselves. If an eigenvalue appears twice, you must choose two directions at a right angle.)
3. For each $\sigma_i>0$, the column of $U$ is $\mathbf{u}_i=\frac{1}{\sigma_i}A\mathbf{v}_i$.
:::

::: why why the eigenvalues of AᵀA appear
Suppose $A=U\Sigma V^T$ is true, and look at $A^TA$. The transpose turns the order around:

$$A^TA=V\,\Sigma^TU^T\,U\,\Sigma\,V^T=V\,\Sigma^T\Sigma\,V^T$$

$U^TU=I$ cancels in the middle. What is left is a diagonalization with orthonormal columns, as for every symmetric matrix in [[5.15]]. So the columns of $V$ are the eigenvectors of $A^TA$, and the squares $\sigma_i^2$ are its eigenvalues.

From $A=U\Sigma V^T$ also follows $AV=U\Sigma$. Column by column this says $A\mathbf{v}_i=\sigma_i\mathbf{u}_i$. Divide by $\sigma_i$, and you have step 3.
:::

**Step 2.** $\begin{pmatrix}25&20\\20&25\end{pmatrix}$ has the eigenvector $(1,1)$ for 45 and $(1,-1)$ for 5. Both have the length $\sqrt{2}$. So $\mathbf{v}_1=\frac{1}{\sqrt{2}}(1,1)$ and $\mathbf{v}_2=\frac{1}{\sqrt{2}}(1,-1)$.

**Step 3.** $A(1,1)=(3,9)$, which points in the direction $(1,3)$. And $A(1,-1)=(3,-1)$. Both $(1,3)$ and $(3,-1)$ have the length $\sqrt{10}$. So $\mathbf{u}_1=\frac{1}{\sqrt{10}}(1,3)$ and $\mathbf{u}_2=\frac{1}{\sqrt{10}}(3,-1)$. They stand at a right angle, as promised: $1\times 3+3\times(-1)=0$.

Now all three parts are known:

$$U=\frac{1}{\sqrt{10}}\begin{pmatrix}1&3\\3&-1\end{pmatrix}\qquad\Sigma=\begin{pmatrix}\sqrt{45}&0\\0&\sqrt{5}\end{pmatrix}$$

$$V^T=\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$$

Multiply $U\,\Sigma\,V^T$, and you get $A$ again.

(If some $\sigma_i$ is 0, you can't divide by it. Then fill up $U$ with any vectors of length 1 at right angles to the others. The matrix does not have to be square either. For $A=\begin{pmatrix}3&4\end{pmatrix}$ the shapes are $U$: $1\times 1$, $\Sigma$: $1\times 2$ and $V$: $2\times 2$. Here $A^TA$ has the eigenvalues 25 and 0. But the smaller number of 1 and 2 is 1, so there is only one singular value, 5. For the tall matrix $A=\begin{pmatrix}3\\4\end{pmatrix}$ it is the other way around. Its only singular value is 5 again, and step 3 gives $\mathbf{u}_1=(0.6,0.8)$. But $U$ must be $2\times 2$. So add a column of length 1 at a right angle, $(-0.8,0.6)$, and let $\Sigma$ be the column $(5,0)$.)

## A matrix in layers

The same formula can be read as a sum of simple layers:

$$A=\sigma_1\mathbf{u}_1\mathbf{v}_1^T+\sigma_2\mathbf{u}_2\mathbf{v}_2^T+\dots$$

For the matrix above, the two layers are

$$\begin{pmatrix}3&0\\4&5\end{pmatrix}=\begin{pmatrix}1.5&1.5\\4.5&4.5\end{pmatrix}+\begin{pmatrix}1.5&-1.5\\-0.5&0.5\end{pmatrix}$$

Each layer with $\sigma>0$ has the rank 1: all its rows are multiples of one row. The first layer is the most important one. If you keep only the first $k$ layers, you get a **low-rank approximation**. No other matrix of rank $k$ or less comes closer to $A$. (To measure how close, square the differences of all entries and add them up.)

::: sim layers
Rebuild a face from layers
Start with one layer and add more. When do you recognize the face? How many numbers do you need then, compared with the original?
:::

For an $m\times n$ matrix, a layer needs only $m+n+1$ numbers.

## Two more uses

- The number of singular values above 0 is the **rank**.
- The largest divided by the smallest is the **condition number**. If it is huge, the matrix almost squashes some direction, and small errors in the data can become large errors in the answer. If the smallest one is 0, the condition number is infinite.

## Worked examples

::: example Storage
Q: An image has $300\times 200$ numbers. You keep 20 layers. How many numbers is that, and what share of the original?
S: Original: $300\times 200=60{,}000$.
S: 20 layers: $20\times(300+200+1)=10{,}020$.
S: $\frac{10020}{60000}=0.167$
A: 10,020 numbers, about 17%.
:::

::: example How much is kept?
Q: The singular values are 6, 3 and 1. Which share does the first layer keep? (Use the squares.)
S: Squares: 36, 9, 1. Their sum is 46.
S: $\frac{36}{46}\approx 0.78$
A: About 78%.
:::

::: example The whole SVD of a small matrix
Q: Find the SVD of $A=\begin{pmatrix}1&1\\0&0\end{pmatrix}$, and write $A$ as one layer.
S: $A^TA=\begin{pmatrix}1&1\\1&1\end{pmatrix}$. Trace 2, determinant 0: the eigenvalues are 2 and 0. So $\sigma_1=\sqrt{2}$ and $\sigma_2=0$.
S: Eigenvectors: $\mathbf{v}_1=\frac{1}{\sqrt{2}}(1,1)$ and $\mathbf{v}_2=\frac{1}{\sqrt{2}}(1,-1)$.
S: $A\mathbf{v}_1=\frac{1}{\sqrt{2}}(2,0)=(\sqrt{2},0)$. Divide by $\sigma_1$: $\mathbf{u}_1=(1,0)$.
S: $\sigma_2=0$, so choose $\mathbf{u}_2$ at a right angle: $(0,1)$.
S: The only layer: $\sqrt{2}\,\mathbf{u}_1\mathbf{v}_1^T=\sqrt{2}\cdot\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\0&0\end{pmatrix}$. This is $A$.
A: $\sigma_1=\sqrt{2}$, $\sigma_2=0$, and $A$ is one single layer. Its rank is 1.
:::

%% M([1,3],[3,-1])/sqrt(10)*M([sqrt(45),0],[0,sqrt(5)])*M([1,1],[1,-1])/sqrt(2) == M([3,0],[4,5])
%% sqrt(45)*V(1,3)/sqrt(10)*V(1,1).T/sqrt(2) == M([3/2,3/2],[9/2,9/2])
%% sqrt(5)*V(3,-1)/sqrt(10)*V(1,-1).T/sqrt(2) == M([3/2,-3/2],[-1/2,1/2])
%% (M([3,0],[4,5]).T*M([3,0],[4,5])).eigenvals() == {45:1,5:1}
%% sqrt(45) ~ 6.71
%% sqrt(5) ~ 2.24
%% 36/46 ~ 0.78
%% (M([1,2],[2,1]).T*M([1,2],[2,1])).eigenvals() == {9:1,1:1}

## In machine learning

::: note
Take a data matrix, center its columns, and find its SVD. The directions in $V$ are the main directions of the data. This is how many programs do PCA, which comes next in [[5.19]]. Shops use the same idea: a huge table of people and products becomes a few hidden "tastes", and with these you can guess what somebody will like.
:::

## Practice

::: practice
Q: What are the singular values of $\begin{pmatrix}4&0\\0&-7\end{pmatrix}$? Largest first.
A: 7, 4 := [7,4] !list
H: Singular values are never negative.
S: The stretches are 4 and 7 in size. The minus sign goes into the turning part.

Q: What are the singular values of $\begin{pmatrix}1&2\\2&1\end{pmatrix}$? Largest first.
A: 3, 1 := [3,1] !list
H: $A^TA=\begin{pmatrix}5&4\\4&5\end{pmatrix}$
S: Its eigenvalues are 9 and 1. The roots are 3 and 1.

Q: A $400\times 100$ matrix is stored with 5 layers. How many numbers do you need?
A: 2505 := 5*(400+100+1)
H: $m+n+1$ for each layer.
S: $5\times 501=2{,}505$, instead of 40,000.

Q: The singular values are 10, 4 and 2. What share of the squared size do the first two layers keep? Give a percentage with one digit after the point.
A: 96.7 := (100+16)/120*100 !~0.05 !u% !decimal
H: Use the squares: 100, 16, 4.
S: $\frac{116}{120}\approx 0.967$

Q: The singular values are 5 and 0.5. The matrix is used on a circle with the radius 1. What is the area of the ellipse, as a multiple of $\pi$?
A: 2.5 := 5*0.5
H: The area grows by the product of the stretches.
S: $5\times 0.5=2.5$, so the area is $2.5\pi$.

Q: Why does a photo need far fewer layers than random noise?
A: [ ] A photo has fewer pixels. :: Take a photo and noise of the same size. The difference is still there.
A: [x] Neighboring rows of a photo are similar. :: Yes. A few patterns describe most of it.
A: [ ] Noise has no singular values. :: Every matrix has them. For noise they get smaller only slowly.
S: Similar rows are almost multiples of each other, so a few layers are enough.

Q: Let $A=\begin{pmatrix}0&2\\3&0\end{pmatrix}$. Then $A^TA=\begin{pmatrix}9&0\\0&4\end{pmatrix}$, so $\sigma_1=3$ and $\mathbf{v}_1=(1,0)$. Find $\mathbf{u}_1$.
A: 0, 1 := list(M([0,2],[3,0])*V(1,0)/3) !list
H: $\mathbf{u}_1=\frac{1}{\sigma_1}A\mathbf{v}_1$
S: $A(1,0)=(0,3)$, the first column of $A$.
S: Divide by 3: $(0,1)$.
:::

## Common mistakes

::: mistakes
Singular values and eigenvalues are the same. => Only for symmetric matrices without negative eigenvalues.
The SVD exists only for square matrices. => It exists for every matrix.
:::

## On your own

::: own
Q: A $100\times 100$ image has singular values that fall by half each time: 64, 32, 16, 8 and so on. How many layers do you need to keep at least 99% of the size? (Use the squares. Treat the list as endless.)
A: 4 := ceiling(log(100)/log(4))
S: The squares fall by the factor $\frac{1}{4}$ each time. So their sum is a geometric series.
S: After $k$ layers, the share $\left(\frac{1}{4}\right)^k$ is still missing.
S: $\left(\frac{1}{4}\right)^3=\frac{1}{64}\approx 1.6\%$ is still too much. $\left(\frac{1}{4}\right)^4=\frac{1}{256}\approx 0.4\%$ is less than 1%.
S: So 4 layers are enough, instead of 100.
:::

## Explain it yourself

::: tell
Q: Explain how the SVD helps to make a photo smaller. Why can you leave out many layers?
S: The SVD writes the photo as a sum of simple layers, sorted by importance.
S: Most photos have large areas and lines that repeat. So the first layers already hold nearly everything.
S: Each layer needs only few numbers. If you keep the first ones and forget the rest, you save space and lose little.
:::
