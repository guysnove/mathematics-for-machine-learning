---
title: Final Exam
idea: 23 questions, 94 points. The last exam of the book.
needs: ["6.13"]
exam: true
---
This is the last exam. Take paper, a pencil and a calculator with $e$. Plan about 60 minutes. Draw the routes, write the shapes, and check the direction of every step. Enjoy it. You have come a very long way from the apples on the shelf.

## Part A: short questions

::: exam
Q: Find the derivative of $(x^2+1)^3$.
A: 6x(x^2+1)^2 := diff((x^2+1)^3,x) !expr
S: $3(x^2+1)^2\cdot 2x=6x(x^2+1)^2$. See [[6.1]].
P: 2

Q: Let $z=xy$ with $x=t^2$ and $y=t^3$. Find $\frac{dz}{dt}$ at $t=1$.
A: 5 := diff(t^5,t).subs(t,1)
S: Over $x$: $1\times 2$. Over $y$: $1\times 3$. Together 5. See [[6.1]].
P: 2

Q: $\mathbf{f}(x,y)=(3x-y,\ x+2y)$. Give the first row of the Jacobian.
A: 3, -1 := [3,-1] !list
S: The first row belongs to the first output. See [[6.2]].
P: 2

Q: What is the entry in row 1, column 1 of the Hessian of $x^3+y^2$ at $x=2$?
A: 12 := 6*2
S: Two times for $x$: $6x=12$. See [[6.2]].
P: 2

Q: A ReLU had the input $-2$. The slope 7 comes back. Which slope goes further back?
A: 0 := 7*0
S: The input was negative, so the slope is 0. See [[6.3]].
P: 2

Q: Is $x^4+x^2$ convex?
A: [x] Yes :: Yes. The second derivative $12x^2+2$ is always positive.
A: [ ] No :: Work out the second derivative.
A: [ ] Only for $x>0$ :: $12x^2+2$ is positive for every $x$.
S: $12x^2+2>0$ everywhere. See [[6.5]].
P: 2

Q: Let $f(w)=w^2$, $\eta=0.25$, and the start is 8. Where are you after one step?
A: 4 := 8-0.25*16
S: $8-0.25\times 16=4$. See [[6.6]].
P: 2

Q: The Hessian of a bowl has the eigenvalues 1 and 4. Which fixed learning rate is the best one for the worst start?
A: 0.4 := 2/(1+4)
S: $\frac{2}{1+4}=0.4$. See [[6.7]].
P: 2

Q: 12,000 examples, batch size 60. How many steps are in one epoch?
A: 200 := 12000/60
S: $12{,}000\div 60=200$. See [[6.8]].
P: 2

Q: A softmax gives $(0.5,0.3,0.2)$, and the first answer is right. Find the gradient for the scores.
A: -0.5, 0.3, 0.2 := [0.5-1,0.3,0.2] !list
S: Prediction minus answer: $(0.5,0.3,0.2)-(1,0,0)=(-0.5,0.3,0.2)$. See [[6.4]].
P: 2

Q: A weight is 1 and its first gradient is 20. Where is it after one step of Adam with $\eta=0.1$? (Leave out $\varepsilon$.)
A: 0.9 := 1-0.1*20/sqrt(20^2)
S: The first step has the size $\eta$, against the sign of the gradient. See [[6.9]].
P: 2

Q: Which $x$ makes $(x-7)^2$ as small as possible, if $x$ may be at most 9?
A: 7 := Min(7,9)
S: 7 is allowed, so the fence at 9 plays no role. See [[6.11]].
P: 2

Q: Find the L1 norm of $(-2,1,2)$.
A: 5 := 2+1+2
S: $2+1+2=5$. See [[6.12]].
P: 2

Q: Find the best $w$ for $(w-3)^2+4|w|$.
A: 1 := 3-4/2
S: $3-\frac{4}{2}=1$. See [[6.12]].
P: 2
:::

## Part B: several steps

::: exam
Q: Let $z=x^2+xy$ with $x=s+t$ and $y=s-t$. Find $\frac{\partial z}{\partial s}$ at $s=1$, $t=1$.
A: 6 := diff((a+t)^2+(a+t)*(a-t),a).subs({a:1,t:1})
S: $x=2$ and $y=0$. Over $x$: $(2x+y)\cdot 1=4$. Over $y$: $x\cdot 1=2$. Together 6. See [[6.1]].
P: 5

Q: $h=w_1x$, $a=\max(0,h)$, $\hat{y}=w_2a$, $L=(\hat{y}-y)^2$ with $x=2$, $w_1=1$, $w_2=2$, $y=1$.
A: $L=$ || 9 := (4-1)^2
A: $\frac{\partial L}{\partial w_2}$ || 12 := 2*3*2
A: $\frac{\partial L}{\partial w_1}$ || 24 := 2*3*2*2
S: Forward: $h=2$, $a=2$, $\hat{y}=4$, $L=9$. Backward: $\frac{\partial L}{\partial\hat{y}}=6$.
S: For $w_2$: $6\times 2=12$. For $w_1$: $6\times 2\times 2=24$. See [[6.3]].
P: 6

Q: Let $f(x,y)=x^3-12x+y^2$.
A: $x$ of the local minimum || 2 := 2
A: $x$ of the saddle point || -2 := -2
A: Value at the local minimum || -16 := 8-24
S: $3x^2-12=0$ gives $x=2$ and $x=-2$, with $y=0$. The Hessian has $6x$ and 2 on its diagonal.
S: At 2: 12 and 2, a local minimum with the value $8-24=-16$. At $-2$: $-12$ and 2, a saddle. See [[6.2]].
P: 6

