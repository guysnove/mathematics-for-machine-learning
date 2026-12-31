---
title: A First Look at Probability
idea: A probability is a fraction between 0 and 1 that says how likely something is.
needs: ["1.10", "1.11", "1.15", "1.19"]
terms:
  probability: "A number from 0 to 1 that says how likely something is."
  event: "Something that may or may not happen, such as drawing a red ball."
  independent: "Two events are independent if one does not change the chance of the other."
  relative frequency: "How often something happened, divided by the number of tries."
  odds: "The chance for compared with the chance against, such as 3 : 7."
---
A bag holds 3 red balls, 5 blue balls and 2 green balls. You put your hand in without looking. How likely is red? Everything you need to answer this is already in your hands: fractions.

## Count and divide

All 10 balls have the same chance. Three of them are red. So the **probability** of red is 3 out of 10:

$$P(\text{red})=\frac{3}{10}=0.3=30\%$$

The letter P stands for probability. The thing in the brackets is called an **event**.

::: rule Probability
If all results are equally likely:

Probability = number of results you want, divided by the number of all results.
:::

A probability is never less than 0 and never more than 1. In this chapter, zero means "it can't happen". One means "it always happens".

## What does 0.3 promise?

It does not promise 3 red balls in 10 draws, if you put the ball back after each draw. Try it.

::: sim bag
Draw from the bag
Draw one ball at a time, then 100 at a time. The yellow line shows the share of red so far. What does the line do at the start? What does it do later?
:::

The share of red so far is the **relative frequency**. At first it jumps up and down. After many draws it stays close to the probability.

## Not, or, and

**Not.** If you list all possible results, their probabilities add up to 1. So the probability of "not red" is $1-\frac{3}{10}=\frac{7}{10}$.

**Or.** What is the probability of red or green? A ball can't be both, so add: $\frac{3}{10}+\frac{2}{10}=\frac{5}{10}=\frac{1}{2}$.

**And.** Toss a coin and roll a die. (In this book, coins and dice are fair, and no throw changes another one.) What is the probability of heads and a 6? The coin does not change the die. Such events are **independent**, and then you multiply: $\frac{1}{2}\times\frac{1}{6}=\frac{1}{12}$.

::: rule Three rules
Not A: $1-P(A)$.

A or B, when both can't happen together: add.

A and B, when they are independent: multiply.
:::

::: why why independent events multiply
Write down all results of one coin and one die: heads with 1, heads with 2, and so on. That is a table with 2 rows and 6 columns, so $2\times 6=12$ results. All are equally likely.

"Heads and a 6" is just one of these 12 cells: $\frac{1}{12}$. And this is $\frac{1}{2}\times\frac{1}{6}$. In other words: the 6 comes in a sixth of all cases, and in half of *these* the coin shows heads. A part of a part means multiply.
:::

## At least one

You roll a die 3 times. What is the probability of at least one 6? It could be one 6, or two, or three. That is a lot to count. Turn the question around: what is the probability of no 6 at all? For one roll, the probability of "no 6" is $\frac{5}{6}$. The rolls are independent, so multiply:

$$1-\left(\frac{5}{6}\right)^3=1-\frac{125}{216}=\frac{91}{216}\approx 0.42$$

## Odds

**Odds** compare "for" with "against". With 3 red balls and 7 others, the odds of red are $3:7$. The probability is $\frac{3}{3+7}=\frac{3}{10}$, not $\frac{3}{7}$.

## Worked examples

::: example What is left?
Q: A traffic light is green with probability $\frac{1}{2}$ and yellow with probability $\frac{1}{10}$. What is the probability of red?
S: All three together make 1.
S: Green or yellow: $\frac{1}{2}+\frac{1}{10}=\frac{6}{10}$.
S: Red: $1-\frac{6}{10}=\frac{4}{10}=\frac{2}{5}$.
A: $\frac{2}{5}$.
:::

::: example Two free throws
Q: A basketball player makes 80% of her free throws. She throws two times, and the throws are independent. What is the probability that she makes both? That she misses both?
S: Both in: $0.8\times 0.8=0.64$.
S: One miss: $1-0.8=0.2$. Both missed: $0.2\times 0.2=0.04$.
A: 64% and 4%. In the remaining 32% she makes exactly one.
:::

