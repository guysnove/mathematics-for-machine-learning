---
title: Eigenvectors at Work
idea: In the right directions, a complicated matrix becomes a simple list of stretches.
needs: ["5.14", "5.10"]
terms:
  transition matrix: "The matrix of a Markov chain. Each column says where you can go from one state, and with which probability."
  diagonalization: "Writing A as PDP⁻¹, with the eigenvectors in P and the eigenvalues in D."
  Markov chain: "A process where the next state depends only on the present one."
  long-run distribution: "The probabilities that a Markov chain settles down to."
---
You want to know tomorrow's weather, and the weather in 100 days. Multiplying a matrix by itself 100 times is a lot of work. With eigenvectors it takes one line, and you also see why the weather in 100 days hardly depends on today.

## Find the eigenvectors

You have an eigenvalue $\lambda$. Now solve $(A-\lambda I)\mathbf{v}=\mathbf{0}$.

Take $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. The trace is 7 and the determinant is 10, so $\lambda=5$ and $\lambda=2$.

- For $\lambda=5$: $\begin{pmatrix}-1&1\\2&-2\end{pmatrix}\mathbf{v}=\mathbf{0}$, so $-x+y=0$. An eigenvector is $(1,1)$.
- For $\lambda=2$: $\begin{pmatrix}2&1\\2&1\end{pmatrix}\mathbf{v}=\mathbf{0}$, so $y=-2x$. An eigenvector is $(1,-2)$.

Every multiple works too, except the zero vector. An eigenvector is really a whole line.

::: ask
Q: $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$ has the eigenvalue 4. Which one is an eigenvector for it?
A: [x] $(1,1)$ :: Yes. $3+1=4$ in both rows.
A: [ ] $(1,-1)$ :: This one belongs to the eigenvalue 2.
A: [ ] $(1,0)$ :: It goes to $(3,1)$, which is not on the same line.
S: $(A-4I)\mathbf{v}=\mathbf{0}$ gives $-x+y=0$, so $y=x$.
:::

## Take the matrix apart

Put the eigenvectors into the columns of $P$, and the eigenvalues on the diagonal of $D$, in the same order. If $A$ has enough independent eigenvectors, then

::: rule Diagonalization
$$A=PDP^{-1}\qquad\text{and}\qquad A^k=PD^kP^{-1}$$
:::

This is the **diagonalization** of $A$. Read it from right to left. $P^{-1}$ changes to the special directions, $D$ stretches each one, and $P$ changes back. In $D^k$ you simply raise each number on the diagonal to the power $k$.

::: why why A can be taken apart
The columns of $P$ are the eigenvectors $\mathbf{v}_1$ and $\mathbf{v}_2$. What is $AP$? The matrix $A$ moves each column, and each one is only stretched. So the columns of $AP$ are $\lambda_1\mathbf{v}_1$ and $\lambda_2\mathbf{v}_2$.

What is $PD$? A diagonal matrix on the right multiplies column 1 by $\lambda_1$ and column 2 by $\lambda_2$. That gives the same columns. So $AP=PD$. Multiply by $P^{-1}$ from the right: $A=PDP^{-1}$. For this, $P$ must have an inverse, and that is why the eigenvectors must be independent.

And the power: $A^2=PDP^{-1}\cdot PDP^{-1}$. In the middle, $P^{-1}P=I$ cancels, and $PD^2P^{-1}$ is left. With every further factor, it cancels again.
:::

Take the matrix from above, with $\lambda=5$ for $(1,1)$ and $\lambda=2$ for $(1,-2)$:

$$\begin{pmatrix}4&1\\2&3\end{pmatrix}=\underbrace{\begin{pmatrix}1&1\\1&-2\end{pmatrix}}_{P}\underbrace{\begin{pmatrix}5&0\\0&2\end{pmatrix}}_{D}\underbrace{\frac{1}{3}\begin{pmatrix}2&1\\1&-1\end{pmatrix}}_{P^{-1}}$$

$P^{-1}$ comes from the rule in [[5.7]]. Multiply it out to check: $PD=\begin{pmatrix}5&2\\5&-4\end{pmatrix}$, and this times $P^{-1}$ gives $A$ again.

Now powers are easy. For $A^2$, only the diagonal changes: 5 and 2 become 25 and 4.

$$A^2=P\begin{pmatrix}25&0\\0&4\end{pmatrix}P^{-1}=\begin{pmatrix}18&7\\14&11\end{pmatrix}$$

For $A^{100}$ the work is the same. You would write $5^{100}$ and $2^{100}$ on the diagonal.

For a symmetric matrix it is even nicer. The eigenvectors can be chosen orthonormal, so $A=QDQ^T$, without any inverse.

## A machine that breaks and is repaired

A machine works today. Tomorrow it works with probability 0.9. If it is broken today, it is repaired by tomorrow with probability 0.5. Such a process is a **Markov chain**: tomorrow depends only on today.

