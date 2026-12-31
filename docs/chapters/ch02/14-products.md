---
title: The Product Sign
idea: The big Π multiplies all terms, and its logarithm is a sum.
needs: ["2.13", "2.12", "1.22"]
terms:
  product notation: "The sign Π. It means: multiply all of these."
  factorial: "n! is the product of all whole numbers from 1 to n."
  likelihood: "How probable the data are, if a certain guess is true."
---
A machine has four parts. Each part works with probability 0.95, independent of the others. The machine works exactly when all four work. Is 0.95 good enough? Multiply: $0.95\times 0.95\times 0.95\times 0.95\approx 0.81$. Almost one machine in five fails.

## The sign

$$\prod_{i=1}^{4} i=1\times 2\times 3\times 4=24$$

This is **product notation**. The sign is the Greek letter P, called pi, and P stands for product. You read it like the sum sign, but you multiply instead of adding. The large $\Pi$ has nothing to do with the number $\pi$.

If the same number $c$ appears $n$ times, the product is $c^n$. If one factor is 0, the whole product is 0.

## How many orders?

Three books on a shelf: how many orders are there? For the first place you have 3 choices, for the second 2, for the last 1. So $3\times 2\times 1=6$. This product is so common that it has a name and a sign: 3 **factorial**, written $3!$.

::: rule Factorial
$n!=1\times 2\times\dots\times n$, and $0!=1$.
:::

Factorials grow very fast. $5!=120$, and $10!=3{,}628{,}800$. In a fraction, much of it cancels: $\frac{10!}{8!}=10\times 9=90$.

::: ask
Q: What is $\frac{6!}{4!}$?
A: 30 := factorial(6)/factorial(4)
H: Most factors cancel. Which ones stay on top?
S: $\frac{6!}{4!}=6\times 5=30$
W: 1.5 :: You divided 6 by 4. The factorials are products.
W: 2 :: This is $2!$. You can't subtract inside a factorial.
:::

## The logarithm turns a product into a sum

From [[2.12]] you know $\log(ab)=\log a+\log b$. For many factors, all of them positive:

$$\log\prod_{i=1}^{n} x_i=\sum_{i=1}^{n}\log x_i$$

::: why why the log of a product is a sum
Use the law for two factors again and again. For three factors, take the first two together:

$$\log(x_1x_2x_3)=\log(x_1x_2)+\log x_3=\log x_1+\log x_2+\log x_3$$

For a fourth factor you do it once more. Every new factor adds one new logarithm.

And why does the best guess stay the best? If one number is larger than another one, its logarithm is larger too. So the $p$ with the largest likelihood is also the $p$ with the largest logarithm.
:::

If you multiply 0.1 by itself 50 times, you get $10^{-50}$, a number with 49 zeros after the point. The logarithms are each $-1$, and their sum is simply $-50$.

## Which guess fits the data best?

You find a strange coin. You throw it three times: heads, heads, tails. (No throw changes the next one.) What is its probability of heads, $p$? If $p$ is your guess, the probability of this result is

$$L(p)=p\cdot p\cdot(1-p)$$

This is the **likelihood** of your guess. For $p=0.5$ it is 0.125. For $p=\frac{2}{3}$ it is about 0.148, which is larger. So $\frac{2}{3}$ explains the data better.

::: sim likelihood
Find the best guess
Move your guess until the blue point is at the top of the curve. Then change the data to 8 heads and 2 tails. Where is the top now?
:::

## Worked examples

::: example Three parts
Q: A machine has parts that work with the probabilities 0.9, 0.8 and 0.95, independent of each other. What is the probability that all of them work?
S: "And" with independent events means multiply.
S: $0.9\times 0.8\times 0.95=0.684$
A: 0.684, which is about 68%.
:::

::: example Medals
Q: 10 runners compete. In how many ways can gold, silver and bronze be given?
S: Gold: 10 choices. Silver: 9 are left. Bronze: 8 are left.
S: $10\times 9\times 8=720$, and this is $\frac{10!}{7!}$.
A: In 720 ways.
:::

