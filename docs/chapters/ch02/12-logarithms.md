---
title: Logarithms
idea: A logarithm asks for the exponent, and it turns multiplying into adding.
needs: ["2.11"]
terms:
  logarithm: "The exponent you need. The logarithm of 8 to the base 2 is 3, because 2³ = 8."
  natural logarithm: "The logarithm to the base e, written ln. In machine learning, log usually means this one."
  log scale: "A scale on which each step multiplies by the same number."
---
How many times must you double 1 to get 8? Three times: 2, 4, 8. How many times to get 1,000? Not quite ten times. A question like this has its own name.

## The question behind it

$$\log_2 8=3\quad\text{because}\quad 2^3=8$$

A **logarithm** is an exponent. $\log_b y$ asks: which exponent does $b$ need to give $y$? The small number $b$ is the base. It must be positive and not 1, and $y$ must be positive.

| Power | Logarithm |
|---|---|
| $5^2=25$ | $\log_5 25=2$ |
| $10^3=1000$ | $\log_{10} 1000=3$ |
| $10^{-2}=0.01$ | $\log_{10} 0.01=-2$ |
| $7^0=1$ | $\log_7 1=0$ |

::: sim logq
Search for the exponent
You want to reach the pink line. Change the exponent until the blue point is on it. That exponent is the logarithm. You can hit 8 exactly. Then try 50, and come as close as you can.
:::

Powers of a positive base are always positive. So the logarithm of 0 or of a negative number does not exist.

## Three common bases

- Base 10: often written as $\log$. It roughly counts digits.
- Base 2: common in computer science.
- Base $e\approx 2.718$: the **natural logarithm**, written $\ln$. You will see in Chapter 4 why this strange number is so useful. In machine learning, $\log$ almost always means $\ln$.

In this chapter, $\log$ without a base means base 10.

## Multiplying becomes adding

$100\times 1000=100{,}000$. The logarithms are 2, 3 and 5. And $2+3=5$.

::: rule Laws of logarithms
For positive numbers $a$ and $b$:

$\log(ab)=\log a+\log b$

$\log\frac{a}{b}=\log a-\log b$

$\log(a^n)=n\log a$
:::

::: why why times becomes plus
Give the two logarithms names. Let $x$ be the logarithm of $a$ and $y$ the logarithm of $b$. For the base 10 that means $a=10^x$ and $b=10^y$. Now multiply:

$$ab=10^x\times 10^y=10^{x+y}$$

The exponent of $ab$ is $x+y$. So $\log(ab)=x+y=\log a+\log b$. A logarithm is an exponent, and exponents are added when you multiply. Dividing subtracts them. 

For a power, use $a=10^x$ again: $a^n=(10^x)^n=10^{xn}$. So $\log(a^n)=xn=n\log a$. For a whole number $n$ you can also see it like this: $a^n$ has $n$ factors $a$, so you add the logarithm of $a$ $n$ times. But the rule $(10^x)^n=10^{xn}$ also holds when $n$ is not a whole number, for example 9.97. That is why you may use the third law to find a hidden exponent.
:::

There is no law for $\log(a+b)$.

::: ask
Q: What is $\log 4+\log 25$? (Base 10.)
A: 2 := log(4*25,10)
H: Adding logarithms means multiplying the numbers.
S: $\log 4+\log 25=\log(4\times 25)=\log 100=2$
W: 1.4624 :: This is $\log 29$. The numbers are multiplied, not added.
:::

## Find a hidden exponent

If $2^x=1000$, take the logarithm of both sides. The third law brings the $x$ down:

$$x\log 2=\log 1000\quad\text{so}\quad x=\frac{\log 1000}{\log 2}\approx 9.97$$

## The exponential and the logarithm undo each other

The logarithm asks for the exponent. So it takes you back from $b^x$ to $x$. It is the inverse function from [[2.9]]. You will meet this most often with the base $e$:

::: rule $e$ and $\ln$ cancel
$\ln(e^x)=x$ for every $x$.

$e^{\ln x}=x$ for every $x>0$.
:::

With this you can solve equations that have $e$ in them. Take $5e^{2x}=40$.

- Divide by 5: $e^{2x}=8$.
- Take $\ln$ on both sides. On the left, $\ln$ and $e$ cancel: $2x=\ln 8$.
- Divide by 2: $x=\frac{\ln 8}{2}\approx 1.04$.

To get rid of an $e$, use $\ln$. To get rid of an $\ln$, use $e$: from $\ln x=3$ follows $x=e^3\approx 20.09$.

## Very different sizes in one picture

::: sim logscale
Five towns on one line
Look at the towns on the ordinary scale. Then press "Log scale". Move the pink town and watch the steps.
:::

On a **log scale** with the base 10, every step multiplies by 10. So 10, 100 and 1,000 are equally far apart. It is used for incomes, for sounds, and for earthquakes.

## Worked examples

::: example How long does doubling take?
Q: Money grows by 5% a year. After how many years has it doubled?
S: The starting amount does not matter. Solve $1.05^t=2$.
S: $t=\frac{\log 2}{\log 1.05}\approx 14.2$
A: After about 14.2 years.
:::

