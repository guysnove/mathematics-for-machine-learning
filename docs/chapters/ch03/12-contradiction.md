---
title: Proof by Contradiction
idea: Assume the opposite. If it leads to nonsense, the opposite must be false.
needs: ["3.11", "1.20"]
terms:
  proof by contradiction: "Assume that the claim is false and show that this leads to something impossible."
  contradiction: "Something that can't be true, such as a number that is even and odd."
---
"If my keys were still in the car, it would have beeped when I closed the door. There was no beep. So the keys are not in the car." You think like this every day. You try the opposite, and it does not fit.

## The method

A **proof by contradiction** has three steps:

1. Assume that the claim is **false**.
2. Reason carefully until you reach something impossible, a **contradiction**.
3. So the assumption was wrong, and the claim is true.

::: why why this method is allowed
A statement is either true or false. There is nothing in between. So there are only two possibilities: the claim is true, or its opposite is true. You start with the opposite and take only safe steps. From something true, safe steps lead only to true things. If you arrive at something impossible, the start can't have been true. So the opposite is false, and only one possibility is left: the claim is true.
:::

This works well for claims of the form "there is no ...".

::: sim smaller
Is there a smallest positive number?
Name the smallest positive number that you can. Then let the book answer. Can you ever win?
:::

**Claim.** There is no smallest positive real number.

**Proof.** Assume that there is one, and call it $r$. Then $\frac{r}{2}$ is also positive, and it is smaller than $r$. But $r$ was the smallest. This is a contradiction, so there is no smallest positive number. ∎

## The most famous one

In [[1.4]] you read that $\sqrt{2}$ is not a fraction. Now you can prove it. The proof is more than 2,000 years old.

**Claim.** $\sqrt{2}$ is irrational.

**Proof.** Assume that $\sqrt{2}=\frac{p}{q}$ for integers $p$ and $q$ (with $q$ not 0), in simplest form.

- Square both sides: $p^2=2q^2$. So $p^2$ is even, and then $p$ is even (see [[3.11]]). Write $p=2k$.
- Put it in: $4k^2=2q^2$, so $q^2=2k^2$. So $q^2$ is even, and $q$ is even too.
- Now 2 divides both $p$ and $q$. But the fraction was in simplest form. Contradiction!

So $\sqrt{2}$ is not a fraction. ∎

::: rule Before you start
Write the opposite of the claim exactly. Use what you learned about "all" and "some" in [[3.8]].
:::

::: ask
Q: You want to prove "there is no largest even number". What do you assume?
A: [ ] There is no largest even number. :: This is the claim itself.
A: [x] There is a largest even number. :: Yes. Call it $N$. Then look at $N+2$.
A: [ ] All numbers are even. :: This is not the opposite of the claim.
S: Assume the opposite: there is a largest one, $N$. But $N+2$ is even and larger. Contradiction.
:::

## A real contradiction, or just a mistake?

If you make a calculation error, you also get nonsense. A famous trick "proves" that 2 equals 1 by dividing by $x-1$ when $x=1$. That is dividing by 0. So check every step before you celebrate.

## Worked examples

::: example Letters and boxes
Q: You put 5 letters into 4 boxes. Prove that some box has at least 2 letters.
S: Assume the opposite: every box has at most 1 letter.
S: Then there are at most $4\times 1=4$ letters.
S: But there are 5. Contradiction.
A: So some box has at least 2 letters. ∎ This simple idea is called the pigeonhole principle.
:::

::: example Five numbers
Q: Five numbers have the sum 100. Prove that at least one of them is 20 or more.
S: Assume the opposite: all five are less than 20.
S: Then their sum is less than $5\times 20=100$.
S: But the sum is 100. Contradiction.
A: So at least one is 20 or more. ∎
:::

