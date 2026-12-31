---
title: "Review: Train a Model"
idea: Data, model, loss, gradient, step. Put the whole book to work.
needs: ["6.4", "6.7", "6.9", "6.11", "6.12"]
terms:
  binary cross-entropy: "The log loss for a yes-or-no answer: −ln of the probability that the model gave to the right answer."
  logistic regression: "A model that gives a probability: the sigmoid of a weighted sum."
---
You started this book by counting apples. Now you will train two models. Almost nothing here is new. Nearly every part has been a lesson before.

## Five steps, always the same

::: rule How a model learns
1. **Data:** rows of numbers, and the right answers.
2. **Model:** a function with weights.
3. **Loss:** one number that says how wrong it is.
4. **Gradient:** how the loss changes with each weight.
5. **Step:** move all weights a little against the gradient. Go back to 3.
:::

## First model: blue or yellow?

Each point has two features. The model works out $z=w_1x_1+w_2x_2+b$ and then $\sigma(z)$, the probability of "yellow". This is **logistic regression**. The number $b$ is the bias from [[6.3]].

Now the loss. Write $p=\sigma(z)$ for the prediction, and $y$ for the right answer: 1 for yellow and 0 for blue. This is the log loss from [[4.5]], for one point:

::: rule Loss for a yes-or-no answer
$$L=-\left(y\ln p+(1-y)\ln(1-p)\right)$$
:::

It looks complicated, but one of the two parts is always 0.

- For a yellow point, $y=1$ and only $-\ln p$ is left. With $p=0.8$ the loss is $-\ln 0.8\approx 0.22$.
- For a blue point, $y=0$ and only $-\ln(1-p)$ is left. With the same $p=0.8$ the model is wrong, and the loss is $-\ln 0.2\approx 1.61$.

So the loss is small when the model gives a high probability to the right color. For all points together, take the mean. This is also called **binary cross-entropy**. It is the softmax loss from [[6.4]], with only two answers.

::: sim trainer
Teach a line to separate
Each press moves the weights against the gradient. Points with a pink ring are on the wrong side. Do more steps always help? Can a straight line get all points right?
:::

The gradient has a beautifully simple form. For each example it is

$$(\sigma(z)-y)\,\mathbf{x}$$

