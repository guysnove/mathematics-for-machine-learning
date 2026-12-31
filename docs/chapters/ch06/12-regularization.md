---
title: Norms and Regularization
idea: Punish large weights a little, and the model learns less of the noise.
needs: ["6.11", "5.2", "5.9"]
terms:
  L1 norm: "The sum of the sizes of all components. The distance along the streets."
  L2 norm: "The ordinary length, straight as the crow flies."
  regularization: "Adding a penalty for large weights to the loss."
  overfitting: "Learning the noise of the training data by heart, and failing on new data."
---
A student learns the answers of all old exams by heart. On the old exams the result is perfect. In the new exam the student fails. Models do this too. To stop it, we make it expensive to have large weights. But first look at the problem itself. And then we must say what "large" means.

## Learning by heart

Four points are given: $(0,1)$, $(1,1)$, $(2,3)$ and $(3,3)$. Two models want to learn them.

- **A line.** The best one is $\hat{y}=0.8+0.8x$. It misses every point a little. The squared errors are 0.04, 0.36, 0.36 and 0.04, and their mean is 0.2.
- **A curve of degree 3.** It has four numbers to choose, one for each point. So it can hit all four exactly: $\hat{y}=1-\frac{7}{3}x+3x^2-\frac{2}{3}x^3$. Its error is 0.

Is the curve the better model? You can only find out with a point that neither of them has seen. Here is one: $(4,5)$. Ask both about $x=4$.

| | Line | Curve |
|---|---|---|
| Mean squared error on the four old points | 0.2 | 0 |
| Answer for $x=4$ | $0.8+3.2=4$ | $1-\frac{28}{3}+48-\frac{128}{3}=-3$ |
| Squared error on the new point | $(4-5)^2=1$ | $(-3-5)^2=64$ |

The curve is perfect on the old points and far off on the new one. It has learned the accidents of the four points by heart. This is **overfitting**. (One new point is only a hint. In practice you test with many.) Look inside the curve too: at $x=4$ its parts are $-9.33$, $+48$ and $-42.67$. Large numbers fight against each other, and a small change in the data changes the result a lot.

::: sim overfit
Fit the old points, or the new ones?
The model learns only from the yellow points. The blue rings are new points that it has never seen. Raise the degree step by step. The error on the yellow points falls and falls. What happens to the error on the new ones?
:::

A model that is too simple is bad on both. (This is called underfitting.) A model that is too flexible can be excellent on the old points and bad on the new ones, as here with degree 7. The best one lies in between, and only new points can show you where.

## Three ways to measure

::: sim norms
How far away is v?
Drag the vector. Then choose another way to measure. All points on the blue line are equally far from the origin.
:::

For $\mathbf{v}=(3,-4)$:

- **L2 norm**, straight as a bird flies: $\|\mathbf{v}\|_2=\sqrt{9+16}=5$
- **L1 norm**, along the streets: $\|\mathbf{v}\|_1=3+4=7$
- $L\infty$ norm, only the largest part: $\|\mathbf{v}\|_\infty=4$

::: ask
Q: What is the L1 norm of $(1,-2,2)$?
A: 5 := 1+2+2
H: Add the sizes, without the signs.
S: $1+2+2=5$
W: 1 :: You added the numbers with their signs. Take the sizes.
W: 3 :: This is the L2 norm.
:::

## Make large weights expensive

You saw it above: overfitting often shows itself in large weights that balance each other in strange ways. **Regularization** adds a penalty:

$$\text{new loss}=\text{error}+\lambda\cdot\text{size of the weights}$$

::: rule Two popular penalties
**Ridge** (L2, also called weight decay): $\lambda\,\|\mathbf{w}\|_2^2$. The weights as a whole become smaller. (A single one can still grow, if two columns are similar and share the work.)

**Lasso** (L1): $\lambda\,\|\mathbf{w}\|_1$. Some weights can become exactly 0.
:::

::: sim penalty
Pull the weight towards zero
Without a penalty, the best weight is 3. Make λ larger. Compare the two penalties. Which one can switch the weight off completely?
:::

With one weight you can work it out. Take the error $(w-3)^2$.

**Ridge:** $(w-3)^2+\lambda w^2$ has the derivative $2(w-3)+2\lambda w$. It is zero at $w=\frac{3}{1+\lambda}$. This gets smaller, but it never becomes 0.

**Lasso:** $(w-3)^2+\lambda|w|$. For positive $w$ the derivative is $2(w-3)+\lambda$, so $w=3-\frac{\lambda}{2}$. When $\lambda$ reaches 6, the weight is 0 and stays there.

