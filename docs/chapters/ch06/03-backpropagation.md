---
title: Backpropagation
idea: Go forward to find the error, then go backward to find out who is responsible.
needs: ["6.2", "5.5"]
terms:
  bias: "A number that a layer adds after multiplying: h = wx + b. It is learned like a weight."
  forward pass: "Working out the output and the loss from the input."
  backward pass: "Working out the derivative of the loss for every weight, from the end to the start."
  backpropagation: "The chain rule, done from the loss back to the weights, with every result used again."
  ReLU: "The function max(0, h). It lets positive numbers through and turns negative ones into 0."
---
A team of five people makes a product, one after the other. The product is bad. Who must change something, and how much? You start at the end and go back: the last person did this, the one before did that. Each one gets a share of the blame. Networks learn in the same way.

## The smallest deep network

It has two weights in a row and a bend between them:

$$h=w_1x\qquad a=\max(0,h)\qquad\hat{y}=w_2a\qquad L=(\hat{y}-y)^2$$

The bend $\max(0,h)$ is called **ReLU**. Without a bend, two layers would be nothing more than one matrix. With it, a network can make curves.

## Forward, then backward

::: sim backprop
Follow the numbers
Press "Next step". Yellow numbers go forward. Pink numbers come back. Then make w₁ negative and do it again. What happens to the slopes?
:::

**Forward pass.** With $x=2$, $w_1=3$, $w_2=0.5$ and the right answer $y=1$: $h=6$, $a=6$, $\hat{y}=3$, and the loss is $(3-1)^2=4$.

**Backward pass.** Start at the loss and go back, one step at a time:

- $\frac{\partial L}{\partial\hat{y}}=2(\hat{y}-y)=4$
- $\frac{\partial L}{\partial w_2}=4\times a=24$
- $\frac{\partial L}{\partial a}=4\times w_2=2$
- The bend: $h$ is positive, so the slope is 1. $\frac{\partial L}{\partial h}=2$
- $\frac{\partial L}{\partial w_1}=2\times x=4$

Look at the first 4. It is used two times. Multiplied by $a$ it gives the slope for $w_2$, and there this branch ends. Multiplied by $w_2$ it gives the slope for $a$, and only this branch goes further back, through the bend to $w_1$. Every slope uses results that are already known, so nothing is worked out twice. This is **backpropagation**.

::: rule Three local rules
Times a weight, $h=wx$: the slope for $w$ is (slope of $h$) times $x$. The slope for $x$ is (slope of $h$) times $w$.

ReLU: pass the slope on if the input was positive. Otherwise pass on 0. (Exactly at 0, ReLU has a corner and no derivative. Programs simply use 0 there.)

A value that is used in several places: add the slopes that come back.
:::

::: why why these local rules are enough
Each step of a network is a small function. The slope that comes back says how the loss reacts to the **output** of this step. Now you want to know how it reacts to an **input**. That is the chain rule: slope of the output, times the derivative of the output for this input.

For $h=wx$, the derivative for $w$ is $x$, and the derivative for $x$ is $w$. For the ReLU it is 1 or 0. For a value that is used in several places there are several routes, and routes are added, as in [[6.1]].

So no step needs to know the whole network. It needs only its own inputs and the slope that comes back.
:::

::: ask
Q: A slope of 5 comes back to a ReLU. In the forward pass, its input was $-1$. Which slope goes further back?
A: 0 := 5*0
H: What did the ReLU do with the $-1$?
S: The output was 0 and stays 0 for small changes. So the slope is $5\times 0=0$.
W: 5 :: It would be 5 for a positive input.
:::

## One more number: the bias

Most layers do not only multiply. They also add a number of their own, the **bias** $b$:

$$h=wx+b$$

What is it good for? Without a bias, the input $x=0$ always gives $h=0$, whatever the weight is. In the line $y=mx+b$ from [[2.10]], the $b$ moves the line up or down. Here it does the same, and so it moves the place where the ReLU bends.

The bias is learned like a weight. If $b$ grows by a little, $h$ grows by exactly as much. So $\frac{\partial h}{\partial b}=1$.

::: rule Slope for a bias
The slope for $b$ is simply the slope that comes back to $h$. There is no input to multiply with.
:::

For example, $x=2$, $w=3$ and $b=-4$ give $h=2$. If the slope 5 comes back, the slope for $w$ is $5\times 2=10$, and the slope for $b$ is 5.

