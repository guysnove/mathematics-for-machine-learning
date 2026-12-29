---
title: "Complement: Everything Else"
idea: The complement is what is left outside, and it turns "at least one" into an easy question.
needs: ["3.3"]
terms:
  universal set: "Everything we are talking about at the moment, often written U."
  complement: "All elements of the universal set that are not in A."
  set difference: "The elements that are in A but not in B."
---
"Everyone except the winners gets a small prize." To know who that is, you must know two things: who the winners are, and who "everyone" is. The players? The whole city? "Everything else" makes sense only when you know what "everything" is.

## Outside the circle

The **universal set** $U$ is everything we are talking about. In probability it is the sample space. The **complement** of $A$ is everything in $U$ that is not in $A$. We write it $A^c$.

With $U=\{1,2,3,4,5,6\}$ and $A=\{2,4,6\}$, the complement is $A^c=\{1,3,5\}$. With $U=\{1,\dots,10\}$, the same $A$ has the complement $\{1,3,5,7,8,9,10\}$. So $U$ matters.

::: sim venn {"op":4,"A":[1,2],"B":[2,3],"U":6}
Not this, not that
Compare "not (A or B)" with "not (A and B)". Which one colors more of the picture? Choose "not A" too.
:::

The **set difference** $A\setminus B$ contains what is in $A$ but not in $B$. The order matters: $\{1,2,3\}\setminus\{3,4\}=\{1,2\}$, but $\{3,4\}\setminus\{1,2,3\}=\{4\}$.

## Turn "and" and "or" around

"It is not true that I like coffee or tea." So I don't like coffee, **and** I don't like tea. The "or" became an "and".

::: rule De Morgan's laws
Not (A or B) = not A **and** not B: $(A\cup B)^c=A^c\cap B^c$

Not (A and B) = not A **or** not B: $(A\cap B)^c=A^c\cup B^c$
:::

::: why why "or" becomes "and"
Take the first law and look at one element. When is it outside of $A\cup B$? The union contains everything that is in at least one of the two sets. So being outside means: not in $A$, and also not in $B$. That is $A^c\cap B^c$.

Now the second law. When is an element outside of $A\cap B$? To be inside, it must be in both. It fails as soon as one of them is missing. So it is not in $A$, or not in $B$, or in neither. That is $A^c\cup B^c$.
:::

::: ask
Q: What is the opposite of "it is cold and it rains"?
A: [ ] It is not cold and it does not rain. :: This says too much. On a warm rainy day the first sentence is also false.
A: [x] It is not cold, or it does not rain. :: Yes. One of the two is enough to make "cold and rain" false.
A: [ ] It is warm and it rains. :: This is only one of the possible cases.
S: "And" is false as soon as one part is false. So the opposite is "not cold or not raining".
:::

## At least one

Together, $A$ and $A^c$ are everything. So

$$P(A^c)=1-P(A)$$

This is very useful for "at least one", because its complement is simply "none". Toss three coins. The chance of at least one head is $1-\frac{1}{8}=\frac{7}{8}$, because only one of the 8 results has no head.

## Worked examples

::: example Two dice
Q: You roll two dice. What is the probability of at least one 6?
S: The complement is "no 6 at all".
S: No 6 two times: $\frac{5}{6}\times\frac{5}{6}=\frac{25}{36}$.
S: $1-\frac{25}{36}=\frac{11}{36}$
A: $\frac{11}{36}$, which is about 31%.
:::

::: example Even, but not divisible by 3
Q: $U=\{1,\dots,10\}$, $A$ is the even numbers and $B$ the multiples of 3. Find $A\setminus B$.
S: $A=\{2,4,6,8,10\}$ and $B=\{3,6,9\}$.
S: Take 6 out of $A$.
A: $\{2,4,8,10\}$.
:::

::: example At least two
Q: You toss a fair coin 4 times. What is the probability of at least 2 heads?
S: The complement of "at least 2" is "0 or 1".
S: No head: 1 result, $TTTT$. Exactly one head: the head can be at 4 places, so 4 results.
S: That is $1+4=5$ of $2^4=16$ results.
S: $1-\frac{5}{16}=\frac{11}{16}$
A: $\frac{11}{16}$, which is about 69%.
:::

%% 1-0.999**1000 ~ 0.63
%% 1-(5/6)**2 == 11/36

## In machine learning

::: note
How likely is it that at least one of 1,000 servers fails today, if each one fails with probability 0.001, independent of the others? Listing all cases is hopeless. The complement needs one line: $1-0.999^{1000}\approx 0.63$. Rare things become normal when you have many tries.
:::

## Practice

::: practice
Q: $U=\{1,2,3,4,5,6,7,8\}$ and $A=\{2,3,5,7\}$. Find $A^c$.
A: 1, 4, 6, 8 := sorted(FiniteSet(*range(1,9))-FiniteSet(2,3,5,7)) !set
H: Go through $U$ and leave out what is in $A$.
S: 1, 4, 6 and 8 are not in $A$.

Q: $U$ has 40 elements and $A$ has 12. How many does $A^c$ have?
A: 28 := 40-12
H: Everything is either inside or outside.
S: $40-12=28$

Q: $A=\{1,2,3,4\}$ and $B=\{3,4,5\}$. Find $B\setminus A$.
A: 5 := sorted(FiniteSet(3,4,5)-FiniteSet(1,2,3,4)) !set
H: Start with $B$. Take away what is also in $A$.
S: 3 and 4 are in $A$. Only 5 is left, so $B\setminus A=\{5\}$. This is a set with one element.

Q: The complement of the complement of $A$ is
A: [x] $A$ :: Yes. Outside of the outside is inside.
A: [ ] $U$ :: Then nothing would be outside $A$. But in general something is.
A: [ ] $\varnothing$ :: Only if $A$ is empty itself.
S: $A^c$ is everything outside $A$. What lies outside of that is $A$ again.

Q: You toss four coins. What is the probability of at least one tail?
A: 15/16 := 1-(1/2)^4
H: What is the complement?
S: No tail means four heads: $\frac{1}{16}$.
S: $1-\frac{1}{16}=\frac{15}{16}$

Q: "The student passed math and English." This sentence is false. Which is certain?
A: [ ] The student failed both. :: Maybe, but failing one of them is enough.
A: [x] The student failed math or English, or both. :: Yes. This is De Morgan's second law.
A: [ ] The student passed one of them. :: The student may have failed both.
S: Not (math and English) = not math or not English.
:::

## Common mistakes

::: mistakes
The complement of $\{2,4,6\}$ is "all odd numbers". => It depends on $U$. For a die it is $\{1,3,5\}$.
Not (A or B) is "not A or not B". => It is "not A **and** not B".
:::

## On your own

::: own
Q: How many times must you roll a die at least, so that the probability of at least one 6 is more than a half?
A: 4 := floor(log(2)/log(6/5))+1
S: The complement is "no 6". After $n$ rolls its probability is $\left(\frac{5}{6}\right)^n$. It must be less than a half.
S: $n=3$: $\frac{125}{216}\approx 0.579$. This is still too large.
S: $n=4$: $\frac{625}{1296}\approx 0.482$. Now it is less than a half.
S: So you need 4 rolls. Then "at least one 6" has about $1-0.482=0.518$.
:::

## Explain it yourself

::: tell
Q: Why is it often easier to work out "at least one" with the complement? Use an example.
S: "At least one" covers many cases: exactly one, exactly two, and so on.
S: Its complement is only one case: none.
S: So you work out the probability of none and take it away from 1. For example, with three coins: $1-\frac{1}{8}=\frac{7}{8}$.
:::
