---
title: What a Proof Is
idea: Examples make you believe. A proof makes you certain.
needs: ["3.8", "2.3"]
terms:
  proof: "A chain of reasons, each one safe, from what you know to what you claim."
  definition: "The exact meaning of a word. Proofs start from definitions."
---
Take a number $n$ and work out $n^2+n+41$. For $n=0$ you get 41, a prime number. For $n=1$: 43, prime. For $n=2$: 47, prime. How many cases do you need before you are sure that it is always prime?

::: sim primes41
Is it always prime?
Press "Next n" and collect examples. When do you start to believe it? Go on after that point.
:::

Forty examples in a row say yes. Then $n=40$ gives $1681=41\times 41$. Examples can make you believe something false. For something that should hold **always**, you need a proof.

## A chain of safe steps

A **proof** starts with what you know, takes one safe step after another, and ends with your claim. A step is safe if it follows from a definition, from a known fact, or from an earlier step.

Most proofs start with a **definition**. Here are three that we need:

- A number is **even** if it is $2k$ for some integer $k$.
- A number is **odd** if it is $2k+1$ for some integer $k$.
- $a$ **divides** $b$ if $b=ak$ for some integer $k$.

So 27 is odd, because $27=2\times 13+1$.

## A first proof

**Claim.** Even plus even is even.

**Proof.** Let $a$ and $b$ be even. Then $a=2m$ and $b=2n$ for some integers $m$ and $n$. So

$$a+b=2m+2n=2(m+n)$$

::: why letters cover all numbers at once
$m+n$ is an integer, so $a+b$ is 2 times an integer. That is the definition of even. ∎

The small box ∎ means "the proof is complete". See what the letters did: $m$ and $n$ stand for any integers. In three lines we checked endlessly many cases.
:::

::: rule How to start a proof
Write down what you know, in signs. Write down what you want, in signs. Then build the bridge.
:::

::: ask
Q: You know $a=2m$ and $b=2n$. Why must we use two different letters?
A: [ ] It looks nicer. :: It is more than style. Try $a=4$ and $b=10$.
A: [x] Otherwise $a$ and $b$ would be the same number. :: Yes. With $a=2m$ and $b=2m$ you prove it only for equal numbers.
A: [ ] The letter $m$ may be used only once. :: You can use it as often as you like for the same number.
S: $a=2m$ and $b=2m$ would mean $a=b$. The proof must work for any two even numbers.
:::

## Worked examples

::: example Odd plus odd
Q: Prove that odd plus odd is even.
S: Let $a=2m+1$ and $b=2n+1$.
S: $a+b=2m+1+2n+1=2m+2n+2$
S: $=2(m+n+1)$, and $m+n+1$ is an integer.
A: So $a+b$ is 2 times an integer. It is even. ∎
:::

::: example Dividing in a chain
Q: Prove: if $a$ divides $b$ and $b$ divides $c$, then $a$ divides $c$.
S: What we know: $b=ak$ and $c=bj$ for integers $k$ and $j$.
S: Put the first into the second: $c=(ak)j=a(kj)$.
A: $kj$ is an integer, so $a$ divides $c$. ∎
:::

::: example Three in a row
Q: Prove that the sum of three integers in a row, such as 4, 5 and 6, is always divisible by 3.
S: What we know: three integers in a row are $n$, $n+1$ and $n+2$.
S: What we want: the sum is 3 times an integer.
S: Add: $n+(n+1)+(n+2)=3n+3$.
S: $3n+3=3(n+1)$, and $n+1$ is an integer.
A: So the sum is divisible by 3. ∎ It is always 3 times the middle number.
:::

%% 40**2+40+41 == 41*41
%% expand((2*m+1)+(2*n+1)) == expand(2*(m+n+1))
%% expand((2*k+1)**2) == expand(2*(2*k**2+2*k)+1)

## In machine learning

::: note
Nobody can test a self-driving car on every street of the world. Engineers combine two things: many examples, and proofs for the small parts where a proof is possible. In this book, proofs also show you why the rules are true, so you don't have to learn them by heart.
:::

## Practice

::: practice
Q: Write 27 as $2k+1$. Which number is $k$?
A: $k=$ || 13 := (27-1)/2
H: Take away 1, then divide by 2.
S: $27-1=26$ and $26\div 2=13$.

Q: Someone writes: "$2+4=6$, so even plus even is always even." What is wrong?
A: [ ] The claim is false. :: The claim is true. The reason is too weak.
A: [x] One example does not prove a claim about all numbers. :: Yes. There are endlessly many other cases.
A: [ ] 6 is not even. :: $6=2\times 3$, so it is even.
S: An example shows only that it works one time. A proof must cover all even numbers.

Q: Put the proof in order. Claim: even plus odd is odd. You have $a=2m$ and $b=2n+1$. What comes next?
A: [x] $a+b=2m+2n+1=2(m+n)+1$ :: Yes. This has the form 2 times an integer, plus 1.
A: [ ] $a+b$ is odd, so $a+b=2k+1$ :: This uses the claim that you want to prove.
A: [ ] For example, $4+3=7$ :: An example is not a proof.
S: Add the two forms and bring the result into the form of an odd number.

Q: Which number is a counterexample to "every odd number greater than 1 is prime"? Type the smallest one.
A: 9 := [q for q in [3,5,7,9,11,13,15] if not isprime(q)][0]
H: Go through 3, 5, 7, 9.
S: $9=3\times 3$, so it is odd but not prime.

Q: Prove: if $n$ is even, then $n^2$ is even.
H: Start with $n=2k$ and square it.
S: Let $n=2k$. Then $n^2=4k^2=2(2k^2)$.
S: $2k^2$ is an integer, so $n^2$ is even. ∎

Q: Prove: if $a$ divides $b$, then $a$ divides $3b$.
H: What does "$a$ divides $b$" mean in signs?
S: $b=ak$ for an integer $k$.
S: Then $3b=3ak=a(3k)$, and $3k$ is an integer. So $a$ divides $3b$. ∎
:::

## Common mistakes

::: mistakes
"It worked for 40 numbers, so it is always true." => $n^2+n+41$ works 40 times and then fails.
Stopping at $a+b=2m+2n$. => Finish it: $2(m+n)$ shows that the sum is even.
:::

## On your own

::: own
Q: Is the sum of **four** integers in a row always divisible by 4? Prove it, or find a counterexample.
S: Try the smallest natural numbers: $1+2+3+4=10$, and 4 does not divide 10. So the answer is no. One counterexample is enough.
S: You can even prove that it never works: $n+(n+1)+(n+2)+(n+3)=4n+6$.
S: $4n+6=4(n+1)+2$. So the remainder is always 2.
:::

## Explain it yourself

::: tell
Q: A friend checks a rule for the numbers from 1 to 1,000 and says: "So it is proved." What do you answer? Use the example $n^2+n+41$.
S: Examples can show that a rule is false, but they can't show that it is true for all numbers.
S: For $n^2+n+41$ the first 40 values, from $n=0$ to $n=39$, are prime. For $n=40$ it fails.
S: A proof uses letters that stand for any number. So it covers endlessly many cases at once.
:::
