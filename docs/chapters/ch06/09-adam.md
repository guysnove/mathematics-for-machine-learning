---
title: Adam
idea: Give each weight its own step size. Look at the usual size of its gradient, and divide by it.
needs: ["6.8"]
terms:
  Adam: "Gradient descent with a memory for the direction (m) and for the usual size of the gradient (v), for each weight."
  moving average: "A mean that keeps most of the old value and mixes in a little of the new one."
  bias correction: "Dividing by 1 − βᵗ, because the averages start at 0 and are too small at first."
---

Two weights learn together. For the first one the gradient is usually around 100. For the second one it is around 0.01. Which learning rate do you choose? If it is right for the first weight, the second one hardly moves. If it is right for the second one, the first one flies away. One number can't serve both.

**Adam** solves this. It is the method behind much of modern deep learning.

## Two memories

A **moving average** is a mean that never needs the old data. Keep 90% of the old value and mix in 10% of the new one: new average = 0.9 · old average + 0.1 · new value.

For each weight, Adam keeps two of them. $g$ is the gradient of this weight.

- $m$ is the average of $g$. It remembers the **direction**, like momentum in [[6.6]].
- $v$ is the average of $g^2$. Its root is the **usual size** of the gradient.

Then it takes the step $\eta\cdot\frac{m}{\sqrt{v}}$. Large gradients are divided by a large number, and small ones by a small number. So weights with large and with small gradients move with steps of a similar size, usually not more than about $\eta$.

::: sim adamsize
Any gradient, the same step
Change the size of the gradient, from tiny to huge. Compare the first step of plain gradient descent with the first step of Adam.
:::

## The full recipe

::: rule One step of Adam
$$m=\beta_1 m_{\text{old}}+(1-\beta_1)\,g\qquad v=\beta_2 v_{\text{old}}+(1-\beta_2)\,g^2$$

$$\hat{m}=\frac{m}{1-\beta_1^t}\qquad\hat{v}=\frac{v}{1-\beta_2^t}$$

$$w_{\text{new}}=w-\eta\,\frac{\hat{m}}{\sqrt{\hat{v}}+\varepsilon}$$

$t$ counts the steps: 1, 2, 3 and so on. At the start, $m$ and $v$ are 0.
:::

The authors of the method suggest $\beta_1=0.9$, $\beta_2=0.999$, $\eta=0.001$ and $\varepsilon=10^{-8}$. The tiny $\varepsilon$ (the Greek letter epsilon) is there only so that you never divide by 0.

## Why the second line?

Both averages start at 0. So at first they are much too small. After one step with the gradient $g=4$, the average is $m=0.9\times 0+0.1\times 4=0.4$, and not 4. Divide by $1-0.9=0.1$, and you get 4 again. This is the **bias correction**. After many steps, $\beta^t$ is almost 0, and the correction disappears by itself.

::: why why this number repairs the average
Let the gradient be the same number $g$ in every step, and look at what is still missing, $g-m$. One step gives

$$g-m=g-\beta m_{\text{old}}-(1-\beta)g=\beta\,(g-m_{\text{old}})$$

So each step multiplies the missing part by $\beta$. At the start everything is missing, because $m=0$. After $t$ steps, $\beta^tg$ is missing, and $m=(1-\beta^t)\,g$. Divide by $1-\beta^t$, and you have exactly $g$. If the gradients change, the result is a fair weighted mean of them.
:::

::: ask
Q: The first gradient is 5, and $\beta_1=0.9$.
A: $m$ after the first step || 0.5 := 0.9*0+0.1*5
A: $\hat{m}$ after the correction || 5 := (0.1*5)/(1-0.9)
H: $m$ starts at 0.
S: $m=0.9\times 0+0.1\times 5=0.5$
S: $\hat{m}=\frac{0.5}{1-0.9}=5$
:::

## Adam in a narrow valley

In [[6.6]] the steep side of a narrow valley forced you to take small steps. Adam treats both directions alike.

::: sim adampath
Two ways down
Blue is plain gradient descent, yellow is Adam. Take steps. Then make the valley narrower and start again. Which path changes more?
:::

