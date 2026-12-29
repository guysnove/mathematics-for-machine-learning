---
title: Sets and Subsets
idea: A set is a collection of different things, and events in probability are sets.
needs: ["1.22", "1.2"]
terms:
  set: "A collection of different things. Order and repetition do not matter."
  element: "A thing that belongs to a set. We write 2 ∈ A."
  empty set: "The set with nothing in it, written ∅."
  subset: "A set whose elements all belong to another set. We write A ⊆ B."
  sample space: "The set of all possible results of an experiment."
---
Write down which days you exercised this week: Monday, Thursday, Monday again because of two sessions, Saturday. If the question is only "on which days?", then writing Monday twice adds nothing, and the order does not matter. You have just made a set.

## A collection of different things

A **set** is written with curly brackets:

$$A=\{1,2,3\}$$

The things inside are its **elements**. $2\in A$ says "2 is an element of $A$". $5\notin A$ says that 5 is not.

Order does not matter: $\{1,2,3\}$ and $\{3,1,2\}$ are the same set. Repeating does not matter either: $\{1,1,2\}$ is the same as $\{1,2\}$.

You can also describe a set by a rule. $\{x\mid x>3\}$ is read "all $x$ such that $x$ is greater than 3". The bar means "such that".

We write $n(A)$ for the number of elements of $A$. For $A=\{1,2,3\}$ it is 3. The **empty set** has no elements. Its sign is $\varnothing$, and $n(\varnothing)=0$. Careful: $\{0\}$ is not empty. It has one element, the number 0.

## A set inside another

$A$ is a **subset** of $B$ if every element of $A$ is also in $B$. We write $A\subseteq B$. So $\{2,4\}\subseteq\{1,2,3,4\}$, but $\{1,7\}$ is not a subset, because 7 is missing. One missing element is enough.

Every set is a subset of itself. And the empty set is a subset of every set: it has no element that could be missing.

::: sim subsets
In or out?
Go through all subsets with the second slider. Then add an element. How does the number of subsets change?
:::

::: rule How many subsets?
A set with $n$ elements has $2^n$ subsets, because each element is either in or out.
:::

::: why why the number doubles
Build a subset of $\{1,2,3\}$ step by step. Ask for the 1: in or out? That is 2 ways. For each of them ask for the 2: again 2 ways, so $2\times 2=4$. For each of these ask for the 3: $2\times 2\times 2=8$. Every new element doubles the number, because each old subset can stay as it is or take the new element.

Different answers always give different subsets, and every subset comes from one list of answers. So nothing is counted twice, and nothing is missing.
:::

::: ask
Q: How many subsets does a set with 6 elements have?
A: 64 := 2^6
H: Two choices for each element.
S: $2^6=64$
W: 12 :: Every new element doubles the number of subsets. It doesn't add 2.
W: 63 :: You left out the empty set, or the set itself.
:::

## Events are sets

Roll a die. The set of all possible results is the **sample space**: $S=\{1,2,3,4,5,6\}$. An event is a subset of it. "The number is even" is $\{2,4,6\}$. If all results are equally likely, then

$$P(A)=\frac{n(A)}{n(S)}=\frac{3}{6}=\frac{1}{2}$$

This makes probability very clear: list the set and count.

## Worked examples

::: example Letters of a word
Q: Write the set of letters of MISSISSIPPI. How many elements does it have?
S: Write each letter only once: M, I, S, P.
A: $\{M,I,S,P\}$, with 4 elements.
:::

::: example Two coins
Q: You toss two fair coins, and neither one changes the other. Write the sample space and the event "at least one head". What is its probability?
S: Sample space: $\{HH,HT,TH,TT\}$, with 4 results.
S: At least one head: $\{HH,HT,TH\}$, with 3 results.
A: The probability is $\frac{3}{4}$.
:::

::: example Subsets with a condition
Q: How many subsets of $\{1,2,3,4,5\}$ contain the 1? How many contain at least one even number?
S: The set has 5 elements. If the 1 must be in, you decide only about the other 4: $2^4=16$ subsets.
S: "At least one even number" is easier backwards. First count the subsets without any even number.
S: Then only 1, 3 and 5 are left to choose from: $2^3=8$ subsets.
S: All subsets are $2^5=32$. So $32-8=24$ have at least one even number.
A: 16 subsets contain the 1, and 24 contain at least one even number.
:::

## In machine learning

::: note
A data set for spam detection is split into a training set and a test set. No email may be in both. Otherwise the model could simply remember the answer. The language of sets lets you say this in one line, and test it in one line of code.
:::

## Practice

::: practice
Q: How many elements does $\{2,4,4,6,2\}$ have?
A: 3 := len({2,4,6})
H: Repeating does not count.
S: The set is $\{2,4,6\}$.
W: 5 :: You counted repeated elements. In a set, each one counts once.

Q: List the natural numbers $x$ with $x<5$.
A: 1, 2, 3, 4 := [1,2,3,4] !set
H: In this book the natural numbers start at 1.
S: 5 is not less than 5. So the set is $\{1,2,3,4\}$.

Q: Which statement is true for $A=\{1,2,3\}$?
A: [ ] $2\subseteq A$ :: 2 is a number, not a set. It can be an element.
A: [x] $\{2\}\subseteq A$ :: Yes. $\{2\}$ is a set, and its only element belongs to $A$.
A: [ ] $\{2\}\in A$ :: The elements of $A$ are numbers. The set $\{2\}$ is not one of them.
S: Elements belong with $\in$, sets inside sets belong with $\subseteq$.

Q: Which set is empty?
A: [ ] $\{0\}$ :: It has one element, the number 0.
A: [ ] The even prime numbers :: 2 is even and prime.
A: [x] The months with 32 days :: Yes. There is no such month.
S: A set is empty if nothing fits its rule. No month has 32 days.

Q: You toss a coin three times. How many results are in the sample space?
A: 8 := 2^3
H: Two possibilities for each toss.
S: $2\times 2\times 2=8$

Q: And how many of them have exactly two heads?
A: 3 := binomial(3,2)
H: Where can the one tail be?
S: HHT, HTH and THH.
:::

## Common mistakes

::: mistakes
$\{1,1,2\}$ has three elements. => It is the same as $\{1,2\}$, with two elements.
$\{0\}$ is the empty set. => It contains the number 0.
$\{a,b\}$ has 2 subsets. => It has 4: the empty set, $\{a\}$, $\{b\}$ and $\{a,b\}$.
:::

## On your own

::: own
Q: A set $B$ has 4 elements more than a set $A$. How many times as many subsets does $B$ have?
A: 16 := 2^4
S: Every new element doubles the number of subsets.
S: Four new elements double it four times: $2\times 2\times 2\times 2=16$.
S: Check with an example: 1 element gives 2 subsets, and 5 elements give 32. And $32\div 2=16$.
:::

## Explain it yourself

::: tell
Q: What is the difference between $\varnothing$, $\{0\}$ and 0? Explain it with bags.
S: $\varnothing$ is an empty bag. It has no element.
S: $\{0\}$ is a bag with one thing in it, the number 0. So it has one element.
S: 0 is not a bag at all. It is a number.
:::