::: why why the lasso reaches 0 and ridge does not
Why this difference? Near 0, the slope of $w^2$ disappears, so the pull gets weaker and weaker. The slope of $|w|$ is 1 on the right side and $-1$ on the left side. So the pull has the same strength until the end, always towards 0.
:::

## Weight decay

One step of gradient descent on $\lambda w^2$ alone gives $w-\eta\cdot 2\lambda w=(1-2\eta\lambda)w$. If $\eta\lambda$ is small, the factor lies just below 1, and every step makes all weights a little smaller. That is why it is called weight decay. (With Adam, a penalty in the loss and a direct decay of the weights are not the same. That is the reason for AdamW in [[6.9]].)

## A cure for dependent columns

In [[5.9]] you saw that dependent columns make $X^TX$ singular. Ridge uses $X^TX+\lambda I$ instead. For $\lambda>0$, all eigenvalues grow by $\lambda$, so none of them is 0. Then there is exactly one best answer.

How do you choose $\lambda$? Not with the training data: there, no penalty always looks best. Keep some data aside, try several values, and take the one that works best on the data the model has not seen. At the very end, test the chosen model once on a third part that you have never used.

## Worked examples

::: example Ridge
Q: Which $w$ makes $(w-4)^2+3w^2$ smallest? How small is it?
S: Derivative: $2(w-4)+6w=8w-8$.
S: $8w-8=0$ gives $w=1$.
S: The value there: $(1-4)^2+3\times 1^2=12$.
A: $w=1$, and the smallest value is 12. The formula $\frac{4}{1+3}$ also gives $w=1$.
:::

::: example Lasso
Q: Which $w$ makes $(w-4)^2+\lambda|w|$ smallest, for $\lambda=2$ and for $\lambda=10$? How small is it?
S: $\lambda=2$: $w=4-\frac{2}{2}=3$. The value there: $(3-4)^2+2\times 3=7$.
S: $\lambda=10$: $4-\frac{10}{2}=-1$. This is negative, and then the weight stops at 0. The value there: $(0-4)^2+10\times 0=16$.
A: The best weights are 3 and 0. The smallest values are 7 and 16.
:::

::: example Two columns that are the same
Q: Two features are exact copies, so only $w_1+w_2$ matters: the error is $(w_1+w_2-4)^2$. What does ridge do with the penalty $w_1^2+w_2^2$? What does the lasso do with $|w_1|+|w_2|$?
S: Without a penalty, every pair with the sum 4 is equally good: $(4,0)$, $(1,3)$, $(100,-96)$ and so on.
S: Ridge: the partial derivatives are $2(w_1+w_2-4)+2w_1=0$ and $2(w_1+w_2-4)+2w_2=0$. So $w_1=w_2$.
S: Then $2(2w-4)+2w=0$, so $6w=8$ and $w=\frac{4}{3}$.
S: Lasso: for positive weights only the sum $s$ counts: $(s-4)^2+s$. Its derivative $2(s-4)+1$ is 0 at $s=3.5$.
S: So $(3.5,0)$, $(0,3.5)$ and every mix between them are equally good.
A: Ridge shares the work equally: $\left(\frac{4}{3},\frac{4}{3}\right)$. The lasso does not decide. In practice it often keeps one column and drops the other.
:::

%% M([1,0],[1,1],[1,2],[1,3]).T*V(1,1,3,3) == M([1,0],[1,1],[1,2],[1,3]).T*M([1,0],[1,1],[1,2],[1,3])*V(4/5,4/5)
%% [(1-7/3*x+3*x**2-2/3*x**3).subs(x,k) for k in [0,1,2,3,4]] == [1,1,3,3,-3]
%% ((1/5)**2+(3/5)**2+(3/5)**2+(1/5)**2)/4 == 1/5
%% solve(diff((w-4)**2+3*w**2,w),w) == [1]
%% solve(diff((w-3)**2+lam*w**2,w),w) == [3/(1+lam)]
%% (M([2,2],[2,2])+eye(2)).det() == 5
%% (1-2*0.1*0.2) == 0.96

## In machine learning

::: note
There are other ways to fight overfitting: more data, stopping the training early, or switching off random parts of a network during training (dropout). All of them can make a model better on new data. Often the error on the training data gets a little larger. That is a fair price.
:::

## Practice

::: practice
Q: Find three norms of $(6,8)$.
A: L2 || 10 := sqrt(36+64)
A: L1 || 14 := 6+8
A: $L\infty$ || 8 := Max(6,8)
H: Straight, along the streets, only the largest.
S: $\sqrt{36+64}=10$, $6+8=14$, and the largest part is 8.