## Why backward?

You could also change each weight a little and look at the loss. With a million weights, you would need a million forward passes. Backpropagation needs one pass forward and one pass back, and then you know **all** slopes. The price is memory: you must keep the numbers of the forward pass.

## With matrices

For a layer $\mathbf{z}=W\mathbf{x}$, call the slopes that come back $\boldsymbol\delta$. Then

$$\frac{\partial L}{\partial W}=\boldsymbol\delta\,\mathbf{x}^T\qquad\frac{\partial L}{\partial\mathbf{x}}=W^T\boldsymbol\delta$$

Look at the shapes. If $W$ is $3\times 2$, then $\boldsymbol\delta$ is $3\times 1$ and $\mathbf{x}^T$ is $1\times 2$. The product is $3\times 2$, just like $W$. If the layer has biases, $\mathbf{z}=W\mathbf{x}+\mathbf{b}$, then $\frac{\partial L}{\partial\mathbf{b}}=\boldsymbol\delta$. The transpose in the second formula carries the slopes back.

## Trust, but check

Change $w_1$ from 3 to 3.01. The loss becomes $(3.01\times 2\times 0.5-1)^2=4.0401$. The change divided by 0.01 is 4.01, very close to 4. This test is called a **gradient check**. It has found many bugs.

## Worked examples

::: example Used two times
Q: Let $f=xy+y$ at $x=4$, $y=2$. Find both derivatives.
S: $\frac{\partial f}{\partial x}=y=2$
S: $y$ is used two times. From $xy$ comes $x=4$, and from $+y$ comes 1.
S: Add them: $4+1=5$.
A: 2 and 5.
:::

::: example A layer
Q: $W=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $\mathbf{x}=(1,1)$, and the slopes $\boldsymbol\delta=(2,0)$ come back. Find $\frac{\partial L}{\partial W}$ and $\frac{\partial L}{\partial\mathbf{x}}$.
S: $\boldsymbol\delta\mathbf{x}^T=\begin{pmatrix}2\times 1&2\times 1\\0\times 1&0\times 1\end{pmatrix}=\begin{pmatrix}2&2\\0&0\end{pmatrix}$
S: $W^T\boldsymbol\delta=\begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}2\\0\end{pmatrix}=\begin{pmatrix}2\\4\end{pmatrix}$
A: $\begin{pmatrix}2&2\\0&0\end{pmatrix}$ and $(2,4)$.
:::

::: example One weight, used two times
Q: A network uses the same weight twice: $a=wx$ and $\hat{y}=wa$, with $L=(\hat{y}-y)^2$. Here $x=2$, $w=3$ and $y=10$. Find $\frac{\partial L}{\partial w}$.
S: Forward: $a=6$, $\hat{y}=18$ and $L=64$.
S: Backward: $\frac{\partial L}{\partial\hat{y}}=2\times 8=16$.
S: The second use, $\hat{y}=wa$: $16\times a=16\times 6=96$. And back to $a$: $16\times w=48$.
S: The first use, $a=wx$: $48\times x=48\times 2=96$.
S: Add both: $96+96=192$. Check: $L=(2w^2-10)^2$, so $L'=2(2w^2-10)\cdot 4w$, and at $w=3$ this is $2\times 8\times 12=192$.
A: 192.
:::

%% diff((w*3+b-5)**2,b).subs({w:2,b:1}) == 4
%% diff((w*3+b-5)**2,w).subs({w:2,b:1}) == 12
%% diff((p*2*q-1)**2,p).subs({p:3,q:1/2}) == 4
%% diff((p*2*q-1)**2,q).subs({p:3,q:1/2}) == 24
%% (3.01*2*0.5-1)**2 == 4.0401
%% V(2,0)*V(1,1).T == M([2,2],[0,0])
%% M([1,2],[0,1]).T*V(2,0) == V(2,4)

## In machine learning

::: note
When you write `loss.backward()` in PyTorch, exactly this happens: the program walks back through all steps and applies the local rules. It is one line of code, and now you know what is inside.
:::

## Practice

