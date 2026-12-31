---
title: Different Fractions, Same Amount
idea: Multiply or divide the top and the bottom by the same number (not 0), and the value stays the same.
needs: ["1.8"]
terms:
  equivalent fractions: "Fractions that look different but have the same value, such as 1/2 and 2/4."
  simplest form: "A fraction whose top and bottom share no factor except 1."
  greatest common factor: "The largest number that divides two numbers without a remainder."
---
Take two pizzas of the same size. Cut the first one into 2 equal pieces and eat 1. Cut the second one into 8 equal pieces and eat 4. In both cases you ate the same amount. So $\frac{1}{2}$ and $\frac{4}{8}$ are two names for one number.

## Cut every part again

Fractions with the same value are **equivalent fractions**. You can make them by cutting.

::: sim same
Cut the parts smaller
Move the third slider. The lower bar gets more and smaller parts. The dashed line shows whether the amount changes.
:::

If you cut every third into 2 pieces, you have twice as many parts in all, and twice as many colored parts:

$$\frac{2}{3}=\frac{2\times 2}{3\times 2}=\frac{4}{6}$$

::: rule Same value
Multiply the top and the bottom by the same number (not 0), and the value stays the same. Dividing both by the same number works too.
:::

::: why times 1 changes nothing
Why does it work? Because $\frac{2}{2}=1$, and multiplying by 1 changes nothing.
:::

Adding the same number to both does not work. From $\frac{1}{2}$ you would get $\frac{2}{3}$, which is larger.

## Make a fraction simpler

Going backwards, you join small parts into larger ones. Divide the top and the bottom by a factor that both numbers have:

$$\frac{12}{18}=\frac{12\div 6}{18\div 6}=\frac{2}{3}$$

Here 6 is the **greatest common factor** of 12 and 18, the largest number that divides both. You can also go in small steps, for example first by 2 and then by 3. You arrive at the same place.

A fraction is in **simplest form** when only 1 divides both numbers.

These quick tests help you find a factor:

- 2 divides a number that ends in 0, 2, 4, 6 or 8.
- 5 divides a number that ends in 0 or 5.
- 3 divides a number if 3 divides the sum of its digits. For 42: $4+2=6$, so yes.

::: ask
Q: Write $\frac{10}{15}$ in simplest form.
A: 2/3 := 10/15 !simplest
H: Both numbers end in 0 or 5.
S: Divide both by 5: $\frac{10}{15}=\frac{2}{3}$.
:::

## Compare two fractions

Which is larger, $\frac{2}{3}$ or $\frac{3}{4}$? Give them the same bottom number. Then count the parts:

$$\frac{2}{3}=\frac{8}{12}\qquad\frac{3}{4}=\frac{9}{12}$$

Nine parts are more than eight, so $\frac{3}{4}>\frac{2}{3}$.

## Worked examples

::: example Find the missing number
Q: Which number is missing in $\frac{3}{4}=\frac{?}{20}$?
S: How do you get from 4 to 20? Multiply by 5.
S: Do the same on top: $3\times 5=15$.
A: 15, because $\frac{3}{4}=\frac{15}{20}$.
:::

::: example Happy customers
Q: 45 of 60 customers are happy. Write this fraction in simplest form.
S: Both numbers end in 0 or 5, so divide by 5: $\frac{45}{60}=\frac{9}{12}$.
S: 3 divides 9 and 12: $\frac{9}{12}=\frac{3}{4}$.
A: $\frac{3}{4}$ of the customers are happy.
:::

::: example A fraction between two fractions
Q: Find a fraction that lies between $\frac{2}{5}$ and $\frac{3}{7}$.
S: Give both the same bottom number, 35: $\frac{2}{5}=\frac{14}{35}$ and $\frac{3}{7}=\frac{15}{35}$.
S: There is no whole number between 14 and 15. So cut every part into 2 again: $\frac{28}{70}$ and $\frac{30}{70}$.
S: Now $\frac{29}{70}$ lies between them.
A: $\frac{29}{70}$ is one of endlessly many answers.
:::