Q: What is the L1 distance between $(2,3)$ and $(5,7)$?
A: 7 := 3+4
H: Subtract first. Then take the L1 norm.
S: The difference is $(3,4)$, and $3+4=7$.

Q: Three models were trained on the same data. Their errors on the training data and on new data are: model A 2.1 and 2.3, model B 0.6 and 0.8, model C 0.01 and 5.2. Which one do you take?
A: [ ] Model A :: Both errors are large. It is too simple and misses the pattern.
A: [x] Model B :: Yes. It has the smallest error on new data, and that is what counts.
A: [ ] Model C :: It is nearly perfect on the training data, but bad on new data. It has learned them by heart.
S: Compare the errors on new data: 2.3, 0.8 and 5.2. The smallest one belongs to model B. The first model is too simple, and the third one has learned the data by heart.

Q: Which $w$ makes $(w-6)^2+2w^2$ smallest?
A: $w=$ || 2 := solve(diff((w-6)^2+2*w^2,w),w)[0]
H: $\frac{6}{1+\lambda}$
S: $\frac{6}{1+2}=2$

Q: Find the best $w$ for $(w-6)^2+\lambda|w|$.
A: For $\lambda=4$ || 4 := Max(0,6-4/2)
A: For $\lambda=14$ || 0 := Max(0,6-14/2)
H: $6-\frac{\lambda}{2}$, but not below 0.
S: $6-2=4$. And $6-7=-1$ is below 0, so the weight stops at 0.
W: -1 :: The lasso stops at 0. It does not push the weight to the other side.

Q: Now the best weight without a penalty is negative: $(w+6)^2+\lambda|w|$. Find the best $w$.
A: For $\lambda=4$ || -4 := -Max(0,6-4/2)
A: For $\lambda=14$ || 0 := -Max(0,6-14/2)
H: The penalty always pulls towards 0. From which side does it pull here?
S: Without the penalty the best weight is $-6$. The lasso moves it by $\frac{\lambda}{2}$ towards 0, and stops there.
S: For $\lambda=4$ it moves by 2: $-6+2=-4$. For $\lambda=14$ it would move by 7, more than the 6 steps to 0. So the weight is 0.
W: -8 :: You moved away from 0. The penalty makes weights smaller in size.

Q: You have 1,000 features and think that only a few of them matter. Which penalty do you try first?
A: [ ] Ridge (L2) :: It usually makes the weights smaller, but hardly ever exactly 0. So most of the 1,000 features stay.
A: [x] Lasso (L1) :: Yes. With a penalty that is strong enough, it sets many weights to exactly 0.
A: [ ] No penalty :: With so many features, the model would probably learn the noise.
S: The L1 penalty can set weights to exactly 0, and then these features are switched off. How many stay depends on $\lambda$.

Q: How do you choose $\lambda$?
A: [ ] The value with the smallest error on the training data :: There, $\lambda=0$ always wins.
A: [x] The value with the smallest error on data that were kept aside :: Yes. These data show how the model does on something new.
A: [ ] Always 1 :: The best value depends on the data.
S: The goal is a model that works on new data. So test on data that the model has not seen.
:::

## Common mistakes

::: mistakes
Ridge switches weights off, as the lasso does. => It shrinks the weights as a whole, and an exact 0 is only a rare accident. With the lasso, exact zeros are normal.
A larger error on the training data is always bad. => With regularization you accept it, to do better on new data.
:::

## On your own

::: own
Q: The error is $(w-5)^2$. You want the best weight to be exactly 2. Which $\lambda$ do you need with the ridge penalty $\lambda w^2$, and which one with the lasso penalty $\lambda|w|$?
A: ridge || 1.5 := 5/2-1
A: lasso || 6 := 2*(5-2)
S: Ridge: the best weight is $\frac{5}{1+\lambda}=2$. So $1+\lambda=2.5$ and $\lambda=1.5$.
S: Lasso: the best weight is $5-\frac{\lambda}{2}=2$. So $\lambda=6$.
S: The two numbers can't be compared directly, because they multiply different things.
:::

## Explain it yourself

::: tell
Q: Why does it help to make large weights expensive, although the model then fits the training data less well? Use the student who learns old exams by heart.
S: A model with huge weights can follow every small accident in the training data. It learns by heart.
S: The penalty forces it to keep only what helps a lot. So it learns the general pattern.
S: On the training data it is a little worse. On new data it is often better, and that is what counts.
:::