Where does it come from? Go back step by step. Take a yellow point, so $L=-\ln\sigma(z)$. The derivative for $z$ is $-\frac{\sigma'(z)}{\sigma(z)}$. With $\sigma'=\sigma(1-\sigma)$ from [[6.1]], this is $-(1-\sigma(z))=\sigma(z)-1$, and that is $\sigma(z)-y$. For a blue point the same steps give $\sigma(z)$, which is again $\sigma(z)-y$. Then use the rules from [[6.3]]: times $\mathbf{x}$ for the weights, and just $\sigma(z)-y$ for the bias.

So it is the error times the input. It is the same "prediction minus answer" as for softmax in [[6.4]].

::: rule Right is not the same as sure
Take a yellow point. A model that says "yellow with 80%" is right. A model that says "yellow with 95%" is right too, but its loss is smaller: $-\ln 0.95\approx 0.05$ instead of $-\ln 0.8\approx 0.22$.

The gradient looks at the probability, not at right or wrong. So the weights keep changing, even when every point is on the correct side.
:::

Go back to the experiment and look at both numbers. When all 16 points are right, take 50 more steps. The number of right points can't grow any more, but the error still falls. Does this mean that the model also got better for new points? You can't tell from here. For that you need data that it has not seen, as in [[6.12]].

## Second model: a small neural network

A line can't bend. A network can. It also has another job. The first model predicts a color, so its output is a probability. This one predicts a **height**, and a height can be negative. So two things change:

- **The parts.** The network has eight hidden parts. Each one has the form $v\tanh(wx+b)$. The function $\tanh$ is a smooth S-shaped step, like the sigmoid, but between $-1$ and 1. The weight $v$ makes the step higher, or turns it around.
- **The loss.** Log loss needs probabilities. For heights, use the mean of the squared errors.

Add the eight steps and one more bias, and you have the curve. Together they can copy a wave.

::: sim tinynet
A network learns a curve
The blue points are the data. Press "500 steps" several times. The thin lines are the hidden parts. The curve is their sum, moved up or down by one more number, the bias. Watch how it finds the data.
:::

Behind the button is exactly what you know: a forward pass, a backward pass, a step with momentum. Models with billions of weights are trained in the same way.

## Where each chapter helped

| In the training | You learned it in |
|---|---|
| Weighted sum, mean of the errors | Chapters 1 and 2 |
| Training set and test set don't overlap | Chapter 3 |
| Derivative, chain rule, log loss | Chapter 4 |
| Vectors, matrices, shapes | Chapter 5 |
| Backpropagation, steps, regularization | Chapter 6 |

## Worked examples

::: example Train one neuron for one step
Q: $a=\sigma(wx)$ with $x=2$, $w=0$. The right answer is 1, the loss is $(a-1)^2$, and $\eta=1$. Take one step. How does the loss change?
S: Forward: $a=\sigma(0)=0.5$ and the loss is 0.25.
S: Backward: $2(a-1)\cdot a(1-a)\cdot x=2\times(-0.5)\times 0.25\times 2=-0.5$.
S: Step: $w=0-1\times(-0.5)=0.5$.
S: New: $a=\sigma(1)\approx 0.731$, and the loss is $(0.731-1)^2\approx 0.072$.
A: The loss falls from 0.25 to about 0.07.
:::

::: example Will it converge?
Q: The loss is $f(x,y)=x^2+4y^2$. Which learning rates work? Take one step from $(1,1)$ with $\eta=0.2$.
S: The Hessian has the eigenvalues 2 and 8. The largest one sets the limit ([[6.7]]): $\eta<\frac{2}{8}=0.25$.
S: The gradient is $(2,8)$, and $(1,1)-0.2(2,8)=(0.6,-0.6)$.
A: $\eta$ must be below 0.25. The step goes to $(0.6,-0.6)$: the steep direction jumps over the valley.
:::

::: example A hidden unit with a bias, all by hand
Q: A network computes $h=w_1x+b$, $a=\max(0,h)$ and $\hat{y}=w_2a$, with $L=(\hat{y}-y)^2$. Here $x=2$, $w_1=1$, $b=-1$, $w_2=2$ and $y=4$. Take one step with $\eta=0.01$. How does the loss change?
S: Forward: $h=2-1=1$, $a=1$, $\hat{y}=2$ and $L=(2-4)^2=4$.
S: Backward: $\frac{\partial L}{\partial\hat{y}}=-4$. For $w_2$: $-4\times 1=-4$. For $a$ and $h$: $-4\times 2=-8$.
S: For $w_1$: $-8\times 2=-16$. For $b$: $-8$.
S: Step: $w_1=1+0.16=1.16$, $b=-1+0.08=-0.92$ and $w_2=2+0.04=2.04$.
S: New: $h=2.32-0.92=1.4$, $\hat{y}=2.04\times 1.4=2.856$, and $L=(2.856-4)^2\approx 1.31$.
A: The loss falls from 4 to about 1.31.
:::

%% -log(0.8) ~ 0.22
%% -log(0.2) ~ 1.61
%% simplify(diff(-log(1/(1+exp(-z))),z)-(1/(1+exp(-z))-1)) == 0
%% simplify(diff(-log(1-1/(1+exp(-z))),z)-1/(1+exp(-z))) == 0
%% (1/(1+exp(-1))-1)**2 ~ 0.072
%% 1/(1+exp(-1)) ~ 0.731
%% V(1,1)-V(2,8)/5 == V(3/5,-3/5)
%% simplify(diff(-(c*log(1/(1+exp(-w*x)))+(1-c)*log(1-1/(1+exp(-w*x)))),w)-(1/(1+exp(-w*x))-c)*x) == 0

## Mixed practice

::: practice
Q: Let $z=x^2+y^2$ with $x=2t$ and $y=t+1$. Find $\frac{dz}{dt}$ at $t=1$.
A: 12 := diff((2*t)^2+(t+1)^2,t).subs(t,1)
H: At $t=1$: $x=2$ and $y=2$.
S: Over $x$: $2\times 2\times 2=8$. Over $y$: $2\times 2\times 1=4$. Together 12.

Q: $h=w_1x$, $a=\max(0,h)$, $\hat{y}=w_2a$, $L=(\hat{y}-y)^2$ with $x=1$, $w_1=2$, $w_2=-1$, $y=1$.
A: $\frac{\partial L}{\partial w_2}$ || -12 := 2*(-2-1)*2
A: $\frac{\partial L}{\partial w_1}$ || 6 := 2*(-2-1)*(-1)*1
H: $\hat{y}=-2$, so $\frac{\partial L}{\partial\hat{y}}=-6$.
S: For $w_2$: $-6\times a=-6\times 2=-12$.
S: For $w_1$: $-6\times w_2\times x=-6\times(-1)=6$.

Q: Logistic regression predicts 0.9, but the right answer is 0. The input is $\mathbf{x}=(2,-1)$. What is the gradient of the log loss for $\mathbf{w}$?
A: 1.8, -0.9 := [0.9*2,-0.9] !list
H: (prediction − answer) times input.
S: $(0.9-0)(2,-1)=(1.8,-0.9)$

Q: All training points are already on the correct side. You train 50 more steps, and the loss still falls. Why?
A: [ ] There must be a bug, because nothing is wrong any more. :: The loss does not count wrong points. It looks at the probabilities.
A: [x] The probabilities of the right answers still move closer to 1. :: Yes. The gradient is the prediction minus the answer, and 0.9 is not yet 1.
A: [ ] The accuracy is still growing. :: All points are right already, so the accuracy can't grow.
S: For a yellow point with the probability 0.9, the difference is $0.9-1=-0.1$. This is not 0, so the weights still change.

Q: A softmax gives $(0.7,0.1,0.2)$, and the third answer is right. Find the gradient for the scores.
A: 0.7, 0.1, -0.8 := [0.7,0.1,0.2-1] !list
H: Prediction minus one-hot.
S: $(0.7,0.1,0.2)-(0,0,1)=(0.7,0.1,-0.8)$

Q: 80,000 examples, batch size 400, 3 epochs. How many steps?
A: 600 := 80000/400*3
H: First the steps in one epoch.
S: $80{,}000\div 400=200$, and three times this is 600.

Q: Find the minimum of $x^2+y^2$ if $2x+y=5$.
A: Point || 2, 1 := [2,1] !list
A: Value || 5 := 4+1
H: $(2x,2y)=\lambda(2,1)$
S: $x=2y$, so $5y=5$ and $y=1$, $x=2$. The value is $4+1=5$.

Q: The error is $(w-8)^2$. Which $w$ is best with the penalty $6|w|$?
A: 5 := 8-6/2
H: $8-\frac{\lambda}{2}$
S: $8-3=5$

Q: The loss on the training data falls, but the loss on the data kept aside rises. What is happening?
A: [ ] The learning rate is too small. :: That makes the training slow. It does not explain why the two losses go in different directions.
A: [x] The model probably starts to learn the noise by heart. :: Yes. If this goes on for a while, it is the typical sign of overfitting.
A: [ ] The gradient has the wrong sign. :: Then the training loss would rise.
S: The model gets better only on what it has already seen. One bad value can be chance, but a lasting rise is a warning. Stop earlier, or use more regularization or more data.

Q: The right answer is $y=0$, and the model predicts $p=0.1$. How large is the log loss? Give three digits after the point.
A: 0.105 := -log(0.9) !~0.0005 !decimal
H: Only the part with $1-y$ is left.
S: $L=-\ln(1-0.1)=-\ln 0.9\approx 0.105$. The model was right and quite sure, so the loss is small.
W: 2.303 :: This is $-\ln 0.1$. It would be right for $y=1$.
:::

## Common mistakes

::: mistakes
Judging a model by its error on the training data. => Use data that it has never seen.
Changing the weights before all slopes are known. => First the whole backward pass, then one step for all weights together.
:::

## On your own

::: own
Q: **Train a whole model by hand.** There are three points. For $x=-1$ and for $x=0$ the answer is 0, and for $x=1$ the answer is 1. The model is $p=\sigma(wx+b)$ with the log loss. Start with $w=0$ and $b=0$, and use the learning rate 1.

1. What is the mean loss at the start? (Three digits after the point.)
2. Find the mean gradient for $w$ and for $b$, over all three points.
3. Take one step. What are $w$ and $b$ now?
4. The model has never seen $x=2$. Which probability does it give for the answer 1? (Three digits after the point.)
A: mean loss || 0.693 := log(2) !~0.0006 !decimal
A: gradient for w || -1/3 := ((1/2)*(-1)+(1/2)*0+(-1/2)*1)/3
A: gradient for b || 1/6 := (1/2+1/2-1/2)/3
A: new w || 1/3 := 0+1/3
A: new b || -1/6 := 0-1/6
A: p for x = 2 || 0.622 := 1/(1+exp(-1/2)) !~0.0006 !decimal
S: With $w=0$ and $b=0$, every $z$ is 0, and every $p$ is $\sigma(0)=\frac{1}{2}$. Each loss is $-\ln\frac{1}{2}=\ln 2\approx 0.693$, and so is the mean.
S: The differences $p-y$ are $\frac{1}{2}$, $\frac{1}{2}$ and $-\frac{1}{2}$.
S: For $w$, multiply each difference by its $x$: $-\frac{1}{2}$, 0 and $-\frac{1}{2}$. The mean is $-\frac{1}{3}$.
S: For $b$, take the mean of the differences: $\frac{1}{2}\div 3=\frac{1}{6}$.
S: Go against the gradient: $w=0+\frac{1}{3}$ and $b=0-\frac{1}{6}$.
S: For $x=2$: $z=\frac{2}{3}-\frac{1}{6}=\frac{1}{2}$ and $\sigma\left(\frac{1}{2}\right)\approx 0.622$.
S: The model gives the answer 1 a bit more than a half. Nobody has told us the right answer for $x=2$, so we can't say if this is correct. But it fits the data: the only point with the answer 1 was on the right side. You have done, by hand, what training programs do again and again.
:::

## Explain it yourself

::: tell
Q: Somebody asks you: "How does a machine learn?" Explain it in your own words, with the five steps from this lesson. Name one piece of mathematics for each step.
S: Data and model: rows of numbers go into a function with weights. This needs vectors and matrices.
S: Loss: one number says how wrong the model is, for example with a logarithm or a square.
S: Gradient and step: the chain rule says how the loss changes with each weight. Then every weight moves a little against it, again and again.
:::
