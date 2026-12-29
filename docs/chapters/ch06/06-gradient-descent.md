---
title: Gradient Descent
idea: Step against the gradient, again and again. The size of the step decides everything.
needs: ["6.5", "5.21"]
terms:
  gradient descent: "Repeat: new w = old w − η · gradient."
  learning rate: "The number η that sets how large each step is."
  momentum: "Remembering earlier steps, like a heavy ball that keeps rolling."
---
Do you remember the yellow ball on the first page? Now you have all the words for it. The curve is the loss. The ball is the model with its present weights. The pink line is the derivative. And each push of the button is one line of mathematics.

## The rule

::: rule Gradient descent
$$\mathbf{w}_{\text{new}}=\mathbf{w}-\eta\,\nabla L(\mathbf{w})$$

The gradient points uphill, so go against it. The learning rate $\eta$ sets the size of the step.
:::

This is **gradient descent**. The number $\eta$ (eta) is the **learning rate**.

Take $f(w)=w^2$ with the derivative $2w$. Start at 5 with $\eta=0.1$: $5-0.1\times 10=4$. Then $4-0.1\times 8=3.2$. Then 2.56. Each step multiplies $w$ by 0.8.

## How large should a step be?

::: sim descent1
One valley, many learning rates
Try 0.1, then 0.5, then 0.9, 1 and 1.1. Take ten steps each time. Which one is the fastest? When does the ball fly away?
:::

In this valley every step multiplies $w$ by $1-2\eta$. So:

- $\eta=0.1$: factor 0.8. Safe, but slow.
- $\eta=0.5$: factor 0. One step, and you are there.
- $\eta=0.9$: factor $-0.8$. It jumps over the valley and back, closer each time.
- $\eta=1.1$: factor $-1.2$. It jumps further away each time.

In a valley with the same second derivative $c>0$ everywhere, the steps lead to the bottom as long as $0<\eta<\frac{2}{c}$. The steeper the bend, the smaller the step must be.

::: why why the learning rate has a limit
Take the valley $f(w)=\frac{c}{2}w^2$. Its derivative is $c\,w$, and its second derivative is $c$. One step gives

$$w_{\text{new}}=w-\eta\,c\,w=(1-\eta c)\,w$$

So each step multiplies $w$ by $1-\eta c$. This factor can be negative, and then $w$ jumps to the other side of the valley. The **distance** to the bottom is $|w|$, so it is multiplied by $|1-\eta c|$. For example, with $c=2$ and $\eta=0.9$ the factor is $-0.8$: from $w=5$ you jump to $-4$, and the distance falls from 5 to 4. The distance gets smaller only if $1-\eta c$ lies between $-1$ and 1. That means $0<\eta c<2$, so $0<\eta<\frac{2}{c}$.

And why go against the gradient? In [[4.8]] you proved that this is the direction in which the height falls fastest. But this is true only for a small step, and so the size of the step matters.
:::

::: ask
Q: Let $f(w)=(w-3)^2$. Start at $w=1$ with $\eta=0.25$. Where are you after one step?
A: 2 := 1-0.25*2*(1-3)
H: The derivative at 1 is $2(1-3)=-4$.
S: $1-0.25\times(-4)=1+1=2$
W: 0 :: You went the wrong way. Subtract the gradient.
:::

## A narrow valley

With two weights a new problem appears. The valley can be narrow in one direction and long in the other. The narrow side forces you to take small steps. The long side would need large ones.

::: sim descent2
A long, narrow valley
Start with η = 0.2 and take ten steps. The path jumps from side to side. Then set momentum to 0.7 and compare. What happens for η = 0.26?
:::

Two things help. **Scale the features**, so that all directions are about equally steep. (These are the z-scores from [[5.1]].) And use **momentum**: like a heavy ball, the step remembers the steps before it. Jumps from side to side cancel. Movement along the valley adds up. How much a narrow valley really costs is the subject of [[6.7]].

## Fit a line with it

The model $\hat{y}=wx$, the points $(1,1)$ and $(2,3)$, and the loss $\frac{1}{2}\left((w-1)^2+(2w-3)^2\right)$. The derivative is $(w-1)+2(2w-3)=5w-7$. The best $w$ is $\frac{7}{5}=1.4$. From $w=0$ with $\eta=0.1$, the first step goes to $0-0.1\times(-7)=0.7$. That is already half of the way.

## Worked examples

::: example Two directions
Q: Let $f(x,y)=x^2+3y^2$. Take one step from $(2,1)$ with $\eta=0.1$.
S: Gradient: $(2x,6y)=(4,6)$.
S: $(2,1)-0.1(4,6)=(1.6,0.4)$
A: $(1.6,0.4)$. The steep direction, $y$, shrinks much faster.
:::

::: example Read the losses
Q: The loss after each step is 10, 12, 15, 21. What is probably wrong, and what do you try first?
S: The loss grows in every step.
A: The learning rate is probably too large. Try one that is 10 times smaller, with the same data. If the loss still grows, check that you really subtract the gradient.
:::

