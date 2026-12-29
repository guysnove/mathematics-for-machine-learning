---
title: Necessary and Sufficient
idea: Sufficient means "this is enough". Necessary means "without this, it can't happen".
needs: ["3.8"]
terms:
  sufficient: "p is sufficient for q if p alone guarantees q."
  necessary: "q is necessary for p if p can't be true without q."
  if and only if: "Both directions are true. Each one is necessary and sufficient for the other."
---
Do you need a ticket to fly? Yes. Is a ticket enough? No, you also need a passport or an ID, and you must be on time. A ticket is needed, but it is not enough. People mix up these two ideas all the time, also in newspapers and in science.

## Two questions

Look at two statements $p$ and $q$.

- Is $p$ **enough** for $q$? Then $p$ is **sufficient** for $q$.
- Is $q$ **needed** for $p$? Then $q$ is **necessary** for $p$.

A square is always a rectangle. So "it is a square" is sufficient for "it is a rectangle". And "it is a rectangle" is necessary for "it is a square".

::: rule One arrow, two readings
$p\Rightarrow q$ says two things at once: $p$ is sufficient for $q$, and $q$ is necessary for $p$.
:::

::: why why one arrow gives two readings
$p\Rightarrow q$ says: whenever $p$ is true, $q$ is true. So as soon as you know $p$, you can be sure of $q$. That is what "enough" means.

Now look at it from the other end. Suppose $q$ is false. Could $p$ still be true? No, because then $q$ would be true as well. So without $q$ there is no $p$. That is what "needed" means. You have just used the contrapositive from [[3.8]].
:::

## How to test

Look for cases that break it.

- Find a case with $p$ but without $q$. Then $p$ is not sufficient.
- Find a case with $q$ but without $p$. Then $p$ is not necessary.

::: sim nested
Hunt for counterexamples
Move n and fill the four boxes. If "p true, q false" stays empty, p may be sufficient. If "p false, q true" stays empty, p may be necessary. Try all four pairs.
:::

::: ask
Q: What is "$x=3$" for "$x^2=9$"?
A: [x] Sufficient, but not necessary :: Yes. $x=3$ is enough, but $x=-3$ works too.
A: [ ] Necessary, but not sufficient :: $x=-3$ also gives 9, so $x=3$ is not needed.
A: [ ] Both :: Find another number whose square is 9.
S: $3^2=9$, so it is enough. But $(-3)^2=9$ too, so it is not needed.
:::

## Both at once

Sometimes both directions are true. "$n$ is divisible by 6" and "$n$ is divisible by 2 and by 3" always go together. Then we say **if and only if** and write $\Leftrightarrow$.

The words "only if" give the necessary part. "You may drive only if you have a license" means: driving needs a license. It does not promise that a license is enough.

## In probability

If $A$ is sufficient for $B$, then every result in $A$ is also in $B$. As sets: $A\subseteq B$. So $P(A)\le P(B)$. "It is a 6" is sufficient for "it is even", and indeed $\frac{1}{6}\le\frac{1}{2}$.

## Worked examples

::: example Ends in 0
Q: Is "$n$ ends in 0" sufficient, necessary, or both for "$n$ is divisible by 5"?
S: Enough? A number that ends in 0 is $10k$ for some integer $k$. And $10k=5\times(2k)$, so 5 divides it. Yes.
S: Needed? 15 is divisible by 5 but does not end in 0. No.
A: Sufficient, but not necessary.
:::

::: example Even, or divisible by 4?
Q: Is "$n$ is even" sufficient or necessary for "$n$ is divisible by 4"?
S: Enough? 6 is even, but it is not divisible by 4. No.
S: Needed? If 4 divides $n$, then 2 divides $n$ too. So $n$ must be even. Yes.
A: Necessary, but not sufficient.
:::

::: example A sum of two numbers
Q: $a$ and $b$ are integers. Is "$a$ and $b$ are both odd" sufficient, necessary, or both for "$a+b$ is even"? And for "$a\times b$ is odd"?
S: Sum, enough? $3+5=8$, and it always works, because the two extra ones make a pair. Yes.
S: Sum, needed? $2+4=6$ is even too, but 2 and 4 are not odd. No.
S: Product, enough? Odd times odd is always odd. Yes.
S: Product, needed? If one of the numbers were even, the product would have the factor 2. So for an odd product both must be odd. Yes.
A: For the sum it is sufficient but not necessary. For the product it is both: "if and only if".
:::