::: practice
Q: $h=w_1x$, $\hat{y}=w_2h$, $L=(\hat{y}-y)^2$ with $x=1$, $w_1=2$, $w_2=3$, $y=4$. There is no bend.
A: Loss $L$ || 4 := (6-4)^2
A: $\frac{\partial L}{\partial w_2}$ || 8 := diff((p*q-4)^2,q).subs({p:2,q:3})
A: $\frac{\partial L}{\partial w_1}$ || 12 := diff((p*q-4)^2,p).subs({p:2,q:3})
H: Forward: $h=2$, $\hat{y}=6$. Then $\frac{\partial L}{\partial\hat{y}}=2(6-4)$.
S: $L=(6-4)^2=4$ and $\frac{\partial L}{\partial\hat{y}}=4$.
S: For $w_2$: $4\times h=8$. For $w_1$: $4\times w_2\times x=12$.

Q: Let $f=xy+x$ at $x=3$, $y=2$. Find $\frac{\partial f}{\partial x}$.
A: 3 := 2+1
H: $x$ is used two times.
S: From $xy$ comes $y=2$, and from $+x$ comes 1. Together 3.
W: 2 :: You forgot the second place where $x$ is used.

Q: $W$ has the size $5\times 8$. What is the size of $\frac{\partial L}{\partial W}$?
A: [x] $5\times 8$ :: Yes. There is one slope for each weight.
A: [ ] $8\times 5$ :: The gradient has the same shape as the weights.
A: [ ] $5\times 5$ :: $\boldsymbol\delta$ is $5\times 1$ and $\mathbf{x}^T$ is $1\times 8$.
S: $(5\times 1)(1\times 8)$ gives $5\times 8$, one slope for each weight.

Q: $W=\begin{pmatrix}2&0\\1&1\end{pmatrix}$ and $\boldsymbol\delta=(1,-1)$. Find $W^T\boldsymbol\delta$.
A: 1, -1 := list(M([2,0],[1,1]).T*V(1,-1)) !list
H: First write $W^T=\begin{pmatrix}2&1\\0&1\end{pmatrix}$.
S: $2-1=1$ and $0-1=-1$.

Q: Why does backpropagation go backward and not forward?
A: [ ] Because the input is not known :: The input is known before the forward pass.
A: [x] Because one backward pass gives the slopes for all weights :: Yes. There is one loss but there are many weights.
A: [ ] Because matrices can only be multiplied from the right :: This is not true.
S: There is only one output, the loss. Going back from it, every result can be used again for all earlier weights.

Q: $h=wx+b$ and $L=(h-y)^2$ with $x=3$, $w=2$, $b=1$, $y=5$.
A: $\frac{\partial L}{\partial w}$ || 12 := 2*(2*3+1-5)*3
A: $\frac{\partial L}{\partial b}$ || 4 := 2*(2*3+1-5)
H: First go forward: what is $h$? Then find the slope for $h$.
S: $h=7$, so the slope for $h$ is $2(7-5)=4$.
S: For $w$: $4\times 3=12$. For $b$: 4.
:::

## Common mistakes

::: mistakes
Overwriting a slope when a value is used two times. => Add both slopes.
Using $W\boldsymbol\delta$ to go back. => It is $W^T\boldsymbol\delta$. Check the shapes.
:::

## On your own

::: own
Q: A network adds two paths: $a=\max(0,wx)$ and $\hat{y}=a+x$, with $L=(\hat{y}-y)^2$. Here $x=2$, $w=1.5$ and $y=4$. Find $\hat{y}$, $\frac{\partial L}{\partial w}$ and $\frac{\partial L}{\partial x}$.
A: y-hat || 5 := 1.5*2+2
A: slope for w || 4 := 2*(5-4)*2
A: slope for x || 5 := 2*(5-4)*1.5+2*(5-4)
S: Forward: $wx=3$, so $a=3$ and $\hat{y}=5$. The loss is 1.
S: Backward: $\frac{\partial L}{\partial\hat{y}}=2$. The sum passes it on to both paths: 2 for $a$, and 2 for the direct path of $x$.
S: The ReLU passes on 2. For $w$: $2\times x=4$. For $x$ over this path: $2\times w=3$.
S: $x$ is used two times. Add: $3+2=5$. (Networks with such direct paths are called residual networks.)
:::

## Explain it yourself

::: tell
Q: Why does backpropagation start at the loss and go backward? Explain it with the team of five people.
S: The loss at the end tells how bad the product is. Only there do you know that something must change.
S: Each person gets a message from the next person: how did your output change the loss? With this, and with the numbers from their own step, everybody can work out what to change, and what to pass back.
S: So one pass back is enough. In the example, the 4 that came back was used two times: once for $w_2$, and once to pass a slope on to $a$.
:::