## What Adam does not do

- You still have to choose $\eta$. Only the choice is easier. If you multiply all gradients of a weight by 100, the steps stay practically the same. (Without the tiny $\varepsilon$ they are exactly the same. It matters only when the gradients are almost as tiny as $\varepsilon$.) But a change from one step to the next still counts: after the gradients 4 and 4 the second step is $0.1$, and after 4 and 2 it is about $0.093$ (both with $\eta=0.1$).
- With a fixed $\eta$, Adam usually keeps shaking around the best point, like SGD. So people make $\eta$ smaller towards the end.
- It is not always the winner. For some tasks, SGD with momentum gives a model that works better on new data. Try both if you can.

## Worked examples

::: example The first step
Q: A weight has the value 2, and its first gradient is 4. Take one step of Adam with $\eta=0.1$, $\beta_1=0.9$ and $\beta_2=0.999$. (Leave out $\varepsilon$.)
S: $m=0.1\times 4=0.4$ and $v=0.001\times 4^2=0.016$.
S: Correct both: $\hat{m}=\frac{0.4}{0.1}=4$ and $\hat{v}=\frac{0.016}{0.001}=16$.
S: Step: $0.1\times\frac{4}{\sqrt{16}}=0.1$.
A: The new weight is $2-0.1=1.9$. With the gradient 400 you would get exactly the same step.
:::

::: example The second step
Q: Continue. The second gradient is 2. What is the next weight?
S: $m=0.9\times 0.4+0.1\times 2=0.56$ and $v=0.999\times 0.016+0.001\times 4=0.019984$.
S: Now $t=2$: $1-0.9^2=0.19$ and $1-0.999^2=0.001999$.
S: $\hat{m}=\frac{0.56}{0.19}\approx 2.947$ and $\hat{v}=\frac{0.019984}{0.001999}\approx 9.997$.
S: Step: $0.1\times\frac{2.947}{\sqrt{9.997}}\approx 0.093$.
A: About $1.9-0.093=1.807$.
:::

::: example Two weights with very different gradients
Q: The loss is $10a+0.001b$, so the gradient is always $(10,0.001)$. Start at $(0,0)$ and take 5 steps with $\eta=0.01$. Where do you land with gradient descent, and where with Adam? (Leave out $\varepsilon$.)
S: Gradient descent: each step is $-0.01\times 10=-0.1$ for $a$ and $-0.01\times 0.001=-0.00001$ for $b$.
S: After 5 steps: $a=-0.5$ and $b=-0.00005$. The second weight has hardly moved.
S: Adam: the gradient never changes. So $\hat{m}=g$ and $\hat{v}=g^2$ in every step, as you have just seen.
S: Each step is $0.01\times\frac{g}{\sqrt{g^2}}=0.01$ for both weights, because both gradients are positive.
A: Gradient descent: $(-0.5,-0.00005)$. Adam: $(-0.05,-0.05)$.
:::

%% 0.1*(0.56/0.19)/sqrt(0.019984/0.001999) ~ 0.093
%% 0.999*0.016+0.001*4 == 0.019984
%% 1-0.999**2 == 0.001999
%% simplify(((1-a)*g/(1-a))/sqrt((1-b)*g**2/(1-b))-g/Abs(g)) == 0

## In machine learning

::: note
Many large language models are trained with a small variation called AdamW. It makes all weights a little smaller in each step, separate from the division by $\sqrt{\hat{v}}$. You will see in [[6.12]] why small weights can help. In PyTorch it is one line: `torch.optim.AdamW(model.parameters(), lr=1e-3)`.
:::

## Practice

::: practice
Q: The first gradient is 3 and $\beta_2=0.999$.
A: $v$ after the first step || 0.009 := 0.001*3^2
A: $\hat{v}$ after the correction || 9 := 0.001*3^2/(1-0.999)
H: $v$ is the average of the **squares**.
S: $v=0.001\times 9=0.009$
S: $\hat{v}=\frac{0.009}{0.001}=9$