::: example Rational plus irrational
Q: Prove that $\sqrt{2}+3$ is irrational. You may use that $\sqrt{2}$ is irrational.
S: Assume the opposite: $\sqrt{2}+3=\frac{p}{q}$ for integers $p$ and $q$, with $q$ not 0.
S: Take away 3 on both sides: $\sqrt{2}=\frac{p}{q}-3=\frac{p-3q}{q}$.
S: $p-3q$ and $q$ are integers, so $\sqrt{2}$ would be a rational number.
S: But $\sqrt{2}$ is irrational. Contradiction.
A: So $\sqrt{2}+3$ is irrational. ∎
:::

## In machine learning

::: note
Some limits of machine learning are proved like this. One example: no learning method can be the best one for every possible problem. This result is called the "no free lunch" theorem. (Its exact form compares the methods over all possible problems together.) It tells you to compare several models on your own data.
:::

## Practice

::: practice
Q: You want to prove that $\sqrt{3}$ is irrational by contradiction. What is the first line?
A: [ ] $\sqrt{3}$ is irrational. :: This is what you want to prove.
A: [x] Assume that $\sqrt{3}$ is rational. :: Yes. So it is a fraction in simplest form.
A: [ ] $\sqrt{3}\approx 1.732$ :: A rounded number proves nothing.
S: Assume the opposite of the claim.

Q: How many people do you need to be sure that two of them have a birthday in the same month?
A: 13 := 12+1
H: How many "boxes" are there?
S: With 12 people, each could have a different month. The 13th must share one.
W: 24 :: Fewer are enough. Think of 12 boxes.

Q: A drawer has black, white and red socks. It is dark. How many socks must you take to be sure of a pair of one color?
A: 4 := 3+1
H: What is the worst luck you can have with 3 socks?
S: Three socks can all be different. The fourth one must match one of them.
W: 6 :: You need fewer. There are only three colors.
W: 2 :: Two socks can have different colors.

Q: Prove: there is no largest odd number.
H: Assume that there is one. Which odd number is larger?
S: Assume that $N$ is the largest odd number.
S: $N+2$ is also odd, and it is larger than $N$. Contradiction. ∎

Q: Prove: if $a+b\ge 20$, then $a\ge 10$ or $b\ge 10$.
H: What is the opposite of "$a\ge 10$ or $b\ge 10$"?
S: Assume the opposite: $a<10$ and $b<10$.
S: Then $a+b<20$. But we know $a+b\ge 20$. Contradiction. ∎

Q: Someone divides both sides of $x^2-x=0$ by $x$, and gets a contradiction for $x=0$. What happened?
A: [ ] The proof is complete. :: Look at the step once more. What is $x$?
A: [x] Dividing by 0 is a mistake, not a contradiction. :: Yes. For $x=0$ this step is forbidden.
A: [ ] The equation has no solution. :: $x=0$ and $x=1$ are both solutions.
S: You may not divide by $x$ when $x$ can be 0.
:::

## Common mistakes

::: mistakes
Assuming the claim instead of its opposite. => To prove "irrational", assume "rational".
Taking a calculation error for a contradiction. => Check every step, and look for a hidden division by 0.
:::

## On your own

::: own
Q: 13 people are in a room. Some of them shake hands, and nobody shakes hands with the same person twice. Prove that at least two people have shaken the same number of hands. (Assume that everybody has shaken at least one hand.)
S: Assume the opposite: all 13 people have different numbers.
S: Everybody has shaken at least 1 hand, and at most 12, because there are only 12 other people.
S: So only the 12 numbers from 1 to 12 are possible. 13 people can't have 13 different numbers from a list of 12.
S: This is a contradiction. So at least two people have the same number. ∎
:::

## Explain it yourself

::: tell
Q: Explain a proof by contradiction to a friend who has never heard of it. Use an example from your own life.
S: You assume that the opposite of what you want to show is true.
S: Then you follow this thought until something impossible comes out.
S: So the opposite was wrong. An example such as the keys: if they were in the car, it would have beeped.
:::
