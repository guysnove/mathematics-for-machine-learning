---
title: Logical Statements
idea: Every statement is true or false, and "if, then" breaks in only one case.
needs: ["3.4"]
terms:
  statement: "A sentence that is either true or false."
  negation: "The opposite statement. It is true exactly when the first one is false."
  conditional: "A statement of the form: if p, then q."
  converse: "The conditional turned around: if q, then p."
  contrapositive: "If not q, then not p. It always says the same as: if p, then q."
  counterexample: "One case that shows that an 'always' statement is false."
---
Your friend promises: "If it rains, I will drive you home." The sun shines, and your friend does not drive you. Was the promise broken? No. It said nothing about sunny days. This small insight is the heart of logic.

## True or false

A **statement** is a sentence that is true or false. "7 is a prime number" is a true statement. "10 is less than 4" is a false one. "Is it late?" and "Close the door" are not statements.

The **negation** of a statement is its opposite. For a fixed number $x$, the negation of "$x>3$" is "$x\le 3$". Don't forget the case $x=3$.

Statements join with "and" and "or", and they work exactly like the sets in this chapter. "And" is true only if both parts are true. "Or" is true if at least one part is true.

## If, then

"If $p$, then $q$" is a **conditional**. In signs: $p\Rightarrow q$.

::: sim truth
When is the promise broken?
p is "it rains". q is "the street is wet". Try all four cases. In which one is "if p then q" false? Which other line always agrees with it?
:::

::: rule The only broken case
$p\Rightarrow q$ is false only when $p$ is true and $q$ is false.
:::

If $p$ is false, the promise is not broken, so the conditional counts as true.

## Turn it around, but carefully

Take "if a number is divisible by 4, then it is even". This is true.

- The **converse** turns it around: "if a number is even, then it is divisible by 4". This is false. Think of 6.
- The **contrapositive** turns it around and negates both parts: "if a number is not even, then it is not divisible by 4". This is true.

A conditional and its contrapositive always say the same thing. A conditional and its converse are two different claims. One can be true while the other one is false.

::: why why the contrapositive says the same
A conditional is broken only in one case. For "if $p$, then $q$" this is the case: $p$ is true and $q$ is false.

Now look at "if not $q$, then not $p$". It is broken if its first part is true and its second part is false. So "not $q$" is true, which means that $q$ is false. And "not $p$" is false, which means that $p$ is true. That is exactly the same case. Both sentences are broken together and kept together, so they say the same thing.

The converse "if $q$, then $p$" is broken when $q$ is true and $p$ is false. That is a different case.
:::

::: ask
Q: "If you live in Paris, you live in France." Which sentence says the same?
A: [ ] If you live in France, you live in Paris. :: This is the converse. You could live in Lyon.
A: [ ] If you don't live in Paris, you don't live in France. :: Again, think of someone in Lyon.
A: [x] If you don't live in France, you don't live in Paris. :: Yes. This is the contrapositive.
S: Turn it around and negate both parts: not France, so not Paris.
:::

## All and some

"For all $x$" is written $\forall x$. "There is an $x$" is written $\exists x$.

What is the opposite of "all swans are white"? It is not "no swan is white". It is "some swan is not white". One black swan is enough. Such a case is a **counterexample**.

::: rule Turn "all" and "some" around
Not (all are) = some are not.

Not (some are) = none are.
:::

## Worked examples

::: example Negate a promise
Q: What is the negation of "if you study, you pass"?
S: A conditional is false only in one case: the first part is true and the second is false.
A: "You study, and you do not pass."
:::

::: example Is it always so?
Q: Is $x^2>x$ true for every real number $x$?
S: Test some numbers: $3^2=9>3$. That works, but it proves nothing.
S: Try a number between 0 and 1: $0.5^2=0.25<0.5$.
A: No. $x=0.5$ is a counterexample.
:::

