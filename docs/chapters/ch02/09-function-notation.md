---
title: Function Notation
idea: f(3) means the output of f for the input 3.
needs: ["2.8"]
terms:
  inverse function: "The function that goes back: it takes the output of f and gives the input."
  function notation: "Writing f(x) for the output of the function f at the input x."
  composition: "Using the output of one function as the input of the next one, such as f(g(x))."
---
"The price of 5 tickets is 40 dollars." With one letter for the price rule, this becomes $C(5)=40$. A few signs instead of a sentence. This short form is used in nearly every book about machine learning.

## Read it aloud

In $f(x)$, read "f of x". The letter $f$ is the name of the function, $x$ is the input, and all of $f(x)$ together is the output. This is **function notation**.

It does not mean $f$ times $x$. The brackets hold the input.

Take $f(x)=2x+1$. Then

$$f(3)=2\times 3+1=7\qquad f(-2)=2\times(-2)+1=-3$$

## Any input

The input can also be a letter or a whole expression. Put it in the place of every $x$, with brackets:

$$f(x+1)=2(x+1)+1=2x+3$$

Compare this with $f(x)+1=2x+2$. In the first case you change the input. In the second case you change the output.

::: rule Input or output?
$f(7)$ asks: what comes out when 7 goes in?

$f(x)=7$ asks: what must go in so that 7 comes out?
:::

For $f(x)=2x+1$, the first answer is 15. For the second one you solve $2x+1=7$ and get $x=3$.

::: ask
Q: Let $f(x)=3x-4$. For which $x$ is $f(x)=14$?
A: $x=$ || 6 := (14+4)/3
H: Solve $3x-4=14$.
S: $3x=18$, so $x=6$.
W: 38 :: This is $f(14)$. Here 14 is the output.
:::

## One after another

You can send the output of one function into another one. This is called **composition**. In $f(g(x))$, start inside: first $g$, then $f$. (The output of $g$ must be allowed as an input of $f$.)

::: sim chain
Two machines in a row
The upper row does g first and then f. The lower row turns the order around. Find two rules where the order matters, and two where it does not.
:::

With $f(x)=x+2$ and $g(x)=3x$: $f(g(4))=f(12)=14$, but $g(f(4))=g(6)=18$.

## From the output back to the input

$f(x)=2x+1$ does two things: times 2, then plus 1. To go back, undo them in the opposite order: minus 1, then divide by 2. This backward machine is the **inverse function**. It is written $f^{-1}$:

$$f^{-1}(x)=\frac{x-1}{2}$$

$f$ turns 3 into 7, and $f^{-1}$ turns 7 back into 3. The small $-1$ is only a name here. It does not mean $\frac{1}{f(x)}$.

::: rule Find the inverse function
Write $y=f(x)$. Solve this equation for $x$. Now you have a rule that starts with the output $y$ and gives back the input $x$.
:::

::: why why the steps are undone in the opposite order
In the morning you put on socks first and then shoes. In the evening you must take off the shoes first. With functions it is the same. $f(x)=2x+1$ first doubles, then adds 1. The last thing that happened was "plus 1", so it must be undone first.

Check it with letters. Send $x$ through $f$, and then through $f^{-1}$:

$$f^{-1}(f(x))=\frac{(2x+1)-1}{2}=\frac{2x}{2}=x$$

You always come back to $x$.
:::

Going back works only if every output comes from **one** input. For $x^2$ the output 9 comes from 3 and from $-3$, so there is no way to know. If you allow only inputs from 0 on, it works, and the inverse function is the square root.

## Worked examples

::: example A square inside
Q: Let $h(x)=3x^2-2x+1$. Find $h(2)$ and $h(-1)$.
S: $h(2)=3\times 4-2\times 2+1=12-4+1=9$
S: $h(-1)=3\times 1-2\times(-1)+1=3+2+1=6$
A: $h(2)=9$ and $h(-1)=6$.
:::

::: example An expression as input
Q: Let $f(x)=x^2$. Find $f(a+1)$ and write it without brackets.
S: Put $a+1$ in the place of $x$: $f(a+1)=(a+1)^2$.
S: $(a+1)(a+1)=a^2+a+a+1$
A: $f(a+1)=a^2+2a+1$.
:::

::: example Back from Fahrenheit
Q: $F=1.8C+32$ turns Celsius into Fahrenheit. Find the inverse function. What is 68 °F in Celsius?
S: Solve for $C$. First take away 32: $F-32=1.8C$.
S: Then divide by 1.8: $C=\frac{F-32}{1.8}$.
S: $\frac{68-32}{1.8}=\frac{36}{1.8}=20$
A: $C=\frac{F-32}{1.8}$, and 68 °F is 20 °C.
:::

