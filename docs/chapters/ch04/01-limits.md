---
title: Limits
idea: A limit is the number that a function comes closer and closer to.
needs: ["2.10", "2.7"]
terms:
  limit: "The number that f(x) comes as close to as you like, when x comes close enough to a."
  one-sided limit: "The limit when you come only from the left, or only from the right."
---
Walk halfway to a wall. Then walk half of the rest. Then half of that. You never touch the wall, but you come as close as you like. There is no doubt which wall you are walking to. This idea, "as close as you like", carries all of calculus.

## A hole in the road

Look at

$$f(x)=\frac{x^2-1}{x-1}$$

For $x=1$ you would divide by 0, so $f(1)$ does not exist. But what happens near 1?

| $x$ | 0.9 | 0.99 | 0.999 | 1.001 | 1.01 | 1.1 |
|---|---|---|---|---|---|---|
| $f(x)$ | 1.9 | 1.99 | 1.999 | 2.001 | 2.01 | 2.1 |

From both sides, the values come closer to 2. We say that the **limit** is 2:

$$\lim_{x\to 1}\frac{x^2-1}{x-1}=2$$

Read it as "the limit of ... as $x$ goes to 1". The limit does not care what happens **at** 1. It asks only what happens **near** 1.

::: sim limit
Come closer
Move the slider and come closer to 1 from both sides. Then try the other two functions. In which cases do both sides agree?
:::

## How to find a limit

::: rule Three steps
1. Put the number in. If you get an ordinary number, this is the limit (for all the usual functions, where they are defined). If the function is made of pieces that meet at this point, go to number 3.
2. If you get $\frac{0}{0}$, make the expression simpler first. Often a factor cancels.
3. If only the bottom goes to 0, or if the function is made of pieces, look at the left side and the right side separately.
:::

Here, $x^2-1=(x-1)(x+1)$. Near 1, but not at 1, you may cancel $x-1$. What is left is $x+1$, and this goes to 2.

::: why why you may cancel here
Usually you may cancel $x-1$ only if it is not 0. At $x=1$ it is 0, so there the two expressions $\frac{(x-1)(x+1)}{x-1}$ and $x+1$ differ: the first one has no value, and the second one is 2.

But a limit never looks at the point itself. It looks only at the places nearby. There $x-1$ is not 0, and the two expressions have exactly the same value. So they go to the same number.
:::

::: ask
Q: Find $\displaystyle\lim_{x\to 4}\frac{x^2-16}{x-4}$.
A: 8 := limit((x^2-16)/(x-4),x,4)
H: $x^2-16=(x-4)(x+4)$
S: Cancel $x-4$. What is left is $x+4$.
S: For $x$ going to 4, this goes to 8.
W: 0 :: Putting 4 in gives $\frac{0}{0}$. This is not 0. It tells you to simplify first.
:::

## From the left, from the right

A step can have one height on the left and another one on the right. Then each side has its own **one-sided limit**. The limit exists only if both are the same number.

And $\frac{1}{x-1}$ near 1 grows without end on the right and falls without end on the left. It has no limit there.

## Far away

You can also ask what happens when $x$ grows forever. $\frac{1}{x}$ goes to 0. For a fraction such as $\frac{2x+1}{x+3}$, divide the top and the bottom by $x$:

$$\frac{2+\frac{1}{x}}{1+\frac{3}{x}}\quad\text{goes to}\quad\frac{2}{1}=2$$

## Worked examples

::: example Factor and cancel
Q: Find $\displaystyle\lim_{x\to -1}\frac{x^2+4x+3}{x+1}$.
S: Putting in $-1$ gives $\frac{0}{0}$. So simplify.
S: $x^2+4x+3=(x+1)(x+3)$. Cancel $x+1$.
S: What is left is $x+3$, and it goes to $-1+3=2$.
A: 2.
:::

::: example A step
Q: Let $f(x)=2x$ for $x<1$ and $f(x)=x+3$ for $x\ge 1$. Does the limit at 1 exist?
S: From the left: $2x$ goes to 2.
S: From the right: $x+3$ goes to 4.
A: No. The two sides disagree.
:::