::: example Four cards
Q: Every card has a letter on one side and a number on the other side. Somebody claims: "If there is an E on one side, then there is an even number on the other side." On the table you see E, K, 4 and 7. Which cards must you turn over to test the claim?
S: The claim is broken only by a card with an E and an odd number.
S: The E could have an odd number on its back. Turn it over.
S: The K can't break the claim. The 4 can't break it either: whatever letter is on its back, the number is even.
S: The 7 is odd. If an E is on its back, the claim is broken. Turn it over.
A: The E and the 7. Most people choose the E and the 4, which mixes up a claim and its converse.
:::

## In machine learning

::: note
"Every photo with a cat contains the word cat in its file name." A model may learn such a rule from your data. One counterexample shows that the rule is false in general. Good testing also means looking for counterexamples.
:::

## Practice

::: practice
Q: Which one is a statement?
A: [ ] Is it raining? :: A question is neither true nor false.
A: [x] 12 is an odd number. :: Yes. It is a false statement, but it is a statement.
A: [ ] $x+2=5$ :: This depends on $x$. Without knowing $x$ you can't say true or false.
S: You must be able to say true or false. "12 is odd" is false.

Q: $p$ is true and $q$ is false. Which one is true?
A: [ ] $p$ and $q$ :: Both would have to be true.
A: [x] $p$ or $q$ :: Yes. One true part is enough.
A: [ ] $p\Rightarrow q$ :: This is exactly the case that breaks a conditional.
S: "And" needs both, "or" needs one. The conditional is false when $p$ is true and $q$ is false.

Q: What is the negation of "every bus in the city is electric"?
A: [ ] No bus in the city is electric. :: This says too much. One bus is enough.
A: [x] Some bus in the city is not electric. :: Yes. One such bus makes the sentence false.
A: [ ] Some bus in the city is electric. :: This can be true together with the first sentence.
S: Not (all are) = some are not.

Q: What is the negation of $x\ge 5$?
A: [ ] $x\le 5$ :: 5 would be in both.
A: [x] $x<5$ :: Yes. All numbers that are not at least 5.
A: [ ] $x>5$ :: These numbers fit $x\ge 5$ too.
S: 5 itself fits $x\ge 5$, so it may not be in the negation.

Q: "If 2 is greater than 3, then I am a king." Is this conditional true in logic?
A: [x] Yes, because the first part is false :: Right. A conditional with a false first part is never broken.
A: [ ] No, because the first part is false :: Look at the rule. Only true and then false breaks it.
A: [ ] You can't say :: You can. The first part is false, and that is enough.
S: The only broken case is "first part true, second part false". Here the first part is false.

Q: Which integer is a counterexample to "$n^2>n$ for every integer $n$"? There are two. Type one of them.
A: 1|0 := 1|0 !any
H: Try very small numbers.
S: $1^2=1$, and 1 is not greater than 1. The number 0 works as well.
:::

## Common mistakes

::: mistakes
"If it rains, the street is wet. The street is wet, so it rained." => Someone may have washed the street. This uses the converse.
The opposite of "all" is "none". => It is "not all", so "some are not".
:::

## On your own

::: own
Q: Three people stand in front of you. One of them always lies, and two always tell the truth. Ana says: "Ben is the liar." Ben says: "Cleo is the liar." Cleo says: "Ben is the liar." Who is the liar?
A: [ ] Ana :: Then Cleo tells the truth, and Ben would be the liar too. That makes two liars.
A: [x] Ben :: Yes. Then Ana and Cleo tell the truth, and Ben's sentence is false. Everything fits.
A: [ ] Cleo :: Then Ana tells the truth and says that Ben is the liar. That makes two liars.
S: Test each case, and look for something that does not fit.
S: If Ana lies, then Cleo is honest. But Cleo says that Ben lies. That does not fit, because there is only one liar.
S: If Cleo lies, then Ana is honest, and she says that Ben lies. That does not fit either.
S: If Ben lies, then Ana and Cleo are honest, and both say so. This fits.
:::

## Explain it yourself

::: tell
Q: A friend says: "Every square is a rectangle. This shape is a rectangle, so it is a square." Explain the mistake, and name it.
S: The first sentence is true. It says something about all squares.
S: But it does not say that every rectangle is a square.
S: Your friend used the converse: "if it is a rectangle, it is a square". A converse does not follow from the first sentence. A rectangle with the sides 2 and 3 is a counterexample.
:::
