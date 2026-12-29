---
title: Eigenvectors at Work
idea: In the right directions, a complicated matrix becomes a simple list of stretches.
needs: ["5.14", "5.10"]
terms:
  diagonalization: "Writing A as PDP⁻¹, with the eigenvectors in P and the eigenvalues in D."
  Markov chain: "A process where the next state depends only on the present one."
  long-run distribution: "The probabilities that a Markov chain settles down to."
---
You want to know tomorrow's weather, and the weather in 100 days. Multiplying a matrix by itself 100 times is a lot of work. With eigenvectors it takes one line, and you also see why the weather in 100 days does not depend on today.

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

For a symmetric matrix it is even nicer. The eigenvectors can be chosen orthonormal, so $A=QDQ^T$, without any inverse.

## A machine that breaks and is repaired

A machine works today. Tomorrow it works with probability 0.9. If it is broken today, it is repaired by tomorrow with probability 0.5. Such a process is a **Markov chain**: tomorrow depends only on today.

::: sim markov
Does the start matter?
Start with a broken machine. Then change the start to 100%. Look at the days after the first week.
:::

In the long run, the probabilities stop changing. Let $w$ be the long-run probability that it works. It must reproduce itself:

$$w=0.9w+0.5(1-w)\quad\text{so}\quad 0.6w=0.5\quad\text{and}\quad w=\frac{5}{6}$$

This is the **long-run distribution**. As a vector it is $\left(\frac{5}{6},\frac{1}{6}\right)$, an eigenvector with the eigenvalue 1. The other eigenvalue is $0.9-0.5=0.4$. Each day the influence of the start is multiplied by 0.4, so it fades quickly.

::: note Where this leads
The first version of Google's search did this with the web. Imagine a person who clicks on random links forever. The long-run probability of being on a page tells how important the page is. It is one eigenvector of a matrix with billions of rows.
:::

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

%% M([4,1],[2,3])*V(1,1) == 5*V(1,1)
%% M([4,1],[2,3])*V(1,-2) == 2*V(1,-2)
%% M([5,2],[2,2])*V(2,1) == 6*V(2,1)
%% solve(w-0.9*w-0.5*(1-w),w) == [5/6]
%% M([1,1],[1,-2])*M([5,0],[0,2])*M([1,1],[1,-2]).inv() == M([4,1],[2,3])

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
A: [x] Yes, because $A$ is symmetric :: Yes. They are $(1,1)$ and $(1,-1)$, with the dot product 0.
A: [ ] No, eigenvectors are never orthogonal :: For symmetric matrices they are.
A: [ ] You must know the eigenvalues first :: For a symmetric matrix with different eigenvalues it is always true.
S: Symmetric matrices have orthogonal eigenvectors. Check: $(1,1)\cdot(1,-1)=0$.

Q: A customer who has a subscription keeps it next month with probability 0.7. A customer without one takes it with probability 0.6. What share has a subscription in the long run? Give a fraction.
A: 2/3 := solve(w-0.7*w-0.6*(1-w),w)[0] !simplest
H: $w=0.7w+0.6(1-w)$
S: $0.3w=0.6-0.6w$, so $0.9w=0.6$ and $w=\frac{2}{3}$.

Q: What is the second eigenvalue of this chain?
A: 0.1 := 0.7-0.6
H: Subtract the two probabilities.
S: $0.7-0.6=0.1$. The influence of the start almost disappears in one step.

Q: Why does the start not matter in the long run?
A: [ ] Because both states have the same probability :: They don't: here it is $\frac{2}{3}$ and $\frac{1}{3}$.
A: [x] Because its part is multiplied by a number below 1 in every step :: Yes. Powers of 0.1 go to 0 very fast.
A: [ ] Because the matrix changes over time :: The matrix stays the same.
S: Only the part with the eigenvalue 1 stays. All other parts fade.
:::

## Common mistakes

::: mistakes
Mixing up the order in $P$ and $D$. => Column 1 of $P$ must belong to entry 1 of $D$.
Every matrix can be diagonalized. => It needs enough independent eigenvectors. $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ has only one direction.
:::
