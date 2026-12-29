---
title: Review
idea: Sets, logic and proofs are three views of the same ideas.
needs: ["3.5", "3.6", "3.9", "3.12", "3.13"]
---
"Or" is a union. "And" is an intersection. "Not" is a complement. "If, then" is a subset. Look back at the chapter with this list in mind, and you will see that you learned one idea in three languages.

## One idea, three languages

| Words | Sets | Probability |
|---|---|---|
| A or B | $A\cup B$ | $P(A)+P(B)-P(A\cap B)$ |
| A and B | $A\cap B$ | Multiply, if independent |
| not A | $A^c$ | $1-P(A)$ |
| if A, then B | $A\subseteq B$ | Then $P(A)\le P(B)$. (This alone does not prove "if A, then B".) |
| can't happen together | $A\cap B=\varnothing$ | Simply add |

::: sim pairs {"two":1}
Two events at once
Choose two events for two dice. Green cells belong to both. Check the rule for "or" by counting cells.
:::

## Four ways to prove

| Way | First line | Good for |
|---|---|---|
| Direct | Assume $p$ | Most claims |
| Contrapositive | Assume not $q$ | When $p$ gives you nothing to work with |
| Contradiction | Assume the claim is false | "There is no ..." |
| Induction | Check the smallest allowed $n$, often 1 | "For every natural number" |

And one way to disprove: a single counterexample.

::: rule Three habits
Say what "everything" is. Fill the overlap first. Write the opposite carefully before you use it.
:::

## Worked examples

::: example A café
Q: 100 guests: 60 order coffee, 45 order tea, 20 order both. How many order neither? What is the probability that a guest orders exactly one of the two?
S: At least one: $60+45-20=85$. Neither: $100-85=15$.
S: Only coffee: $60-20=40$. Only tea: $45-20=25$.
S: Exactly one: $40+25=65$.
A: 15 guests order neither, and the probability of exactly one is 0.65.
:::

::: example Why a set has $2^n$ subsets
Q: Prove by induction that a set with $n$ elements has $2^n$ subsets.
S: Base case: start with $n=0$. The empty set has one subset, itself. That is $2^0=1$.
S: Step: assume that a set with $k$ elements has $2^k$ subsets. Add one new element.
S: Every old subset can stay as it is, or take the new element. So there are $2^k+2^k=2\cdot 2^k=2^{k+1}$ subsets.
A: This is the claim for $k+1$. ∎
:::

::: example A test in a factory
Q: A machine makes parts. 6% have a scratch, 4% have the wrong size, and 1% have both. You take two parts, independent of each other. What is the probability that both are perfect?
S: A part has at least one fault: $0.06+0.04-0.01=0.09$.
S: The complement is a perfect part: $1-0.09=0.91$.
S: Two independent parts: multiply. $0.91\times 0.91=0.8281$.
A: About 0.83.
:::

## Mixed practice

::: practice
Q: $U=\{1,\dots,10\}$, $A$ is the even numbers, $B$ is the multiples of 3. Find $(A\cup B)^c$.
A: 1, 5, 7 := [q for q in range(1,11) if q%2 and q%3] !set
H: First list $A\cup B$.
S: $A\cup B=\{2,3,4,6,8,9,10\}$. What is left is 1, 5 and 7.

Q: $n(A)=40$, $n(B)=25$, $n(A\cup B)=55$. Find $n(A\cap B)$.
A: 10 := 40+25-55
H: By how much is $40+25$ too large?
S: $40+25-55=10$

Q: You roll two dice. What is the probability that the sum is 8 or that there is at least one 6? Give a fraction.
A: 7/18 := (5+11-2)/36 !simplest
H: Sum 8 has 5 cells, at least one 6 has 11. How many are in both?
S: $(2,6)$ and $(6,2)$ are in both: $5+11-2=14$.
S: $\frac{14}{36}=\frac{7}{18}$
W: 4/9 :: Two cells were counted twice.

Q: What is the negation of "there is a number $x$ with $x^2<0$"?
A: [ ] There is a number $x$ with $x^2\ge 0$. :: This does not deny the first sentence.
A: [x] For all numbers $x$, $x^2\ge 0$. :: Yes. Not (some are) = none are.
A: [ ] For all numbers $x$, $x^2>0$. :: Think of $x=0$.
S: "There is" becomes "for all", and $<$ becomes $\ge$.

Q: "If 4 divides $n$, then $n$ is even." Which one is also true?
A: [ ] If $n$ is even, then 4 divides $n$. :: Try $n=6$: it is even, but 4 does not divide it.
A: [x] If $n$ is odd, then 4 does not divide $n$. :: Yes. This is the contrapositive.
A: [ ] If 4 does not divide $n$, then $n$ is odd. :: Try $n=6$ again. It is even.
S: Only the contrapositive always goes together with the first statement.

Q: Prove $3+7+11+\dots+(4n-1)=n(2n+1)$ by induction.
H: The next number after $4k-1$ is $4k+3$.
S: Base case: 3 on the left, and $1\times 3=3$ on the right.
S: Step: $k(2k+1)+4k+3=2k^2+5k+3=(k+1)(2k+3)$. This is the claim for $k+1$. ∎
:::

%% expand((k+1)*(2*k+3)) == 2*k**2+5*k+3

## Common mistakes

::: mistakes
"Or" means one or the other, but not both. => In mathematics, both is allowed.
$(A\cap B)^c$ is $A^c\cap B^c$. => It is $A^c\cup B^c$.
:::

## On your own

::: own
Q: How many whole numbers from 1 to 100 are divisible neither by 2 nor by 5?
A: 40 := 100-(50+20-10)
S: Divisible by 2: 50 numbers. Divisible by 5: 20 numbers. By both, so by 10: 10 numbers.
S: At least one of the two: $50+20-10=60$.
S: Neither: $100-60=40$. These are the numbers that end in 1, 3, 7 or 9.
:::

## Explain it yourself

::: tell
Q: Choose one of the four ways to prove something. Explain how it works and when you would use it, with a small example of your own.
S: I said what the first line of the proof is.
S: I said why the last line really proves the claim.
S: My example has a clear claim, and each step follows from the one before.
:::
