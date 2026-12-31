---
title: Proof by Induction
idea: Push the first domino, and show that each one pushes the next. Then all of them fall.
needs: ["3.11", "2.13"]
terms:
  induction: "A way to prove a claim for all natural numbers: show the first case, and show that each case leads to the next."
  base case: "The first case, often n = 1."
  inductive step: "The proof that case k + 1 follows from case k."
---
Stand a thousand dominoes in a row. How can you be sure that all of them will fall? You don't have to test each one. You need two facts: the first one falls, and each one pushes over the next.

::: sim dominoes
Two things must be true
Try all three choices. What happens when the first push is missing? What happens when one link is missing?
:::

## Two steps for endlessly many cases

**Induction** proves a claim for every natural number $n$ in two steps:

::: rule Proof by induction
**Base case:** show the claim for $n=1$.

**Inductive step:** take any number $k$ from 1 on. Assume the claim for $n=k$, and show it for $n=k+1$.
:::

You don't assume that the claim is true for all numbers. You only show: **if** it holds for one number, it also holds for the next.

::: why why two steps reach every number
The base case says that the claim is true for 1. Now use the step with $k=1$: it is true for 2. Use the step again with $k=2$: it is true for 3. And so on. For any number you name, such as 1,000, you get there after enough steps. Nobody has to do these steps by hand. It is enough to know that every single one of them works.
:::

## The sum from 1 to n

People say that the young Carl Friedrich Gauss added the numbers from 1 to 100 in a moment. The formula is

$$1+2+3+\dots+n=\frac{n(n+1)}{2}$$

::: sim stairs
Two staircases
The yellow staircase is the sum. The blue one is a copy, turned around. Together they make a rectangle. How many squares does it have?
:::

The picture convinces you. Now the proof.

**Base case.** For $n=1$ the left side is 1, and the right side is $\frac{1\times 2}{2}=1$. True.

**Inductive step.** Assume that it is true for $k$: $1+2+\dots+k=\frac{k(k+1)}{2}$. Now add the next number, $k+1$:

$$\frac{k(k+1)}{2}+(k+1)=\frac{k(k+1)+2(k+1)}{2}=\frac{(k+1)(k+2)}{2}$$

This is exactly the formula for $k+1$. ∎

::: ask
Q: What is $1+2+3+\dots+100$?
A: 5050 := 100*101/2
H: Use the formula with $n=100$.
S: $\frac{100\times 101}{2}=5{,}050$
W: 10100 :: You forgot to divide by 2.
W: 5000 :: You used 100 times 100. The rectangle has 100 rows and 101 columns.
:::

## Both steps are needed

"$n+1<n$ for all $n$" is nonsense. But the inductive step works: if $k+1<k$, add 1 on both sides and get $k+2<k+1$. The dominoes would push each other, but nobody pushes the first one. For $n=1$ the claim is false.

## Worked examples

::: example Odd numbers make squares
Q: Prove $1+3+5+\dots+(2n-1)=n^2$.
S: Base case, $n=1$: the left side is 1, and $1^2=1$. True.
S: Assume it for $k$: the first $k$ odd numbers have the sum $k^2$.
S: The next odd number is $2k+1$. Add it: $k^2+2k+1=(k+1)^2$.
A: This is the claim for $k+1$. ∎
:::

::: example Always divisible by 3
Q: Prove that 3 divides $4^n-1$ for every natural number $n$.
S: Base case: $4^1-1=3$. True.
S: Assume $4^k-1=3m$, so $4^k=3m+1$.
S: Then $4^{k+1}-1=4(3m+1)-1=12m+3=3(4m+1)$.
A: So 3 divides $4^{k+1}-1$. ∎
:::

::: example Every amount from 8 on
Q: Prove that you can pay every whole number of dollars from 8 on with 3-dollar and 5-dollar coins only.
S: Base case: $8=3+5$. True. (The smallest allowed number is 8 here, not 1.)
S: Step: assume that you can pay $k$ dollars, with $k\ge 8$. You want to pay $k+1$.
S: Case 1: you used a 5-dollar coin. Replace it by two 3-dollar coins: $6-5=1$ dollar more.
S: Case 2: you used only 3-dollar coins. Then there are at least three of them, because $k\ge 8$. Replace three by two 5-dollar coins: $10-9=1$ dollar more.
A: In both cases you can pay $k+1$. So it works for every number from 8 on. ∎
:::

