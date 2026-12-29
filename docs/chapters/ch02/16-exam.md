---
title: Chapter Exam
idea: 18 questions, 75 points. Check your algebra before you go on.
needs: ["2.15"]
exam: true
---
Take paper, a pencil and a calculator with a log key. Plan about 50 minutes. At the end, press "Check the whole exam" to see your points and all solutions. A question with several boxes gives you points for every correct box.

## Part A: short questions

::: exam
Q: What is $2a^2-b$ for $a=-3$ and $b=4$?
A: 14 := 2*(-3)^2-4
S: $2\times 9-4=14$. See [[2.1]].
P: 2

Q: Simplify $7x-3(x-2)$.
A: 4x+6 := 7*x-3*(x-2) !expr !expanded
S: $7x-3x+6=4x+6$. See [[2.3]].
P: 2

Q: Solve $3x-4=11$.
A: $x=$ || 5 := (11+4)/3
S: $3x=15$, so $x=5$. See [[2.4]].
P: 2

Q: Solve $5-2x\ge 13$.
A: [ ] $x\ge -4$ :: You divide by $-2$, so the sign must turn around.
A: [x] $x\le -4$ :: Yes. $-2x\ge 8$, and dividing by $-2$ turns the sign around.
A: [ ] $x\le 4$ :: Check the sign: 8 divided by $-2$ is $-4$.
S: $-2x\ge 8$, so $x\le -4$. See [[2.5]].
P: 2

Q: What is the coefficient of $x^2$ in $4-x^2+3x$?
A: -1 := -1
S: The term is $-x^2$, which means $-1x^2$. See [[2.2]].
P: 2

Q: Let $f(x)=x^2+3$. Find $f(-2)$.
A: 7 := (-2)^2+3
S: $(-2)^2+3=7$. See [[2.9]].
P: 2

Q: What is the slope of $y=-2x+9$?
A: -2 := -2
S: The number in front of $x$ is the slope. See [[2.10]].
P: 2

Q: $\log_2 64$
A: 6 := log(64,2)
S: $2^6=64$. See [[2.12]].
P: 2

Q: $\sum_{i=1}^{5}(2i+1)$
A: 35 := 3+5+7+9+11
S: $3+5+7+9+11=35$. See [[2.13]].
P: 2

Q: $\frac{5!}{3!}$
A: 20 := factorial(5)/factorial(3)
S: $5\times 4=20$. See [[2.14]].
P: 2
:::

## Part B: several steps

::: exam
Q: Solve $2(3x-1)=4x+10$.
A: $x=$ || 6 := solve(2*(3*x-1)-4*x-10,x)[0]
S: $6x-2=4x+10$, so $2x=12$ and $x=6$. See [[2.4]].
P: 5

Q: Solve $3x+2y=16$ and $x+y=6$.
A: $x=$ || 4 := solve([3*x+2*y-16,x+y-6],[x,y])[x]
A: $y=$ || 2 := solve([3*x+2*y-16,x+y-6],[x,y])[y]
S: Two times the second one is $2x+2y=12$. Subtract it from the first: $x=4$. Then $y=2$. See [[2.6]].
P: 5

Q: Solve two quadratic equations. Type both solutions each time.
A: $x^2-2x-15=0$ || -3, 5 := solve(x^2-2*x-15,x) !set
A: $2x^2+3x-2=0$ || -2, 1/2 := solve(2*x^2+3*x-2,x) !set
S: $(x-5)(x+3)=0$ gives 5 and $-3$.
S: Under the root: $9+16=25$. So $x=\frac{-3\pm 5}{4}$, which gives $\frac{1}{2}$ and $-2$. See [[2.7]].
P: 5

Q: Let $f(x)=2x+1$ and $g(x)=x^2-1$.
A: $f(g(3))$ || 17 := 2*(3^2-1)+1
A: $g(f(3))$ || 48 := (2*3+1)^2-1
S: $g(3)=8$ and $f(8)=17$. $f(3)=7$ and $g(7)=48$. See [[2.9]].
P: 5

Q: A laptop costs 1,200 dollars and loses 25% of its value each year.
A: Value after 3 years || 506.25 := 1200*0.75^3 !udollars
A: After how many full years is it worth less than 300 dollars for the first time? || 5 := ceiling(log(300/1200)/log(0.75))
S: $1200\times 0.75^3=506.25$
S: $0.75^t<0.25$ gives $t>\frac{\log 0.25}{\log 0.75}\approx 4.82$, so after 5 full years. See [[2.11]] and [[2.12]].
P: 5
:::

## Part C: longer problems

::: exam
Q: Taxi A costs 15 dollars plus 0.20 dollars a minute. Taxi B costs 30 dollars plus 0.10 dollars a minute.
A: Price of A for 50 minutes || 25 := 15+0.2*50 !udollars
A: Price of B for 50 minutes || 35 := 30+0.1*50 !udollars
A: At how many minutes do both cost the same? || 150 := (30-15)/(0.2-0.1)
A: What do they cost then? || 45 := 15+0.2*150 !udollars
S: $15+0.2\times 50=25$ and $30+0.1\times 50=35$.
S: $15+0.2t=30+0.1t$ gives $0.1t=15$, so $t=150$. The price is $15+0.2\times 150=45$. See [[2.15]].
P: 10

Q: A garden is 4 meters longer than it is wide. Its area is 60 square meters.
A: Width || 6 := Max(*solve(w*(w+4)-60,w)) !umeters
A: Distance around the garden || 32 := 2*6+2*10 !umeters
S: $w(w+4)=60$ becomes $w^2+4w-60=0$, so $(w+10)(w-6)=0$.
S: A width can't be $-10$, so $w=6$. The length is 10.
S: $2\times 6+2\times 10=32$. See [[2.7]].
P: 10

Q: You guess the answers to 4 independent questions. Each guess is right with probability 0.25. Give four digits after the point.
A: All four right || 0.0039 := 0.25^4 !~0.00005 !decimal
A: At least one right || 0.6836 := 1-0.75^4 !~0.00005 !decimal
A: How many questions are needed for a chance of at least 90% to get one or more right? || 9 := ceiling(log(0.1)/log(0.75))
S: $0.25^4\approx 0.0039$ and $1-0.75^4\approx 0.6836$.
S: $0.75^n\le 0.1$ gives $n\ge\frac{\log 0.1}{\log 0.75}\approx 8.004$, so 9 questions. See [[2.14]] and [[2.12]].
P: 10
:::

%% 2*(-3)**2-4 == 14
%% log(0.25)/log(0.75) ~ 4.82
%% log(0.1)/log(0.75) ~ 8.004
