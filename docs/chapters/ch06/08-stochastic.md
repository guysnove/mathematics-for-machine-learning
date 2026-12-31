---
title: Stochastic Gradient Descent
idea: Don't look at all the data for each step. A small sample shows the way well enough.
needs: ["6.6", "4.14"]
terms:
  stochastic gradient descent: "Gradient descent that uses only one or a few random examples for each step."
  mini-batch: "The small group of examples used for one step."
  epoch: "One complete pass through all the training data."
---
You want to know whether a soup needs salt. You don't drink the whole pot. You stir, take one spoon, and taste. The spoon is not exact, but it is good enough, and you can do it again in a minute. Training on large data works like this.

## The full gradient is expensive

The loss of a model is a mean over all $n$ examples, so the gradient is a mean too:

$$\nabla L=\frac{1}{n}\sum_{i=1}^{n}\nabla\ell_i$$

With a million examples, one step needs a million small calculations. Then you move a tiny bit, and start again.

## Taste with a spoon

**Stochastic gradient descent** (SGD) takes a few random examples and uses the mean of their gradients. (Stochastic means random.) This small group is a **mini-batch**. The direction is not exact, but it is right on average.

::: sim sgd
Fast and shaky, or slow and smooth
Train with 1 example in each step, then with 40. Compare how many examples were used. Then try 8, and a smaller learning rate.
:::

::: rule Words of the trade
**Batch size** $B$: how many examples in one step.

**Epoch**: one pass through all the data. It has $\frac{n}{B}$ steps. If this is not a whole number, round up: the last batch is smaller.
:::

With a million examples and a batch size of 100, one epoch has 10,000 steps instead of one.

::: ask
Q: There are 50,000 examples, and the batch size is 250. How many steps are in one epoch?
A: 200 := 50000/250
H: How many groups of 250 are there?
S: $50{,}000\div 250=200$
:::

## How much noise?

Keep the weights fixed for a moment. If each example of a batch is drawn at random from all the data, independently of the others, the noise of the mean shrinks with the square root of their number. (Then the same example can come twice.) ("Noise" means the standard deviation here: how far the small-batch gradient typically lies from the full one.) If the batch is 4 times larger, the noise is only halved, but the work is 4 times as much. So very large batches are often not worth it.

::: why why a small group is right on average, and how the noise shrinks
**Right on average.** Draw one example at random. Each one has the probability $\frac{1}{n}$. So the expected value of its gradient is $\sum_{i=1}^{n}\frac{1}{n}\nabla\ell_i$. That is exactly the full gradient. The mean of several such draws has the same expected value.

**The noise.** Let the variance of a single gradient be $\sigma^2$. For independent draws there is no covariance, so the variances add ([[5.17]]). A sum of $B$ gradients has the variance $B\sigma^2$. The mean divides the sum by $B$, and so it divides the variance by $B^2$:

$$\frac{B\sigma^2}{B^2}=\frac{\sigma^2}{B}$$

The standard deviation is the root of this: $\frac{\sigma}{\sqrt{B}}$. So for half of the noise you need a batch that is 4 times larger.
:::

In the experiment above, and often in practice, all examples of one batch are different. Then the noise is a little smaller than $\frac{\sigma}{\sqrt{B}}$. And if the batch holds all 40 examples, there is no noise left: it is the full gradient.

With a fixed learning rate, SGD usually never stands still. It keeps shaking around the best point. If you make the learning rate smaller over time, the shaking dies down.

## A step by hand

The model is $\hat{y}=wx$ with the squared error. The points are $(1,1)$, $(2,2)$, $(3,6)$. At $w=1$, each example has the gradient $2x(wx-y)$:

- $(1,1)$: $2\times 1\times 0=0$
- $(2,2)$: $2\times 2\times 0=0$
- $(3,6)$: $2\times 3\times(-3)=-18$

The full gradient is $-18\div 3=-6$. If you happen to choose the first example, you don't move at all. If you choose the third, you take a big step. On average, it is right.

## Momentum helps here too

With momentum, each step mixes the new gradient with the old direction: $\mathbf{v}_{\text{new}}=\beta\mathbf{v}+\mathbf{g}$, and then $\mathbf{w}_{\text{new}}=\mathbf{w}-\eta\mathbf{v}_{\text{new}}$. Random shaking cancels out. The common direction adds up.

**Shuffle** the data before every epoch. If all the cats come first and all the dogs later, the model learns "everything is a cat", and then "everything is a dog".

## Worked examples