::: example Two weights, two steps
Q: The model is $\hat{y}=a+bx$. The points are $(0,1)$ and $(1,3)$, and the loss is $\frac{1}{2}\left((a-1)^2+(a+b-3)^2\right)$. Start at $a=0$, $b=0$ and take two steps with $\eta=0.5$.
S: Gradient: for $a$ it is $(a-1)+(a+b-3)$, and for $b$ it is $a+b-3$.
S: At $(0,0)$: $-1-3=-4$ and $-3$. The loss is $\frac{1}{2}(1+9)=5$.
S: Step 1: $a=0+0.5\times 4=2$ and $b=0+0.5\times 3=1.5$. The loss is $\frac{1}{2}(1+0.25)=0.625$.
S: At $(2,1.5)$: $1+0.5=1.5$ and $0.5$.
S: Step 2: $a=2-0.75=1.25$ and $b=1.5-0.25=1.25$. The loss is $\frac{1}{2}(0.0625+0.25)=0.15625$.
A: $(1.25,1.25)$. The loss fell from 5 to 0.625 and then to about 0.16. The best line is $1+2x$, with the loss 0.
:::

%% V(2,1)-V(4,6)/10 == V(8/5,2/5)
%% solve(diff(((w-1)**2+(2*w-3)**2)/2,w),w) == [7/5]
%% expand(diff(((w-1)**2+(2*w-3)**2)/2,w)) == 5*w-7
%% 4-0.1*8 == 3.2
%% 3.2-0.1*6.4 == 2.56

## In machine learning

::: note
In practice, nobody knows the best learning rate before the training. You try some, for example 0.1, 0.01, 0.001, and look at the loss. If it explodes, $\eta$ is probably too large. If it hardly moves, $\eta$ may be too small. (Also check that you really go against the gradient.) Popular methods such as Adam ([[6.9]]) adjust the step for each weight on their own.
:::

## Practice

::: practice
Q: Let $f(w)=w^2$, $\eta=0.2$, and the start is $w=10$.
A: After one step || 6 := 10-0.2*20
A: After two steps || 3.6 := 6-0.2*12
H: Each step multiplies by $1-2\eta$.
S: $10-0.2\times 20=6$ and $6-0.2\times 12=3.6$. The factor is 0.6.

Q: Let $f(w)=w^2$ and $\eta=1.5$. The start is $w=1$. Where are you after two steps?
A: 4 := 1*(1-3)^2
H: The factor is $1-2\times 1.5=-2$.
S: $1\times(-2)=-2$ and $-2\times(-2)=4$. It runs away.

Q: $f(w)=4w^2$ has the second derivative 8. Below which $\eta$ does gradient descent come closer to 0?
A: 0.25 := 2/8
H: $\frac{2}{c}$
S: $\frac{2}{8}=0.25$. Check: the factor is $1-8\eta$, and at 0.25 it is $-1$.

Q: Let $f(x,y)=x^2+4y^2$. Take one step from $(1,1)$ with $\eta=0.1$.
A: 0.8, 0.2 := list(V(1,1)-V(2,8)/10) !list
H: The gradient is $(2,8)$.
S: $(1,1)-(0.2,0.8)=(0.8,0.2)$

Q: The gradient at your point is $(3,-2)$. In which direction do you step?
A: [ ] $(3,-2)$ :: This goes uphill as fast as possible.
A: [x] $(-3,2)$ :: Yes. Against the gradient.
A: [ ] $(2,3)$ :: This is along the contour line. The loss would not change at first.
S: The gradient points uphill. Turn both signs around.

Q: The loss falls very slowly. The weights change only a tiny bit in each step, and always in the same direction. What do you try first?
A: [x] A larger learning rate :: Yes. The steps are probably too small.
A: [ ] A smaller learning rate :: It would become even slower.
A: [ ] More data :: This does not make the steps larger.
S: Tiny steps in the same direction are typical for a small learning rate. Make $\eta$ larger until the first small jumps appear.
S: Look at the weights and not only at the loss. In the valley $w^2$, the rates 0.01 and 0.99 make the loss fall equally slowly. But with 0.99 the weight jumps from side to side, and there a **smaller** rate helps.
:::

## Common mistakes

::: mistakes
Adding the gradient. => $\mathbf{w}+\eta\nabla L$ goes uphill. Subtract it.
A larger learning rate always learns faster. => Above a limit the loss explodes.
:::

## On your own

::: own
Q: Let $f(w)=w^2$. You start at $w=8$, and after one step you are exactly at 2. Which learning rate did you use? Where are you after three steps in all?
A: learning rate || 0.375 := (8-2)/16
A: after three steps || 0.125 := 8*(1/4)^3
S: One step: $8-\eta\times 16=2$, so $16\eta=6$ and $\eta=0.375$.
S: The factor for each step is $1-2\times 0.375=0.25$.
S: After three steps: $8\times 0.25^3=0.125$.
:::

## Explain it yourself

::: tell
Q: Explain gradient descent to somebody who knows no mathematics. What is the learning rate, and what goes wrong if it is too small or too large?
S: You stand on a hill in the fog. You feel where it goes down most steeply, take a step, and do it again.
S: The learning rate decides how large the step is.
S: Too small: you need very many steps. Too large: you jump over the valley, and it can get worse and worse.
:::