::: example Find the function inside
Q: Let $f(x)=2x+3$. For another function $g$ you know that $f(g(x))=6x-1$. What is $g(x)$?
S: $f$ takes its input, doubles it and adds 3. Its input is $g(x)$, so $f(g(x))=2g(x)+3$.
S: This must be $6x-1$: $2g(x)+3=6x-1$.
S: Take away 3: $2g(x)=6x-4$. Divide by 2: $g(x)=3x-2$.
S: Check: $2(3x-2)+3=6x-4+3=6x-1$.
A: $g(x)=3x-2$.
:::

%% 3*2**2-2*2+1 == 9
%% 3*(-1)**2-2*(-1)+1 == 6
%% expand((a+1)**2) == a**2+2*a+1
%% 5-2*(a+3) == -1-2*a

## In machine learning

::: note
A deep neural network is a long composition: the output of the first layer goes into the second, the output of the second goes into the third, and so on. The word "deep" means only that there are many of them.
:::

## Practice

::: practice
Q: Let $f(x)=3x-4$. Find $f(5)$.
A: 11 := 3*5-4
H: Put 5 in the place of $x$.
S: $3\times 5-4=11$

Q: Let $g(x)=x^2+x$. Find $g(-3)$.
A: 6 := (-3)^2+(-3)
H: Use brackets for $-3$.
S: $(-3)^2+(-3)=9-3=6$
W: -12 :: The square of $-3$ is positive.
W: 12 :: The second term is $-3$, not 3.

Q: Let $f(x)=5-2x$. Find $f(a+3)$ and simplify.
A: -1-2a := 5-2*(a+3) !expr !expanded
H: $5-2(a+3)$
S: $5-2a-6=-1-2a$

Q: Let $f(x)=x+5$ and $g(x)=2x$. Find $f(g(3))$.
A: 11 := 2*3+5
H: Start with the inner one, $g(3)$.
S: $g(3)=6$ and $f(6)=11$.
W: 16 :: This is $g(f(3))$. Start inside.

Q: $C(n)$ is the price of $n$ tickets in dollars. What does $C(10)=82$ mean?
A: [ ] $C$ times 10 is 82. :: The brackets hold the input. They don't mean times.
A: [x] 10 tickets cost 82 dollars. :: Yes. 10 is the input and 82 is the output.
A: [ ] 82 tickets cost 10 dollars. :: You mixed up input and output.
S: The input stands in the brackets: 10 tickets. The output is the price: 82 dollars.

Q: A fair die has $p(x)=\frac{1}{6}$ for each number $x$ from 1 to 6. Find $p(2)+p(4)+p(6)$.
A: 1/2 := 3/6
H: Three equal numbers are added.
S: $\frac{1}{6}+\frac{1}{6}+\frac{1}{6}=\frac{3}{6}=\frac{1}{2}$. This is the probability of an even number.

Q: Let $f(x)=3x-6$. Find $f^{-1}(9)$.
A: 5 := (9+6)/3
H: Which input gives the output 9?
S: Solve $3x-6=9$. So $3x=15$ and $x=5$.
W: 21 :: This is $f(9)$. You need the way back.

Q: Let $f(x)=\frac{x}{4}+2$. Find a formula for $f^{-1}(x)$.
A: $f^{-1}(x)=$ || 4x-8 := 4*(x-2) !expr
H: $f$ divides by 4, then adds 2. Undo the last step first.
S: Take away 2, then multiply by 4: $4(x-2)=4x-8$.
:::

## Common mistakes

::: mistakes
$f(x+1)$ is the same as $f(x)+1$. => For $f(x)=2x+1$ the first is $2x+3$ and the second is $2x+2$.
$f(3)$ means $f$ times 3. => It means the output for the input 3.
:::

## On your own

::: own
Q: Let $f(x)=2x-6$. Is there an input that comes out unchanged, so that $f(x)=x$? Which one? What do you get when you send this number through $f$ a hundred times?
A: input || 6 := solve(2*x-6-x,x)[0]
A: after 100 times || 6 := 2*6-6
S: Solve $2x-6=x$. This gives $x=6$. Check: $f(6)=2\times 6-6=6$.
S: What comes out is 6 again. If you put it in again, you get 6 again. So after a hundred times it is still 6.
:::

## Explain it yourself

::: tell
Q: What is the difference between $f(x+2)$ and $f(x)+2$? Explain it with a vending machine or with your own example.
S: In $f(x+2)$ the input is changed first. Then the function works with the new input.
S: In $f(x)+2$ the function works with the old input. Then 2 is added to the output.
S: An example with numbers, such as $f(x)=x^2$ and $x=1$: $f(3)=9$, but $f(1)+2=3$.
:::