::: example Take it apart
Q: $x$ and $y$ are positive. Write $\log\frac{x^3}{y}$ with simple logarithms.
S: A fraction becomes a difference: $\log(x^3)-\log y$.
S: The exponent comes down: $3\log x-\log y$.
A: $3\log x-\log y$.
:::

::: example An equation with two logarithms
Q: Solve $\log x+\log(x-3)=1$. (Base 10.)
S: Two logarithms that are added become one: $\log(x(x-3))=1$.
S: The logarithm is 1, so $x(x-3)=10^1=10$.
S: $x^2-3x-10=0$, so $(x-5)(x+2)=0$. The solutions are 5 and $-2$.
S: Check the inputs. A logarithm needs a positive number, so $-2$ is not allowed.
S: For 5: $\log 5+\log 2=\log 10=1$.
A: $x=5$.
:::

%% log(8)/2 ~ 1.04
%% exp(3) ~ 20.09
%% 5*exp(2*(log(8)/2)) == 40
%% log(1000)/log(2) ~ 9.97
%% log(2)/log(1.05) ~ 14.2
%% log(50)/log(3) ~ 3.561
%% log(2)/log(1.07) ~ 10.2
%% log10(29) ~ 1.4624

## In machine learning

::: note
A model that reads a long text multiplies thousands of small probabilities. The product can be so small that a computer rounds it to 0. So people usually add the logarithms instead. The most common error function for models that choose between labels is called "log loss".
:::

## Practice

::: practice
Q: $\log_3 9$
A: 2 := log(9,3)
H: 3 to which power is 9?
S: $3^2=9$, so the answer is 2.
W: 3 :: You divided 9 by 3. Ask for the exponent.

Q: $\log_2\frac{1}{8}$
A: -3 := log(1/8,2)
H: Which exponent makes a number smaller than 1?
S: $2^{-3}=\frac{1}{8}$, so the answer is $-3$.
W: 3 :: $2^3$ is 8, not one eighth.

Q: $\log_{10} 10{,}000$
A: 4 := log(10000,10)
H: Count the zeros.
S: $10^4=10{,}000$

Q: Solve $2^x=64$.
A: $x=$ || 6 := log(64,2)
H: 2, 4, 8, 16, and so on.
S: $2^6=64$
W: 32 :: You divided by 2. Count how many times you double.

Q: Solve $3^x=50$. Give two digits after the point.
A: $x=$ || 3.56 := log(50)/log(3) !~0.005 !decimal
H: $x=\frac{\log 50}{\log 3}$
S: $3^3=27$ and $3^4=81$, so $x$ lies between 3 and 4.
S: $\frac{\log 50}{\log 3}\approx 3.56$

Q: Why does $\log(-5)$ not exist?
A: [ ] Because $-5$ is an odd number :: Odd or even plays no role here.
A: [x] Because no power of 10 is negative :: Yes. Powers of 10 are always positive.
A: [ ] Because the calculator is too small :: The number does not exist, whatever calculator you use.
S: $\log(-5)$ asks for an exponent with $10^x=-5$. But $10^x$ is always positive.

Q: What is $\ln(e^4)$?
A: 4 := log(exp(4))
H: Which exponent does $e$ need to give $e^4$?
S: $\ln$ and $e$ cancel, and 4 is left.

Q: What is $e^{\ln 7}$?
A: 7 := exp(log(7))
H: You don't need a calculator.
S: $\ln 7$ is the exponent that $e$ needs to give 7. So $e^{\ln 7}=7$.

Q: Solve $e^{2x}=5$. Give three digits after the point.
A: $x=$ || 0.805 := log(5)/2 !~0.0005 !decimal
H: Take $\ln$ on both sides.
S: $2x=\ln 5\approx 1.609$, so $x\approx 0.805$.
:::

## Common mistakes

::: mistakes
$\log_2 8=4$ => It is not a division. $2^3=8$, so $\log_2 8=3$.
$\log(a+b)$ is $\log a+\log b$. => The law is for products: $\log(ab)=\log a+\log b$.
From $2^x=1000$ follows $x=500$. => $x\approx 9.97$. Ten doublings are enough.
:::

## On your own

::: own
Q: Without a calculator: how many digits does the number $2^{100}$ have? Use $\log_{10} 2\approx 0.30103$.
A: 31 := floor(100*log(2)/log(10))+1
S: $\log_{10}(2^{100})\approx 100\times 0.30103=30.103$.
S: So $2^{100}$ lies between $10^{30}$ and $10^{31}$.
S: $10^{30}$ is a 1 with 30 zeros, so it has 31 digits. $2^{100}$ has 31 digits too.
:::

## Explain it yourself

::: tell
Q: Explain to somebody who has never heard of it what $\log_2 32$ asks, and what the answer is. Then explain why $\log_2 0$ has no answer.
S: It asks: which exponent does 2 need to give 32? Or: how many times must you double 1?
S: The answer is 5, because $2^5=32$.
S: No exponent makes a power of 2 equal to 0. It gets smaller and smaller for negative exponents, but it always stays above 0.
:::