## In machine learning

::: note
In one survey, 12 of 30 people say yes. In another one, 10 of 25 say yes. In simplest form both are $\frac{2}{5}$. The groups differ in size, but the proportion is the same. This is a fair way to compare groups of different sizes.
:::

## Practice

::: practice
Q: Which number is missing? $\frac{2}{5}=\frac{?}{15}$
A: 6 := 2*15/5
H: How do you get from 5 to 15?
S: $5\times 3=15$, so $2\times 3=6$.
W: 12 :: You added 10 to the top too. Multiply instead of adding.

Q: Write $\frac{28}{42}$ in simplest form.
A: 2/3 := 28/42 !simplest
H: Both numbers are even. After that, try 7.
S: Divide by 2: $\frac{28}{42}=\frac{14}{21}$.
S: Divide by 7: $\frac{14}{21}=\frac{2}{3}$.

Q: Write $\frac{16}{40}$ in simplest form.
A: 2/5 := 16/40 !simplest
H: 8 divides both numbers.
S: $\frac{16}{40}=\frac{2}{5}$

Q: What is the greatest common factor of 18 and 24?
A: 6 := gcd(18,24)
H: The factors of 18 are 1, 2, 3, 6, 9, 18. Which of them divide 24?
S: 1, 2, 3 and 6 divide both. The largest is 6.
W: 3 :: 3 divides both numbers, but there is a larger one.
W: 2 :: 2 divides both numbers, but there is a larger one.

Q: Which fraction is larger, $\frac{3}{5}$ or $\frac{2}{3}$?
A: [ ] $\frac{3}{5}$ :: Give both the bottom number 15: this one has 9 parts and the other one has 10.
A: [x] $\frac{2}{3}$ :: Yes. With the bottom number 15, it has 10 parts and the other one has 9.
A: [ ] They are equal :: With the bottom number 15 they have 9 parts and 10 parts.
S: $\frac{3}{5}=\frac{9}{15}$ and $\frac{2}{3}=\frac{10}{15}$. Ten parts are more than nine.

Q: 18 of 24 answers were "yes". What is the proportion of "yes" in simplest form?
A: 3/4 := 18/24 !simplest
H: Write a fraction first. Then look for a common factor.
S: $\frac{18}{24}=\frac{3}{4}$ (divide both by 6).
:::

## Common mistakes

::: mistakes
$\frac{1}{2}=\frac{1+1}{2+1}$ => Multiply, don't add: $\frac{1}{2}=\frac{2}{4}$.
$\frac{6}{8}=\frac{3}{8}$ => Divide both numbers: $\frac{6}{8}=\frac{3}{4}$.
Stopping at $\frac{6}{9}$. => 3 still divides both: $\frac{6}{9}=\frac{2}{3}$.
:::

## On your own

::: own
Q: The top and the bottom of a fraction add up to 40. In simplest form, the fraction is $\frac{3}{5}$. What are the top and the bottom?
A: top || 15 := 40*3/8
A: bottom || 25 := 40*5/8
S: The fraction was made from $\frac{3}{5}$ by multiplying the top and the bottom by the same number.
S: $3+5=8$, and 8 must become 40. So multiply by 5.
S: $3\times 5=15$ and $5\times 5=25$. Check: $15+25=40$.
:::

## Explain it yourself

::: tell
Q: Why may you multiply the top and the bottom of a fraction by 4, but not add 4 to both? Use a picture or an example.
S: Multiplying both by 4 cuts every part into 4 smaller ones. You have 4 times as many parts, and each is 4 times smaller. The amount stays the same.
S: Adding the same number usually changes the amount. For example, $\frac{1}{2}$ would become $\frac{5}{6}$.
S: $\frac{4}{4}$ is 1, and times 1 changes nothing.
:::