## In machine learning

::: note
"Our model used a million examples, so it must be good." More data often helps. But it is not sufficient: a million examples from one city tell you little about the rest of the world. Ask which conditions are needed, and which are enough.
:::

## Practice

::: practice
Q: What is "it is a dog" for "it is a mammal"?
A: [x] Sufficient, but not necessary :: Yes. Every dog is a mammal, but a cat is one too.
A: [ ] Necessary, but not sufficient :: A mammal need not be a dog.
A: [ ] Both :: A whale is a mammal and not a dog.
S: Dog is enough for mammal. But there are mammals that are not dogs.

Q: What is "$x>0$" for "$x>5$"?
A: [ ] Sufficient, but not necessary :: $x=2$ is greater than 0 but not greater than 5.
A: [x] Necessary, but not sufficient :: Yes. A number above 5 is above 0, but not the other way round.
A: [ ] Neither :: Can a number be greater than 5 without being greater than 0?
S: Every number above 5 is also above 0, so it is needed. $x=2$ shows that it is not enough.

Q: What is "$x=2$" for "$2x+1=5$"?
A: [ ] Sufficient only :: Solve the equation. Is there another solution?
A: [ ] Necessary only :: Put 2 in: the equation is true, so it is enough.
A: [x] Both :: Yes. 2 is a solution, and it is the only one.
S: $2\times 2+1=5$, so it is enough. The equation has no other solution, so it is needed.

Q: "The alarm rings only if the door is opened." The alarm rings. What do you know?
A: [x] The door was opened. :: Yes. Without opening the door, the alarm can't ring.
A: [ ] Nothing about the door :: "Only if" tells you what is needed for the alarm.
A: [ ] The door was not opened. :: Then the alarm could not ring.
S: "Only if" says that opening the door is necessary. The alarm rings, so it must have happened.

Q: And now: the door is opened. Does the alarm ring for certain?
A: [ ] Yes :: The sentence does not say that opening the door is enough.
A: [x] No :: Right. Opening the door is needed, but perhaps not enough.
A: [ ] The alarm certainly does not ring :: It may ring. You just can't be certain.
S: "Only if" gives a necessary condition, not a sufficient one.

Q: $A$ is sufficient for $B$. Which one is certain?
A: [ ] $P(A)\ge P(B)$ :: Turn it around: $B$ contains all of $A$, and maybe more.
A: [x] $P(A)\le P(B)$ :: Yes. Every result in $A$ is also in $B$.
A: [ ] $P(A)=P(B)$ :: This can happen, for example if $A$ and $B$ are the same event. But it is not certain.
S: Whenever $A$ happens, $B$ happens too. So $B$ is at least as likely.
:::

## Common mistakes

::: mistakes
"You must be 18 to vote, so everyone who is 18 may vote." => Being 18 is needed. You may need more, such as being a citizen.
"Only if" means the same as "if". => "Only if" gives what is needed, "if" gives what is enough.
:::

## On your own

::: own
Q: Look at an integer $n$. "$n$ is divisible by 4 and by 6." What is this for "$n$ is divisible by 24"?
A: [ ] Sufficient, but not necessary :: Try 12. It is divisible by 4 and by 6, but not by 24.
A: [x] Necessary, but not sufficient :: Yes. Every multiple of 24 is divisible by 4 and by 6. But 12 shows that this is not enough.
A: [ ] Both :: It is not enough. 12 is a counterexample.
A: [ ] Neither :: If 24 divides $n$, then 4 and 6 divide $n$ too. So it is needed.
S: Enough? Look for a number that 4 and 6 divide, but 24 does not. The number 12 does it.
S: Needed? 24 is $4\times 6$. So every multiple of 24 is a multiple of 4 and of 6.
S: 4 and 6 share the factor 2. That is why you can't simply multiply them.
:::

## Explain it yourself

::: tell
Q: Explain "necessary" and "sufficient" with a cake. Is flour necessary for a cake? Is it sufficient?
S: Necessary means: without it, it does not work. There are cakes made with nuts instead of flour. So flour is not necessary for every cake. It is necessary only for a recipe that asks for it.
S: Sufficient means: it is enough. A bag of flour is not a cake, so flour is not sufficient.
S: Both tests look for a counterexample: a cake without flour, or flour without a cake.
:::