%% simplify(k*(k+1)/2+(k+1)-(k+1)*(k+2)/2) == 0
%% expand((k+1)**2) == k**2+2*k+1
%% expand(4*(3*m+1)-1) == expand(3*(4*m+1))
%% simplify(k*(k+1)+2*(k+1)-(k+1)*(k+2)) == 0
%% simplify(k*(2*k+1)+(4*k+3)-(k+1)*(2*k+3)) == 0

## In machine learning

::: note
Programmers know induction under another name. A loop that is right before its first round, and stays right in every round, is right at the end (if it ever ends). And a function that calls itself for a smaller problem is induction, running on a computer.
:::

## Practice

::: practice
Q: What is $1+2+\dots+20$?
A: 210 := 20*21/2
H: $\frac{n(n+1)}{2}$
S: $\frac{20\times 21}{2}=210$

Q: What is the sum of the first 10 odd numbers, $1+3+5+\dots+19$?
A: 100 := sum([2*i-1 for i in range(1,11)])
H: Look at the example above.
S: $10^2=100$

Q: What do you assume in the inductive step?
A: [ ] The claim is true for every $n$. :: Then there would be nothing left to prove.
A: [x] The claim is true for one number $k$. :: Yes. From this you show it for $k+1$.
A: [ ] The claim is true for $k+1$. :: This is what you must show.
S: You show: if it holds for $k$, then also for $k+1$.

Q: Prove $2+4+6+\dots+2n=n(n+1)$.
H: In the step, add $2(k+1)$ to $k(k+1)$.
S: Base case: 2 on the left, and $1\times 2=2$ on the right.
S: Step: $k(k+1)+2(k+1)=(k+1)(k+2)$. This is the claim for $k+1$. ∎

Q: Prove $2^n>n$ for every natural number $n$.
H: From $2^k>k$ follows $2^{k+1}>2k$.
S: Base case: $2^1=2>1$.
S: Step: assume $2^k>k$. Then $2^{k+1}=2\cdot 2^k>2k=k+k\ge k+1$, because $k\ge 1$. ∎

Q: A "proof" has a correct inductive step but no base case. What does it prove?
A: [ ] The claim for all $n$ :: The first domino is missing.
A: [ ] The claim for large $n$ :: Without a start, the step alone proves it for no number, large or small.
A: [x] Nothing about any single $n$ :: Yes. It shows only that one case would lead to the next.
S: The step says "if one, then the next". Without a first true case, nothing starts.
:::

## Common mistakes

::: mistakes
Leaving out the base case. => Nothing has started. Check the smallest allowed number first. Often it is 1, and for the coins above it was 8.
Writing down the claim for $k+1$ and going on from there. => Start from the claim for $k$ and arrive at $k+1$.
:::

## On your own

::: own
Q: $n$ people meet, and each one shakes hands with every other one exactly once. Prove by induction that there are $\frac{n(n-1)}{2}$ handshakes.
S: Base case, $n=1$: one person alone has 0 handshakes, and $\frac{1\times 0}{2}=0$. True.
S: Step: assume that $k$ people have $\frac{k(k-1)}{2}$ handshakes. Now one more person comes and shakes hands with all $k$ others.
S: That makes $\frac{k(k-1)}{2}+k=\frac{k(k-1)+2k}{2}=\frac{k(k+1)}{2}$.
S: This is the formula for $k+1$ people. ∎
:::

## Explain it yourself

::: tell
Q: Explain induction with a ladder instead of dominoes. What is the base case, and what is the inductive step? What goes wrong if one of them is missing?
S: The base case: you can get onto the first rung.
S: The inductive step: from any rung you can reach the next one.
S: Without the base case you never get onto the ladder. Without the step you stay on the first rung.
:::
