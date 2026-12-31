---
title: Softmax
idea: Turn any list of scores into probabilities. The gradient of the loss is then simply prediction minus answer.
needs: ["6.3", "4.5"]
terms:
  softmax: "Raise e to each score, then divide by the sum. The results are positive and add up to 1."
  logits: "The raw scores of a model, before softmax. They can be any numbers."
  one-hot: "A list with a 1 at the right answer and 0 everywhere else."
  cross-entropy: "The loss −ln p, where p is the probability that the model gave to the right answer."
---

A model looks at a photo and gives three scores: cat 2, dog 1, fox $-1$. Cat is ahead, that is clear. But how sure is the model? Scores are not probabilities. One of them is even negative. You need a fair way to turn them into shares of 100%.

In [[6.1]] the sigmoid did this for one yes-or-no question. Now there are three answers, or thirty thousand.

## Two steps

The raw scores are called **logits**. We write them as $z_1,z_2,\dots$ The function **softmax** does two things:

1. Make every score positive: $e^{z}$ is positive for every $z$, and a larger score stays larger.
2. Divide by the sum, so that all shares add up to 1.

::: rule Softmax
$$p_i=\frac{e^{z_i}}{e^{z_1}+e^{z_2}+\dots+e^{z_n}}$$
:::

For the photo: $e^2\approx 7.389$, $e^1\approx 2.718$ and $e^{-1}\approx 0.368$. The sum is about 10.475. So the probabilities are about 0.705 for cat, 0.259 for dog and 0.035 for fox.

::: sim softmax
From scores to probabilities
Move the three scores. Add the same amount to all of them: what changes? Then try the temperature.
:::

Three facts are good to know:

- Only the **differences** between scores matter. Add 5 to all of them, and the probabilities stay the same.
- One more point for a score multiplies its $e^z$ by $e\approx 2.718$.
- For two scores, $z$ and 0, softmax is exactly the sigmoid of $z$.

::: ask
Q: Three scores are all equal to 4. Which probability does each one get, as a fraction?
A: 1/3 := exp(4)/(3*exp(4)) !fraction
H: Only the differences matter, and here there are none.
S: $\frac{e^4}{3e^4}=\frac{1}{3}$
:::

## How wrong was it?

The photo really shows a cat. The model gave "cat" the probability 0.705. The loss is

$$L=-\ln p_{\text{right}}=-\ln 0.705\approx 0.35$$

This is the **cross-entropy**, or log loss. You met it in [[4.5]]. If the right answer has the probability 1, the loss is 0. If the model was sure of something wrong, $p_{\text{right}}$ is close to 0 and the loss becomes huge.

## The beautiful gradient

To learn, the model must know how the loss changes with each score. Write the loss with the scores. The logarithm of a fraction is a difference:

$$L=-z_{\text{right}}+\ln\left(e^{z_1}+e^{z_2}+\dots+e^{z_n}\right)$$

::: why where the short gradient comes from
Take the derivative for one score $z_i$. The second part gives $\frac{e^{z_i}}{e^{z_1}+\dots+e^{z_n}}$, and this is just $p_i$. The first part gives $-1$, but only for the right answer.
:::

Write the answer as a **one-hot** list $\mathbf{y}$: 1 for the right answer, 0 for the others. For the cat it is $(1,0,0)$. Then all derivatives fit into one line:

::: rule Gradient of softmax with cross-entropy
$$\frac{\partial L}{\partial\mathbf{z}}=\mathbf{p}-\mathbf{y}$$

Prediction minus answer.
:::

For the photo: $(0.705,0.259,0.035)-(1,0,0)=(-0.295,0.259,0.035)$. Go against it: the score for cat goes up, and the other two go down. The more wrong the prediction, the stronger the push.

::: sim softgrad
Let the scores learn
Choose the right answer and take steps against the gradient. The right answer soon has the largest probability. Why do the scores still change, and why do the steps get smaller and smaller?
:::

From here, backpropagation carries $\mathbf{p}-\mathbf{y}$ back through the layers, exactly as in [[6.3]].

## Worked examples

::: example Exact numbers
Q: The scores are $\ln 1$, $\ln 2$ and $\ln 5$. Find the probabilities.
S: $e^{\ln 1}=1$, $e^{\ln 2}=2$ and $e^{\ln 5}=5$.
S: The sum is $1+2+5=8$.
A: $\frac{1}{8}$, $\frac{2}{8}$ and $\frac{5}{8}$.
:::

::: example Loss and gradient
Q: A model gives the probabilities $(0.2,0.5,0.3)$. The third answer is right. Find the loss and the gradient for the scores.
S: The right answer has 0.3: $-\ln 0.3\approx 1.20$.
S: One-hot: $(0,0,1)$. So $(0.2,0.5,0.3)-(0,0,1)=(0.2,0.5,-0.7)$.
A: The loss is about 1.20 and the gradient is $(0.2,0.5,-0.7)$. Its parts add up to 0, as always.
:::

::: example Turn the temperature
Q: The scores are $\ln 9$ and 0. Find the probabilities. Then divide all scores by the temperature 2, and by the temperature 0.5.
S: Normal: $e^{\ln 9}=9$ and $e^0=1$. The probabilities are $\frac{9}{10}$ and $\frac{1}{10}$.
S: Temperature 2: $\frac{\ln 9}{2}=\ln 3$, because $3^2=9$. So 3 and 1: $\frac{3}{4}$ and $\frac{1}{4}$.
S: Temperature 0.5: dividing by 0.5 doubles the score: $2\ln 9=\ln 81$. So 81 and 1: $\frac{81}{82}\approx 0.988$.
A: 0.9 and 0.1. With temperature 2: 0.75 and 0.25. With temperature 0.5: about 0.988 and 0.012.
:::

