---
title: Direct Proofs
idea: Start from what you know and walk straight to the goal, in cases if you must.
needs: ["3.10", "3.7"]
terms:
  direct proof: "A proof that starts with what is given and goes step by step to the claim."
  proof by cases: "A proof that cuts all possibilities into cases and shows the claim in each one."
  proof by contrapositive: "To prove 'if p then q', prove 'if not q then not p' instead."
---
You want to go from your home to the station. The simplest way is to start at home and walk. A direct proof does the same. But sometimes the street splits, and sometimes it is easier to start at the other end.

## Walk straight

A **direct proof** of "if $p$, then $q$" has three parts. Assume $p$. Write it with a definition. Calculate until $q$ appears.

**Claim.** If $n$ is odd, then $n^2$ is odd.

**Proof.** Let $n=2k+1$. Then $n^2=4k^2+4k+1=2(2k^2+2k)+1$. This is 2 times an integer, plus 1. So $n^2$ is odd. ∎

::: sim oddeven
Partners
Every number is drawn in pairs of dots. An odd number has one dot without a partner. Try odd plus odd, then odd plus even.
:::

## When the street splits

Sometimes one calculation can't cover everything. Then cut the possibilities into cases. This is a **proof by cases**. Together, the cases must cover everything, like the parts of a partition in [[3.7]]. Nothing may be missing.

**Claim.** $n(n+1)$ is always even.

**Proof.** Every integer is even or odd.

*Case 1:* $n$ is even, $n=2k$. Then $n(n+1)=2\cdot k(2k+1)$, which is even.

*Case 2:* $n$ is odd, $n=2k+1$. Then $n+1=2k+2=2(k+1)$, so the product has the factor 2 and is even. ∎

::: why why all cases together are enough
You want a claim for every integer. The even numbers and the odd numbers are a partition: each integer is in exactly one of the two groups. So whichever integer somebody gives you, one of your two cases talks about it. In this case you have a complete proof. So the claim is true for this integer, and for any other one.

If you forget a case, the proof has a hole. The claim could then be false exactly there.
:::

## Start at the other end

From [[3.8]] you know that "if $p$, then $q$" says the same as "if not $q$, then not $p$". So you may prove the second one. This is a **proof by contrapositive**.

**Claim.** If $n^2$ is even, then $n$ is even.

Starting from $n^2=2k$ is hard: how do you get to $n$? The contrapositive is "if $n$ is odd, then $n^2$ is odd". We have already proved that. So the claim is true. ∎

::: rule Which way?
Try the direct way first. If the start gives you nothing to calculate with, try the contrapositive.
:::

::: ask
Q: What is the contrapositive of "if $5n$ is even, then $n$ is even"?
A: [ ] If $n$ is even, then $5n$ is even. :: This is the converse.
A: [x] If $n$ is odd, then $5n$ is odd. :: Yes. Turned around, and both parts negated.
A: [ ] If $5n$ is odd, then $n$ is odd. :: Both parts are negated, but it is not turned around.
S: Not even means odd. Turn it around: $n$ odd, so $5n$ odd.
:::

## Both directions

For "if and only if" you need two proofs, one for each direction.

## Worked examples

::: example Always at least zero
Q: Prove that $x^2-6x+9$ is never negative.
S: Try to write it as a square: $(x-3)^2=x^2-6x+9$.
S: The square of a real number is never negative.
A: So $x^2-6x+9\ge 0$ for every $x$. ∎
:::

::: example Odd times odd
Q: Prove that odd times odd is odd.
S: Let $a=2m+1$ and $b=2n+1$.
S: $ab=4mn+2m+2n+1$
S: $=2(2mn+m+n)+1$
A: This is 2 times an integer, plus 1. So $ab$ is odd. ∎
:::

::: example The remainder of a square
Q: Prove: when you divide a square number by 4, the remainder is always 0 or 1.
S: Every integer is even or odd, so use two cases.
S: Case 1: $n=2k$. Then $n^2=4k^2$. The remainder is 0.
S: Case 2: $n=2k+1$. Then $n^2=4k^2+4k+1=4(k^2+k)+1$. The remainder is 1.
A: The two cases cover all integers, so the remainder is always 0 or 1. ∎ For example, 1,003 can't be a square, because its remainder is 3.
:::

%% expand((x-3)**2) == x**2-6*x+9
%% expand((2*m+1)*(2*n+1)) == expand(2*(2*m*n+m+n)+1)
%% factor(n**2+n) == n*(n+1)

## In machine learning

::: note
A small proof you will need soon: a square is never negative. So $(x-3)^2\ge 0$ for every $x$, and it is 0 only at $x=3$. This is how you show that a curve has its lowest point at 3, without testing any other number.
:::

## Practice

::: practice
Q: Prove: if $n$ is even, then $n^3$ is even.
H: Start with $n=2k$.
S: $n^3=(2k)^3=8k^3=2(4k^3)$
S: $4k^3$ is an integer, so $n^3$ is even. ∎

Q: Which cases do you need for a claim about $|x|$ for all real $x$?
A: [ ] $x>0$ and $x<0$ :: The number 0 is missing.
A: [x] $x\ge 0$ and $x<0$ :: Yes. Every real number is in exactly one case.
A: [ ] $x=1$ and $x=-1$ :: These are two examples, not all numbers.
S: The cases must cover every number. 0 belongs to one of them.

Q: Prove: if $x>3$, then $2x-1>5$.
H: Do the same on both sides of $x>3$.
S: Multiply by 2, a positive number: $2x>6$.
S: Take away 1: $2x-1>5$. ∎

Q: You want to prove "if $p$, then $q$". Which start is wrong?
A: [ ] Assume $p$. :: This is the direct way.
A: [ ] Assume not $q$. :: This is the start of the contrapositive.
A: [x] Assume $q$. :: Right, this is wrong. You would assume what you want to prove.
S: From $q$ to $p$ you would prove the converse, which is another statement.

Q: Is $n^2+3n$ always even? Give a proof.
H: $n^2+3n=n(n+3)$. What happens when $n$ is odd?
S: If $n$ is even, the factor $n$ is even, so the product is even.
S: If $n$ is odd, then $n+3$ is even (odd plus odd), so the product is even.
S: These are all cases. ∎
:::

## Common mistakes

::: mistakes
Assuming the claim in the first line. => Start with what is given, and end with the claim.
Proving only the case "$n$ is even". => Odd numbers need a proof too.
Proving "if $q$, then $p$". => This is the converse. It may be false even if the claim is true.
:::

## On your own

::: own
Q: Prove: if $n$ is odd, then $n^2-1$ is divisible by 8. (Test it first: $3^2-1=8$, $5^2-1=24$, $7^2-1=48$.)
S: Let $n=2k+1$. Then $n^2-1=4k^2+4k=4k(k+1)$.
S: $k$ and $k+1$ are integers in a row, so one of them is even. You know this from the proof of "$n(n+1)$ is always even". So $k(k+1)=2m$ for some integer $m$.
S: Then $n^2-1=4\times 2m=8m$. So 8 divides it. ∎
:::

## Explain it yourself

::: tell
Q: When do you use the contrapositive instead of a direct proof? Explain it with "if $n^2$ is even, then $n$ is even".
S: The direct way starts with $n^2=2k$, and from there it is hard to get to $n$.
S: The contrapositive starts with "$n$ is odd". So you can write $n=2k+1$ and calculate.
S: Both say the same thing, so a proof of one is a proof of the other.
:::
