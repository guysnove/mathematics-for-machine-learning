---
title: Counting with Venn Diagrams
idea: Fill the middle first, and never count anyone twice.
needs: ["3.4"]
terms:
  Venn diagram: "A picture of sets as circles that overlap."
  mutually exclusive: "Events that can't happen together. Their intersection is empty."
---
In a class, 18 students learn French and 12 learn Spanish. How many learn a language? If you say 30, you may be wrong: 5 of them learn both, and you counted them twice.

## Four areas

A **Venn diagram** shows sets as circles. Two circles make four areas: only $A$, both, only $B$, and neither. Every element lies in exactly one of them. This is why the picture is so good for counting.

::: sim venncount
60 people on a train
35 have a phone case, 22 have headphones, and 12 have both. Look at the four areas. Then make the overlap 0 and as large as possible.
:::

It helps to fill the **middle first**, if you know it. The 35 people in $A$ include the 12 in the middle. So only $35-12=23$ are in $A$ alone.

::: rule Size of a union
$$n(A\cup B)=n(A)+n(B)-n(A\cap B)$$

Add both, then take away what you counted twice.
:::

::: why why you take the middle away
Give the areas names. Let $x$ be the number in $A$ only, $m$ the number in the middle, and $y$ the number in $B$ only. Then

$$n(A)=x+m\qquad n(B)=y+m$$

Add them: $n(A)+n(B)=x+y+2m$. But the union has $x+m+y$ elements. The middle is there one time too often. Take $m$ away once, and it is right.
:::

For the languages: $18+12-5=25$ students.

::: ask
Q: 30 students: 17 play an instrument, 11 sing, 6 do both. How many do neither?
A: 8 := 30-(17+11-6)
H: First find how many do at least one.
S: At least one: $17+11-6=22$.
S: Neither: $30-22=8$.
W: 2 :: You took away 28. But 6 students were counted twice.
:::

## The same rule for probability

$$P(A\cup B)=P(A)+P(B)-P(A\cap B)$$

You draw one card from 52. What is the chance of a heart or a king? There are 13 hearts and 4 kings, and the king of hearts is both: $\frac{13}{52}+\frac{4}{52}-\frac{1}{52}=\frac{16}{52}=\frac{4}{13}$.

If two events can't happen together, they are **mutually exclusive**. Then the last part is 0, and you may simply add.

## Go backwards

50 people buy tickets. 30 used the website, 28 have a printed ticket, 6 have neither. How many have both? At least one: $50-6=44$. If $x$ people have both, then $30+28-x=44$, so $x=14$.

## Worked examples

::: example Pets
Q: 40% of families have a dog, 30% have a cat, and 10% have both. What is the probability that a family has a dog or a cat?
S: $0.4+0.3-0.1=0.6$
A: 0.6, which is 60%.
:::

::: example Exactly one
Q: 35 people have a phone case, 22 have headphones, 12 have both. How many have exactly one of the two?
S: Only the case: $35-12=23$.
S: Only headphones: $22-12=10$.
S: $23+10=33$
A: 33 people.
:::

::: example Three languages
Q: Of 100 tourists, 60 speak English, 40 speak Spanish and 30 speak French. 20 speak English and Spanish, 15 speak English and French, 10 speak Spanish and French, and 5 speak all three. How many speak none of the three?
S: Add all: $60+40+30=130$. People with two languages were counted twice.
S: Take the pairs away: $130-20-15-10=85$.
S: Look at those who speak all three. They were counted 3 times and then taken away 3 times. So add them once: $85+5=90$.
S: None: $100-90=10$.
A: 10 tourists.
:::

## In machine learning

::: note
Two models try to find sick patients. Model A finds 80 of them, model B finds 75, and 70 are found by both. Together they find $80+75-70=85$. Adding a second model helped only a little, because the two find almost the same patients. Teams of models work best when each one finds what the others miss.
:::

## Practice

::: practice
Q: $n(A)=14$, $n(B)=9$, $n(A\cap B)=4$. Find $n(A\cup B)$.
A: 19 := 14+9-4
H: Add, then take away the overlap once.
S: $14+9-4=19$
W: 23 :: The 4 shared elements were counted twice.

Q: The same numbers: 14 in $A$, 9 in $B$, 4 in both. How many are only in $A$?
A: 10 := 14-4
H: The 14 include the middle.
S: $14-4=10$

Q: $n(A\cup B)=40$, $n(A)=25$, $n(B)=22$. How many are in both?
A: 7 := 25+22-40
H: By how much is the sum too large?
S: $25+22=47$, and this is 7 more than 40.

Q: You draw one card from 52. Half of the cards are red, and there are 4 queens, 2 of them red. What is the probability of a red card or a queen? Give a fraction.
A: 7/13 := (26+4-2)/52 !simplest
H: How many cards are red or queens?
S: $26+4-2=28$, and $\frac{28}{52}=\frac{7}{13}$.
W: 15/26 :: The 2 red queens were counted twice.

Q: Two events are mutually exclusive. $P(A)=0.5$ and $P(B)=0.3$. Find $P(A\cup B)$.
A: 0.8 := 0.5+0.3
H: What is $P(A\cap B)$ here?
S: The overlap is 0, so $0.5+0.3=0.8$.

Q: You know the sizes of $A$, of $B$ and of the overlap. Which area of the Venn diagram can you fill without any calculation?
A: [ ] Only $A$ :: The number for $A$ includes the middle. First take the overlap away.
A: [x] The middle :: Yes. It is the overlap, and that number is given. For the outer parts you must subtract it first.
A: [ ] Neither :: For this you must first know how many are in at least one circle.
S: "18 learn French" includes those who learn both. If 5 learn both, then $18-5=13$ learn only French. That is why it helps to write down the overlap first.
:::

## Common mistakes

::: mistakes
"18 learn French" goes into the area "only French". => Subtract the middle first.
The probability of a heart or a king is $\frac{17}{52}$. => The king of hearts counts once: $\frac{16}{52}$.
Forgetting the people outside both circles. => Read whether the question is about everybody.
:::

## On your own

::: own
Q: $P(A)=0.7$ and $P(B)=0.6$. How small can $P(A\cap B)$ be at least? And how large can it be at most?
A: smallest || 0.3 := 0.7+0.6-1
A: largest || 0.6 := 0.6
S: $P(A\cap B)=P(A)+P(B)-P(A\cup B)=1.3-P(A\cup B)$.
S: The union can have a probability of at most 1. Then the middle is $1.3-1=0.3$. It can't be smaller.
S: The middle is a part of $B$, so it is at most 0.6. This happens if $B$ lies completely inside $A$.
:::

## Explain it yourself

::: tell
Q: 20 of 30 students like pizza, and 15 like pasta. Your friend says: "That can't be. That is 35 students." Explain what happened.
S: Some students like both. They are counted in the 20 and in the 15.
S: So the sum of 35 counts them two times.
S: At least 5 students must like both, because there are only 30 students.
:::