Q: A weight has the value 2 and its first gradient is $-250$. What is the weight after one step of Adam with $\eta=0.01$? (Leave out $\varepsilon$.)
A: 2.01 := 2-0.01*(-250)/sqrt((-250)^2)
H: The size of the first step is $\eta$. Which way does it go?
S: $\hat{m}=-250$ and $\sqrt{\hat{v}}=250$, so the fraction is $-1$.
S: $2-0.01\times(-1)=2.01$
W: 1.99 :: The gradient is negative, so the weight must grow.
W: 4.5 :: This is a step of plain gradient descent.

Q: $\hat{m}=0.6$, $\hat{v}=4$ and $\eta=0.1$. How large is the step?
A: 0.03 := 0.1*0.6/sqrt(4)
H: Don't forget the root.
S: $0.1\times\frac{0.6}{\sqrt{4}}=0.1\times 0.3=0.03$
W: 0.015 :: You divided by $\hat{v}$. Divide by its root.

Q: The first two gradients are 1 and 1, with $\beta_1=0.9$. What is $m$ after two steps, before the correction?
A: 0.19 := 0.9*0.1+0.1*1
H: After the first step $m=0.1$.
S: $0.9\times 0.1+0.1\times 1=0.19$. The correction divides by $1-0.9^2=0.19$, and the result is 1.

Q: The gradient of a weight jumps between 5 and $-5$ in every step. What does Adam do after a while?
A: [x] It takes small steps. :: Yes. The average $m$ is close to 0, while the corrected $\sqrt{\hat{v}}$ stays at 5.
A: [ ] It takes large steps. :: The directions cancel in the average $m$.
A: [ ] It takes steps of the size 5. :: The step is $\eta$ times a fraction, never the gradient itself.
S: $m$ is an average of 5 and $-5$, so it is small. $\sqrt{\hat{v}}$ is 5. The fraction is small: Adam becomes careful when the direction is not clear.

Q: Why does Adam divide by $\sqrt{\hat{v}}$?
A: [ ] To make the loss smaller :: Dividing does not change the loss. It changes the step.
A: [x] So that weights with large and with small gradients move by similar amounts :: Yes. Each weight is measured by its own usual size.
A: [ ] To find the direction :: The direction comes from $\hat{m}$.
S: The root of the average square is the usual size of the gradient. Dividing by it leaves a number of about size 1.
:::

## Common mistakes

::: mistakes
Dividing by $\hat{v}$. => Divide by the root, $\sqrt{\hat{v}}$. Then the units of the gradient cancel.
Adam needs no learning rate. => It does. $\eta$ sets how far each weight moves in one step.
Leaving out the bias correction. => With $\beta_1=0.9$ and $\beta_2=0.999$, the first step would be about 3 times too large.
:::

## On your own

::: own
Q: The first gradient of a weight is 3, and the second one is $-3$. Use $\beta_1=0.9$ and $\beta_2=0.999$. Find $\hat{m}$ and $\sqrt{\hat{v}}$ after the second step. Give three digits after the point for the first one.
A: m-hat || -0.158 := (0.9*0.3-0.3)/0.19 !~0.0006 !decimal
A: root of v-hat || 3 := sqrt((0.999*0.009+0.009)/(1-0.999^2))
S: $m$: after the first step $0.1\times 3=0.3$. After the second: $0.9\times 0.3+0.1\times(-3)=-0.03$.
S: Correct it: $\frac{-0.03}{0.19}\approx -0.158$.
S: $g^2$ is 9 both times. So $\hat{v}=9$ and $\sqrt{\hat{v}}=3$.
S: The step is only about $\frac{0.158}{3}\approx 0.05$ times $\eta$. When the gradient changes its sign, Adam becomes careful.
:::

## Explain it yourself

::: tell
Q: Explain what the two memories of Adam are for. Why does it help to divide by the second one?
S: The first memory is an average of the gradients. It says in which direction the weight should go, and shaking cancels out.
S: The second memory is an average of the squared gradients. Its root says how large the gradients of this weight usually are.
S: Dividing by this usual size makes the steps of all weights similar, so one learning rate can serve all of them.
:::