::: example Two hidden factors
Q: Find $\displaystyle\lim_{x\to 9}\frac{x-9}{\sqrt{x}-3}$.
S: Putting in 9 gives $\frac{0}{0}$. So make it simpler first.
S: $x$ is the square of $\sqrt{x}$, and 9 is the square of 3. So $x-9=(\sqrt{x}-3)(\sqrt{x}+3)$. This is the case $a^2-b^2$ from [[2.3]].
S: Near 9, but not at 9, you may cancel $\sqrt{x}-3$. What is left is $\sqrt{x}+3$.
S: This goes to $3+3=6$.
A: 6.
:::

%% limit((x**2-1)/(x-1),x,1) == 2
%% limit((x**2+4*x+3)/(x+1),x,-1) == 2
%% limit((2*x+1)/(x+3),x,oo) == 2

## In machine learning

::: note
Training a model is also a kind of limit. If all goes well, the error comes closer to some value, step by step. It rarely arrives exactly. You stop when it is close enough.
:::

## Practice

::: practice
Q: Find $\displaystyle\lim_{x\to 5}(2x+7)$.
A: 17 := limit(2*x+7,x,5)
H: Nothing goes wrong here. Put 5 in.
S: $2\times 5+7=17$

Q: Find $\displaystyle\lim_{x\to 1}\frac{x^2+x-2}{x-1}$.
A: 3 := limit((x^2+x-2)/(x-1),x,1)
H: Which two numbers have the product $-2$ and the sum 1?
S: $x^2+x-2=(x-1)(x+2)$. After cancelling, $x+2$ goes to 3.

Q: Find $\displaystyle\lim_{x\to 0}\frac{x^2-x}{x}$.
A: -1 := limit((x^2-x)/x,x,0)
H: Take out $x$ on top.
S: $\frac{x(x-1)}{x}=x-1$, and this goes to $-1$.

Q: Let $f(x)=x^2$ for $x<2$ and $f(x)=8-x$ for $x\ge 2$. Give the one-sided limits at 2.
A: From the left || 4 := 2^2
A: From the right || 6 := 8-2
H: Use the rule that is valid on each side.
S: Left: $2^2=4$. Right: $8-2=6$. They differ, so there is no limit at 2.

Q: Where does $\frac{3x+4}{6x-1}$ go when $x$ grows forever?
A: 1/2 := limit((3*x+4)/(6*x-1),x,oo)
H: Divide the top and the bottom by $x$.
S: $\frac{3+\frac{4}{x}}{6-\frac{1}{x}}$ goes to $\frac{3}{6}=\frac{1}{2}$.

Q: Can a function have a limit at a place where it is not defined?
A: [x] Yes, the limit looks only at the values nearby :: Yes. The function with the hole at 1 shows it.
A: [ ] No, first $f(a)$ must exist :: Look at the first example: $f(1)$ does not exist, but the limit is 2.
A: [ ] Only if the function is a line :: Many other functions have holes too.
S: A limit describes what happens near a point. The point itself does not matter.
:::

## Common mistakes

::: mistakes
$\frac{0}{0}$ is 0, or it is 1. => It tells you nothing yet. Simplify first.
The limit at $a$ is always $f(a)$. => Only if the function has no hole or jump there.
:::

## On your own

::: own
Q: For which number $k$ does $\displaystyle\lim_{x\to 2}\frac{x^2+kx-10}{x-2}$ exist? And what is the limit then?
A: k || 3 := (10-4)/2
A: limit || 7 := 2+5
S: At $x=2$ the bottom goes to 0. If the top does not go to 0 as well, the values run away, and there is no limit.
S: So the top must be 0 at 2: $4+2k-10=0$, and $k=3$.
S: Now $x^2+3x-10=(x-2)(x+5)$. Cancel $x-2$. What is left is $x+5$, and it goes to 7.
:::

## Explain it yourself

::: tell
Q: Explain to a friend what "the limit is 2, but the function has no value there" means. Use a road with a hole.
S: You can walk toward the hole from both sides and come as close as you like. So you know at which height the road would go on.
S: This height is the limit.
S: At the hole itself there is no road. The function has no value there, and the limit does not care.
:::