Write the chances into a matrix. Column 1 belongs to "works today", column 2 to "broken today". Row 1 belongs to "works tomorrow", row 2 to "broken tomorrow":

$$T=\begin{pmatrix}0.9&0.5\\0.1&0.5\end{pmatrix}$$

This is the **transition matrix**. Each column adds up to 1. One multiplication is one day. If the machine works today, start with $(1,0)$. Then $T(1,0)=(0.9,0.1)$, and one more day gives $T(0.9,0.1)=(0.86,0.14)$.

::: sim markov
Does the start matter?
Start with a broken machine. Then change the start to 100%. Look at the days after the first week.
:::

In the long run, the probabilities stop changing. Let $w$ be the long-run probability that it works. It must reproduce itself:

$$w=0.9w+0.5(1-w)\quad\text{so}\quad 0.6w=0.5\quad\text{and}\quad w=\frac{5}{6}$$

This is the **long-run distribution**. As a vector it is $\left(\frac{5}{6},\frac{1}{6}\right)$, an eigenvector of $T$ with the eigenvalue 1: $T\left(\frac{5}{6},\frac{1}{6}\right)=\left(\frac{5}{6},\frac{1}{6}\right)$. The trace of $T$ is 1.4, and it is the sum of the eigenvalues. So the other one is 0.4. Each day the influence of the start is multiplied by 0.4, so it fades quickly.

## Worked examples

::: example A power without multiplying
Q: $A\mathbf{v}=4\mathbf{v}$ and $A\mathbf{w}=-\mathbf{w}$. Find $A^3(\mathbf{v}+\mathbf{w})$.
S: Each part gets its own factor, three times.
S: $4^3=64$ and $(-1)^3=-1$.
A: $64\mathbf{v}-\mathbf{w}$.
:::

::: example Main direction of data
Q: The variance table is $\begin{pmatrix}5&2\\2&2\end{pmatrix}$ with the eigenvalues 6 and 1. Find the main direction.
S: For $\lambda=6$: $\begin{pmatrix}-1&2\\2&-4\end{pmatrix}\mathbf{v}=\mathbf{0}$, so $x=2y$.
A: $(2,1)$. The data are spread out most in this direction.
:::

::: example A formula for every day
Q: A chain has $T=\begin{pmatrix}0.9&0.5\\0.1&0.5\end{pmatrix}$, as above. The machine works today. Find a formula for the probability that it works after $n$ days.
S: The eigenvalues are 1 and 0.4. The eigenvector for 1 is $\left(\frac{5}{6},\frac{1}{6}\right)$. For 0.4: $0.5x+0.5y=0$, so $(1,-1)$.
S: Write the start as a mix: $(1,0)=\left(\frac{5}{6},\frac{1}{6}\right)+c\,(1,-1)$. The first component gives $c=\frac{1}{6}$.
S: After $n$ days, each part is multiplied by its eigenvalue $n$ times: $1^n$ and $0.4^n$.
S: The first component is $\frac{5}{6}+\frac{1}{6}\times 0.4^n$.
S: Check for $n=1$: $\frac{5}{6}+\frac{0.4}{6}=\frac{5.4}{6}=0.9$.
A: $\frac{5}{6}+\frac{1}{6}\cdot 0.4^n$. The second part fades, and $\frac{5}{6}$ stays.
:::

%% M([1,1],[1,-2]).inv() == M([2/3,1/3],[1/3,-1/3])
%% M([4,1],[2,3])**2 == M([18,7],[14,11])
%% M([9/10,1/2],[1/10,1/2])*V(5/6,1/6) == V(5/6,1/6)
%% M([9/10,1/2],[1/10,1/2])**2*V(1,0) == V(86/100,14/100)
%% M([9/10,1/2],[1/10,1/2]).eigenvals() == {1:1,2/5:1}
%% M([4,1],[2,3])*V(1,1) == 5*V(1,1)
%% M([4,1],[2,3])*V(1,-2) == 2*V(1,-2)
%% M([5,2],[2,2])*V(2,1) == 6*V(2,1)
%% solve(w-0.9*w-0.5*(1-w),w) == [5/6]
%% M([1,1],[1,-2])*M([5,0],[0,2])*M([1,1],[1,-2]).inv() == M([4,1],[2,3])

## In machine learning

::: note
A robot that finds its way, or a program that learns to play a game, is often described by such chains: from each state you go to the next one with certain probabilities. The most famous example is the first version of Google's search. It ranked web pages with the long-run distribution of a person who clicks on random links forever. The next lesson, [[5.16]], shows how.
:::

## Practice

::: practice
Q: $A=\begin{pmatrix}2&3\\0&5\end{pmatrix}$ has the eigenvalue 5. An eigenvector is $(1,y)$. Find $y$.
A: $y=$ || 1 := 1
H: Row 1 of $A-5I$: $-3x+3y=0$.
S: $y=x$, so $(1,1)$.