Q: Let $f(x,y)=x^2+4y^2$. Start at $(1,1)$ with $\eta=0.2$.
A: After one step || 0.6, -0.6 := list(V(1,1)-V(2,8)/5) !list
A: After two steps || 0.36, 0.36 := [0.6*0.6,(-0.6)*(-0.6)] !list
S: The factors are $1-0.4=0.6$ for $x$ and $1-1.6=-0.6$ for $y$. See [[6.6]].
P: 5

Q: Find the largest value of $x+y$ under the condition $x^2+4y^2=5$.
A: 2.5 := 2+1/2
S: $(1,1)=\lambda(2x,8y)$, so $x=4y$. Then $20y^2=5$ and $y=0.5$, $x=2$. The value is 2.5. See [[6.10]].
P: 5

Q: Make $f=(x-4)^2+(y-3)^2$ as small as possible, if $x+y$ may be at most 5. Write the condition as $g=x+y-5\le 0$. Then check your point with all four KKT tests.
A: Best point || 3, 2 := list(M([1,-1],[1,1]).inv()*V(1,5)) !list
A: $g$ at this point || 0 := 3+2-5
A: $\nabla f$ at this point || -2, -2 := [2*(3-4),2*(2-3)] !list
A: $\lambda$ || 2 := -2*(3-4)
S: Without the fence, the best point is $(4,3)$. But $4+3=7$ is more than 5, so you must stand at the fence: $x+y=5$.
S: Balance: $2(x-4)+\lambda=0$ and $2(y-3)+\lambda=0$. So $x-4=y-3$, which gives $x=y+1$. With $x+y=5$ you get $(3,2)$.
S: Test 1, allowed: $g=3+2-5=0$. Test 2, the fence only pushes: $\lambda=-2(3-4)=2\ge 0$.
S: Test 3, balance: $\nabla f=(-2,-2)$ and $\lambda\nabla g=2(1,1)=(2,2)$. The sum is $(0,0)$. Test 4: $\lambda\cdot g=2\times 0=0$.
S: All four tests are passed, and $f$ and $g$ are convex. So $(3,2)$ is the best allowed point. See [[6.11]].
P: 6
:::

## Part C: train a model

::: exam
Q: Fit $\hat{y}=wx$ to the points $(1,1)$, $(2,2)$, $(3,2)$. The loss is $L(w)=\frac{1}{3}\sum(wx_i-y_i)^2$.
A: The derivative at $w=0$, as a fraction || -22/3 := 2*(-1-4-6)/3 !fraction
A: The best $w$, as a fraction || 11/14 := 11/14 !fraction
A: Gradient of the single example $(3,2)$ at $w=0$ || -12 := 2*3*(0-2)
S: $L'(w)=\frac{2}{3}\sum x_i(wx_i-y_i)=\frac{2}{3}(14w-11)$. At 0 this is $-\frac{22}{3}$.
S: $14w=11$ gives $w=\frac{11}{14}$. The single example: $2\times 3\times(0-2)=-12$. See [[6.8]].
P: 11

Q: One neuron: $z=wx+b$, $a=\sigma(z)$, $L=(a-y)^2$ with $x=1$, $y=1$, $w=0$, $b=0$, $\eta=2$.
A: Loss before the step || 0.25 := (0.5-1)^2
A: $\frac{\partial L}{\partial w}$ || -0.25 := 2*(0.5-1)*0.25
A: New $w$ (the new $b$ is the same) || 0.5 := 0+2*0.25
A: New loss, three digits after the point || 0.072 := (1/(1+exp(-1))-1)^2 !~0.0005 !decimal
S: $a=\sigma(0)=0.5$, so $L=0.25$. The slope is $2\times(-0.5)\times 0.25\times 1=-0.25$, for $w$ and for $b$.
S: Both become $0+2\times 0.25=0.5$. Then $z=1$, $a\approx 0.731$, and $L\approx 0.072$. See [[6.13]].
P: 12

Q: The weights without a penalty are $\mathbf{c}=(3,-4,0,12)$. The loss is $\|\mathbf{w}-\mathbf{c}\|_2^2$ plus a penalty.
A: Length (L2 norm) of $\mathbf{c}$ || 13 := sqrt(9+16+144)
A: Best $\mathbf{w}$ with the penalty $8\|\mathbf{w}\|_1$ || 0, 0, 0, 8 := [Max(0,3-4),0,0,12-4] !list
A: Best $\mathbf{w}$ with the penalty $1\cdot\|\mathbf{w}\|_2^2$ || 1.5, -2, 0, 6 := [3/2,-4/2,0,12/2] !list
S: $\sqrt{9+16+144}=\sqrt{169}=13$.
S: The loss is a sum with one part for each weight, so you can solve each part alone. Lasso: each weight moves 4 towards 0 and stops there. Ridge: each weight is divided by $1+1=2$. See [[6.12]].
P: 10
:::

::: note Where to go from here
You now have most of the mathematics that books on machine learning expect from their readers. Two subjects are still missing: probability and statistics. Learn them next. Then take one of the books on the page [What to read next](../../next.md) and start. When you meet a formula, read it as you learned here: what goes in, what comes out, which shapes, and which way is down. And if something is not clear, the learning graph of this book shows you which lesson to open again.
:::

%% solve(diff((w-1)**2+(2*w-2)**2+(3*w-2)**2,w),w) == [11/14]
%% 2**2+4*(1/2)**2 == 5