%% exp(2)/(exp(2)+exp(1)+exp(-1)) ~ 0.705
%% exp(1)/(exp(2)+exp(1)+exp(-1)) ~ 0.259
%% exp(-1)/(exp(2)+exp(1)+exp(-1)) ~ 0.035
%% simplify(exp(x+5)/(exp(x+5)+exp(y+5)+exp(z+5))-exp(x)/(exp(x)+exp(y)+exp(z))) == 0
%% simplify(diff(-log(exp(x)/(exp(x)+exp(y)+exp(z))),x)-(exp(x)/(exp(x)+exp(y)+exp(z))-1)) == 0
%% simplify(diff(-log(exp(x)/(exp(x)+exp(y)+exp(z))),y)-exp(y)/(exp(x)+exp(y)+exp(z))) == 0
%% simplify(exp(z)/(exp(z)+1)-1/(1+exp(-z))) == 0
%% -log(0.3) ~ 1.20

## In machine learning

::: note
A language model does this for every word it writes. It gives one score to each word piece it knows, often more than 50,000 of them, and softmax turns them into probabilities. Before that, people often divide all scores by a **temperature**. A low temperature makes the favorite even stronger. A high one gives rare words a better chance.
:::

## Practice

::: practice
Q: The scores are $\ln 3$ and 0. Find both probabilities as decimal numbers.
A: 0.75, 0.25 := [3/(3+1),1/(3+1)] !list !decimal
H: $e^{\ln 3}=3$ and $e^0=1$.
S: The sum is $3+1=4$. So $\frac{3}{4}=0.75$ and $\frac{1}{4}=0.25$.

Q: The model gives $(0.1,0.6,0.3)$, and the second answer is right. Find the gradient for the scores.
A: 0.1, -0.4, 0.3 := [0.1,0.6-1,0.3] !list
H: Prediction minus one-hot.
S: $(0.1,0.6,0.3)-(0,1,0)=(0.1,-0.4,0.3)$

Q: What is the loss in the last question? Give two digits after the point.
A: 0.51 := -log(0.6) !~0.005 !decimal
H: $-\ln$ of the probability of the right answer.
S: $-\ln 0.6\approx 0.51$

Q: The scores are $(\ln 1,\ln 6,\ln 3)$, about $(0,1.79,1.10)$. They give exactly the probabilities $(0.1,0.6,0.3)$ from above, so the gradient is $(0.1,-0.4,0.3)$. Take one step with $\eta=1$. Give two digits after the point.
A: -0.1, 2.19, 0.8 := [0-0.1,log(6)+0.4,log(3)-0.3] !list !~0.0051 !decimal
H: New scores = old scores minus the gradient.
S: $(0,1.79,1.10)-(0.1,-0.4,0.3)=(-0.1,2.19,0.8)$. The right score went up, and the two others went down.
W: 0.1, 1.39, 1.4 :: You added the gradient. Go against it.

Q: You add 100 to every score. What happens to the probabilities?
A: [x] Nothing :: Yes. The factor $e^{100}$ is on top and below, so it cancels.
A: [ ] They all get larger :: They must still add up to 1.
A: [ ] The largest one becomes almost 1 :: That can happen if you **multiply** all scores by a large number and one score is clearly the largest.
S: Softmax depends only on the differences between the scores.

Q: Imagine that the model gives the right answer the probability 1. What is the gradient?
A: [x] A list of zeros :: Yes. Prediction and answer are the same, so there is nothing to change.
A: [ ] A list of ones :: Subtract the one-hot list from the prediction.
A: [ ] It does not exist :: The loss is 0 here, and prediction minus answer is a normal list.
S: $\mathbf{p}=\mathbf{y}$, so $\mathbf{p}-\mathbf{y}$ is zero everywhere. (With real scores, softmax comes only very close to 1, so the gradient gets tiny but is not 0. A computer may still round it to exactly 0.)
:::

## Common mistakes

::: mistakes
Dividing the scores by their sum. => Scores can be negative, or add up to 0. First use $e^z$.
Working out $e^{1000}$ in a program. => The number is too large for a computer. First subtract the largest score from all scores. The result is the same, and nothing gets too large.
Using softmax when several answers can be right at once. => A photo can show a cat and a dog. Then use one sigmoid for each answer.
:::

## On your own

::: own
Q: A model must choose between 4 answers. At the start it knows nothing and gives every answer the same score. What is its loss? After some training the loss is only $\ln 2$ on one question. Which probability does the right answer have now?
A: loss at the start || 1.386 := log(4) !~0.0006
A: probability || 0.5 := exp(-log(2))
S: Equal scores give equal probabilities, $\frac{1}{4}$ each.
S: The loss is $-\ln\frac{1}{4}=\ln 4\approx 1.386$. This is a useful test for a new model that should start with equal scores: if its loss is far from $\ln 4$, look for a mistake. (A model that starts with different scores can have another loss, and nothing has to be wrong.)
S: $-\ln p=\ln 2$ means $p=\frac{1}{2}$.
:::

## Explain it yourself

::: tell
Q: Explain the two steps of softmax to a friend, and why both of them are needed. What happens if you add 10 to all scores?
S: First, $e^z$ makes every score positive, and larger scores stay larger.
S: Then dividing by the sum makes all shares add up to 1. Now they are probabilities.
S: Adding 10 multiplies every $e^z$ by the same number. It cancels in the fraction, so nothing changes.
:::