Q: $D$ has 3 and 2 on its diagonal. What is on the diagonal of $D^4$?
A: 81, 16 := [3^4,2^4] !list
H: Raise each number to the fourth power.
S: $3^4=81$ and $2^4=16$.

Q: $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$. Are its two eigenvector directions orthogonal?
A: [x] Yes, because $A$ is symmetric and its two eigenvalues are different :: Yes. They are $(1,1)$ and $(1,-1)$, with the dot product 0.
A: [ ] No, eigenvectors are never orthogonal :: For a symmetric matrix with different eigenvalues they always are.
A: [ ] You must know the eigenvalues first :: For a symmetric matrix with different eigenvalues it is always true.
S: The eigenvalues are 4 and 2. For a symmetric matrix, eigenvectors of different eigenvalues are orthogonal. Check: $(1,1)\cdot(1,-1)=0$.

Q: A customer who has a subscription keeps it next month with probability 0.7. A customer without one takes it with probability 0.6. What share has a subscription in the long run? Give a fraction.
A: 2/3 := solve(w-0.7*w-0.6*(1-w),w)[0] !fraction
H: $w=0.7w+0.6(1-w)$
S: $0.3w=0.6-0.6w$, so $0.9w=0.6$ and $w=\frac{2}{3}$.

Q: What is the second eigenvalue of this chain?
A: 0.1 := 0.7-0.6
H: Subtract the two probabilities.
S: $0.7-0.6=0.1$. The influence of the start almost disappears in one step.

Q: Why does the start not matter in the long run?
A: [ ] Because both states have the same probability :: They don't: here it is $\frac{2}{3}$ and $\frac{1}{3}$.
A: [x] Because its part is multiplied by a number below 1 in size in every step :: Yes. Powers of 0.1 go to 0 very fast.
A: [ ] Because the matrix changes over time :: The matrix stays the same.
S: Only the part with the eigenvalue 1 stays. All other parts fade.

Q: $A=PDP^{-1}$ with $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ and $D=\begin{pmatrix}4&0\\0&2\end{pmatrix}$. Find $A$. (The inverse is $P^{-1}=\frac{1}{2}P$.)
A: Row 1 || 3, 1 := list((M([1,1],[1,-1])*M([4,0],[0,2])*M([1,1],[1,-1])/2).row(0)) !list
A: Row 2 || 1, 3 := list((M([1,1],[1,-1])*M([4,0],[0,2])*M([1,1],[1,-1])/2).row(1)) !list
H: First work out $PD$. Then multiply by $\frac{1}{2}P$.
S: $PD=\begin{pmatrix}4&2\\4&-2\end{pmatrix}$
S: Times $\frac{1}{2}P$: row 1 is $\frac{1}{2}(4+2,\ 4-2)=(3,1)$, and row 2 is $\frac{1}{2}(4-2,\ 4+2)=(1,3)$.

Q: The transition matrix is $T=\begin{pmatrix}0.8&0.4\\0.2&0.6\end{pmatrix}$, and you start with $(1,0)$. What do you have after two steps?
A: 0.72, 0.28 := list(M([8/10,4/10],[2/10,6/10])**2*V(1,0)) !list
H: Multiply by $T$ two times.
S: After one step: $(0.8,0.2)$.
S: $0.8\times 0.8+0.4\times 0.2=0.72$ and $0.2\times 0.8+0.6\times 0.2=0.28$.
:::

## Common mistakes

::: mistakes
Mixing up the order in $P$ and $D$. => Column 1 of $P$ must belong to entry 1 of $D$.
Every matrix can be diagonalized. => It needs enough independent eigenvectors. $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ has only one direction.
:::

## On your own

::: own
Q: In [[5.4]] you met two shops. Each month, 10% of the customers of P go to Q, and 20% of the customers of Q go to P. There are 900 customers in all. How many does P have in the long run?
A: 600 := 900*0.2/(0.1+0.2)
S: In the long run, as many people leave P as come to P.
S: Let $p$ be the number for P. Then $0.1p=0.2(900-p)$.
S: $0.3p=180$, so $p=600$.
S: Check with the matrix: $0.9\times 600+0.2\times 300=540+60=600$.
:::

## Explain it yourself

::: tell
Q: Why does a Markov chain usually forget how it started? Explain it with the eigenvalues.
S: Take a chain like the machine above. The start can be written as a mix of the eigenvectors.
S: The part with the eigenvalue 1 never changes. This is the long-run distribution.
S: If all other eigenvalues are smaller than 1 in size, the other parts are multiplied by them again and again, and fade away.
S: "Usually" matters. A chain with two states that changes its state every day has the eigenvalue $-1$. This part never fades, and the chain never forgets its start.
:::