::: example Full and small
Q: Four examples have the gradients 3, −1, 7 and −1. What is the full gradient? What is the gradient of a batch with the first two?
S: Full: $(3-1+7-1)\div 4=8\div 4=2$.
S: Batch: $(3-1)\div 2=1$.
A: 2 and 1. The batch is not exact, but it points in the same direction.
:::

::: example Count the steps
Q: 10,000 examples, batch size 50, 5 epochs. How many steps?
S: One epoch: $10{,}000\div 50=200$.
S: Five epochs: $5\times 200=1{,}000$.
A: 1,000 steps.
:::

::: example Choose the batch size
Q: For one weight, the gradients of single examples have the standard deviation 12. The full gradient is 2. How large must the batch be so that the noise is only 0.5? How large must it be so that the noise is as large as the full gradient?
S: The noise is $\frac{12}{\sqrt{B}}$.
S: $\frac{12}{\sqrt{B}}=0.5$ gives $\sqrt{B}=24$, so $B=576$.
S: $\frac{12}{\sqrt{B}}=2$ gives $\sqrt{B}=6$, so $B=36$.
S: Compare the work: $576\div 36=16$ times as much, for 4 times less noise.
A: 576, and 36.
:::

%% 2*3*(1*3-6) == -18
%% (3-1+7-1)/4 == 2
%% 1+0.9+0.81 == 2.71
%% 2*1*(2*1-2)+2*2*(2*2-3)+2*3*(2*3-7) == -2

## In machine learning

::: note
Almost every large model of today was trained with some form of mini-batch gradient descent. There is another advantage: a graphics chip can work on all the examples of a batch at the same time. So batch sizes are often chosen to fill the memory of the chip.
:::

## Practice

::: practice
Q: Four examples have the gradients 4, −2, 1 and 5. What is the full gradient?
A: 2 := (4-2+1+5)/4
H: It is the mean.
S: $8\div 4=2$

Q: The model is $\hat{y}=wx$ with the squared error. At $w=2$, what is the gradient of the single example $(3,7)$?
A: -6 := 2*3*(2*3-7)
H: $2x(wx-y)$
S: $2\times 3\times(6-7)=-6$

Q: You take one SGD step with this example and $\eta=0.05$. What is the new $w$?
A: 2.3 := 2-0.05*(-6)
H: Subtract $\eta$ times the gradient.
S: $2-0.05\times(-6)=2+0.3=2.3$

Q: You make the batch 4 times larger. All examples are drawn independently. What happens to the noise of the gradient?
A: [ ] It becomes 4 times smaller. :: The noise shrinks with the square root.
A: [x] It is halved. :: Yes. The noise shrinks by $\sqrt{4}=2$.
A: [ ] It stays the same. :: A mean of more examples is more exact.
S: The noise goes with $\frac{1}{\sqrt{B}}$, and $\sqrt{4}=2$.

Q: The loss curve of SGD goes up and down a little while it falls. Is this a problem?
A: [ ] Yes, the code must have a bug. :: Small jumps are normal with random batches.
A: [x] No, this is the normal noise of small samples. :: Yes. Look at the trend, not at single steps.
A: [ ] Yes, the loss must fall in every step. :: This is expected only for the full gradient with a small learning rate.
S: Each batch is a random sample, so the direction is not exact. The trend matters.

Q: Momentum with $\beta=0.9$: the gradient is 1 in every step, and $v$ starts at 0. What is $v$ after three steps?
A: 2.71 := 1+0.9+0.81
H: $v$ becomes $0.9v+1$ each time.
S: 1, then 1.9, then $0.9\times 1.9+1=2.71$. The steps in a common direction become larger.
:::

## Common mistakes

::: mistakes
A noisy gradient is useless. => It is right on average, and it is much cheaper.
Using the data always in the same order. => Shuffle them before every epoch.
:::

## On your own

::: own
Q: There are 1,200 examples, and the batch size is 32. How many steps has one epoch? How many examples are in the last batch?
A: steps || 38 := ceiling(1200/32)
A: last batch || 16 := 1200-37*32
S: $1200\div 32=37.5$. So there are 37 full batches and one smaller one: 38 steps.
S: The full batches use $37\times 32=1184$ examples.
S: $1200-1184=16$ are left for the last batch.
:::

## Explain it yourself

::: tell
Q: Why is it a good idea to train with small groups of examples, although each step is less exact? Use the soup.
S: One spoon tells you nearly as much as the whole pot, if you have stirred well. So a few random examples are enough for a rough direction.
S: You can take many cheap steps in the time of one exact step.
S: The mistakes of single steps go in different directions and cancel out, because the direction is right on average.
:::