::: example Without putting the ball back
Q: A bag holds 3 red balls and 2 blue balls. You take one ball, keep it, and then take a second one. What is the probability that both are red?
S: First ball: 3 of 5 are red, so $\frac{3}{5}$.
S: Now the bag has changed. If the first ball was red, 2 red balls are left among 4 balls: $\frac{2}{4}$.
S: The two draws are not independent. But a part of a part still means multiply: $\frac{3}{5}\times\frac{2}{4}=\frac{6}{20}=\frac{3}{10}$.
S: Check by counting. There are $5\times 4=20$ ordered pairs, and $3\times 2=6$ of them are red and red.
A: $\frac{3}{10}$. With putting the ball back it would be $\frac{9}{25}$, which is a bit more.
:::

## In machine learning

::: note
Many models that look at a photo do not just say "cat". They say "cat: 0.92, dog: 0.07, fox: 0.01". If each photo shows exactly one of these animals, these are probabilities, and they add up to 1. Learning to read them is a large part of machine learning.
:::

## Practice

::: practice
Q: A box has 4 dark and 3 milk chocolates. You take one without looking. What is the probability of a dark one, as a fraction?
A: 4/7 := 4/(4+3) !fraction
H: How many chocolates are there in all?
S: 4 of 7: $\frac{4}{7}$.
W: 4/3 :: This compares dark with milk. Also, a probability can't be greater than 1.

Q: The probability that a train is late is 0.12. What is the probability that it is not late?
A: 0.88 := 1-0.12
H: Both together make 1.
S: $1-0.12=0.88$

Q: You roll a die and toss a coin. What is the probability of an even number and tails?
A: 1/4 := (3/6)*(1/2)
H: Three of the six numbers are even.
S: $\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$
W: 1 :: You added. For "and" with independent events, multiply.

Q: You toss a coin four times. What is the probability of at least one tail?
A: 15/16 := 1-(1/2)^4
H: What is the probability of no tail at all?
S: No tail means four heads: $\left(\frac{1}{2}\right)^4=\frac{1}{16}$.
S: At least one tail: $1-\frac{1}{16}=\frac{15}{16}$.
W: 1/16 :: This is the probability of no tail. Take it away from 1.

Q: The odds of winning a game are $1:19$. What is the probability of winning?
A: 1/20 := 1/(1+19)
H: Add both sides to get all the parts.
S: $\frac{1}{1+19}=\frac{1}{20}$, which is 5%.
W: 1/19 :: The 19 stands only for the games you lose. Add the 1.

Q: Which one can't be a probability?
A: [ ] 0 :: Zero is fine. It means the event can't happen.
A: [ ] $\frac{7}{8}$ :: This is between 0 and 1, so it is fine.
A: [x] 1.1 :: Right. A probability is never greater than 1.
A: [ ] 0.0003 :: Very small, but still between 0 and 1.
S: Every probability lies between 0 and 1. The number 1.1 is too large.
:::

## Common mistakes

::: mistakes
Heads and a 6: $\frac{1}{2}+\frac{1}{6}$. => "And" with independent events means multiply: $\frac{1}{2}\times\frac{1}{6}=\frac{1}{12}$.
Odds of $3:7$ mean a probability of $\frac{3}{7}$. => There are 10 parts: $\frac{3}{10}$.
"Five heads in a row, so tails must come now." => The coin has no memory. The probability is still $\frac{1}{2}$.
:::

## On your own

::: own
Q: Each of three alarm clocks rings in the morning with probability 0.9. They do not influence each other. What is the probability that at least one of them rings?
A: 0.999 := 1-(1-0.9)^3
S: Turn the question around: what is the probability that none rings?
S: One clock fails with probability $1-0.9=0.1$. All three fail with $0.1\times 0.1\times 0.1=0.001$.
S: At least one rings: $1-0.001=0.999$.
:::

## Explain it yourself

::: tell
Q: A coin has shown heads 5 times in a row. Your friend says: "Now tails is more likely." What do you answer? And what does a probability of $\frac{1}{2}$ really promise?
S: The coin does not remember. The next throw is independent of the throws before, so tails still has the probability $\frac{1}{2}$.
S: The probability does not promise anything for a few throws.
S: It says that after very many throws, the share of tails stays close to one half.
:::