::: example The same birthday
Q: Four people meet. What is the probability that all four have birthdays on different days? (Take 365 days, all equally likely, and independent people.)
S: The first person can have any day. The second must miss 1 day: $\frac{364}{365}$. The third must miss 2 days: $\frac{363}{365}$. The fourth: $\frac{362}{365}$.
S: Multiply: $\frac{364}{365}\times\frac{363}{365}\times\frac{362}{365}\approx 0.984$.
S: So the chance that at least two share a birthday is about $1-0.984=0.016$.
A: About 98.4%. With 23 people it is already less than a half.
:::

%% factorial(10)/factorial(7) == 720
%% 0.95**4 ~ 0.81
%% (2/3)**2*(1/3) ~ 0.148
%% solve(diff(p**2*(1-p),p),p) == [0,2/3]
%% Product(k+1,(k,1,4)).doit() == 120

## In machine learning

::: note
You have just trained a model with one parameter. "Find the numbers that make the data most likely" is called maximum likelihood, and it is the reason behind many of the error functions in machine learning. In practice, people use the logarithm, because sums are easier than products.
:::

## Practice

::: practice
Q: $4!$
A: 24 := factorial(4)
H: $1\times 2\times 3\times 4$
S: $1\times 2\times 3\times 4=24$
W: 10 :: You added. A factorial is a product.

Q: $\prod_{k=1}^{4} 3$
A: 81 := 3^4
H: 3 is a factor four times.
S: $3^4=81$
W: 12 :: This is the sum. Here you multiply.

Q: $\prod_{i=1}^{3} 2i$
A: 48 := 2*4*6
H: The factors are 2, 4 and 6.
S: $2\times 4\times 6=48$
W: 12 :: The factor 2 appears three times, not once.

Q: $\prod_{i=1}^{5}(i-3)$
A: 0 := (1-3)*(2-3)*(3-3)*(4-3)*(5-3)
H: What is the factor for $i=3$?
S: For $i=3$ the factor is 0, so the whole product is 0.

Q: Three independent events have the probabilities 0.5, 0.4 and 0.9. What is the probability that all three happen?
A: 0.18 := 0.5*0.4*0.9
H: Multiply.
S: $0.5\times 0.4\times 0.9=0.18$

Q: In how many orders can you put 5 different songs?
A: 120 := factorial(5)
H: 5 choices for the first one, then 4, and so on.
S: $5!=120$
W: 25 :: After the first song, only 4 are left.

Q: For heads, heads, tails the likelihood is $L(p)=p^2(1-p)$, with $0<p<1$. What is its logarithm?
A: [x] $2\log p+\log(1-p)$ :: Yes. The product becomes a sum, and the exponent 2 comes down.
A: [ ] $2\log p\cdot\log(1-p)$ :: The logarithm turns a product into a sum, not into a product of logarithms.
A: [ ] $\log 2p+\log(1-p)$ :: The 2 is an exponent. It comes down in front of the logarithm.
H: First take the product apart, then the power.
S: $\log(p^2(1-p))=\log(p^2)+\log(1-p)$, and $\log(p^2)=2\log p$. You will use this in [[4.5]].
:::

## Common mistakes

::: mistakes
$0!=0$ => $0!=1$. There is exactly one way to put nothing in order.
$\prod 3$ with four factors is 12. => It is $3^4=81$.
:::

## On your own

::: own
Q: Look at the product $\prod_{k=2}^{10}\left(1-\frac{1}{k}\right)$. Write the first factors as fractions. What is the whole product, as a fraction?
A: 1/10 := factorial(9)/factorial(10) !fraction
S: The factors are $\frac{1}{2},\frac{2}{3},\frac{3}{4}$ and so on, up to $\frac{9}{10}$.
S: Each top number cancels with the bottom number before it.
S: Only the first top number and the last bottom number are left: $\frac{1}{10}$.
:::

## Explain it yourself

::: tell
Q: A coin shows heads, heads, tails. Explain what "likelihood" means here, and why $p=0.9$ is a worse guess than $p=\frac{2}{3}$.
S: The likelihood is the probability of exactly these data, if the guess $p$ is right.
S: For heads, heads, tails it is $p\times p\times(1-p)$.
S: For 0.9 this is $0.81\times 0.1=0.081$. For $\frac{2}{3}$ it is about 0.148. A coin with 0.9 would hardly ever show tails, so it explains the data worse.
:::
