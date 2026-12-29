---
title: "Review: Train a Model"
idea: Data, model, loss, gradient, step. Put the whole book to work.
needs: ["6.4", "6.8", "6.10"]
terms:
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

Each point has two features. The model works out $z=w_1x_1+w_2x_2+b$ and then $\sigma(z)$, the probability of "yellow". This is **logistic regression**. The loss is the log loss from [[4.5]].

::: sim trainer
Teach a line to separate
Each press moves the weights against the gradient. Points with a pink ring are on the wrong side. Do more steps always help? Can a straight line get all points right?
:::

The gradient has a beautifully simple form. For each example it is

$$(\sigma(z)-y)\,\mathbf{x}$$

The error times the input. It is the same "prediction minus answer" as for softmax in [[6.4]].

::: rule Right is not the same as sure
Take a yellow point. A model that says "yellow with 80%" is right. A model that says "yellow with 95%" is right too, but its loss is smaller: $-\ln 0.95\approx 0.05$ instead of $-\ln 0.8\approx 0.22$.

The gradient looks at the probability, not at right or wrong. So the weights keep changing, even when every point is on the correct side.
:::

Go back to the experiment and look at both numbers. When all 16 points are right, take 50 more steps. The number of right points can't grow any more, but the error still falls. Does this mean that the model also got better for new points? You can't tell from here. For that you need data that it has not seen, as in [[6.10]].

## Second model: a small neural network

A line can't bend. A network can. This one has eight hidden parts. Each of them is a small S-shaped step. Together they can copy a wave.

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
S: The largest second derivative is 8. So $\eta<\frac{2}{8}=0.25$.
S: The gradient is $(2,8)$, and $(1,1)-0.2(2,8)=(0.6,-0.6)$.
A: $\eta$ must be below 0.25. The step goes to $(0.6,-0.6)$: the steep direction jumps over the valley.
:::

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
A: [ ] The learning rate is too small. :: Then both losses would fall slowly.
A: [x] The model learns the noise by heart. :: Yes. This is overfitting.
A: [ ] The gradient has the wrong sign. :: Then the training loss would rise.
S: The model gets better only on what it has already seen. Stop earlier, or use more regularization or more data.
:::

## Common mistakes

::: mistakes
Judging a model by its error on the training data. => Use data that it has never seen.
Changing the weights before all slopes are known. => First the whole backward pass, then one step for all weights together.
:::
