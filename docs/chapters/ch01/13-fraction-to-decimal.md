---
title: From Fractions to Decimals and Back
idea: Divide the top by the bottom, and the decimal number either ends or repeats.
needs: ["1.9", "1.12"]
terms:
  repeating decimal: "A decimal number whose digits come back in the same order forever, such as 0.333…"
---
One player hits $\frac{9}{16}$ of her shots. Another player has a hit rate of 0.55. Who is better? You can't tell until both numbers have the same form.

## From decimal to fraction

Look at the place of the last digit. In 0.75 it is the hundredths place. So:

$$0.75=\frac{75}{100}=\frac{3}{4}$$

In 0.6 the last digit is a tenth: $0.6=\frac{6}{10}=\frac{3}{5}$.

## From fraction to decimal

A fraction is a division, so divide the top by the bottom. Sometimes there is a short way. If you can turn the bottom number into 10, 100 or 1,000, do it:

$$\frac{7}{20}=\frac{35}{100}=0.35$$

If not, divide step by step. Take $\frac{5}{8}$:

- 5 is 50 tenths. $50\div 8$ is 6, remainder 2.
- 2 tenths are 20 hundredths. $20\div 8$ is 2, remainder 4.
- 4 hundredths are 40 thousandths. $40\div 8=5$, remainder 0.

So $\frac{5}{8}=0.625$. The remainder is 0, so the number ends.

## Why some numbers never end

::: sim divide
Follow the remainder
Start with 1/7 and press "Next digit" until the remainder comes back. Then try 1/3, 5/8 and 1/11. Which ones end at 0?
:::

When you divide by 7, the remainder can only be 0, 1, 2, 3, 4, 5 or 6. If it becomes 0, the decimal number ends. If not, you must sooner or later meet a remainder that you have seen before. From there, everything repeats. This is a **repeating decimal**:

$$\frac{1}{7}=0.142857142857\dots\qquad\frac{1}{3}=0.333\dots$$

A bar over the digits also says that they repeat: $\frac{1}{3}=0.\overline{3}$.

::: rule Does it end?
Write the fraction in simplest form. Split the bottom number into prime numbers. If there are only 2s and 5s, the decimal number ends. If there is any other prime number, it repeats.
:::

::: why why 2 and 5 are special
A decimal number that ends is a fraction with 10, 100 or 1,000 at the bottom. And $10=2\times 5$. So $100=2\times 2\times 5\times 5$, and so on. In these numbers there are only 2s and 5s.

If the bottom number has only 2s and 5s, you can always add the missing ones. For $\frac{3}{20}$, $20=2\times 2\times 5$ needs one more 5: $\frac{3\times 5}{20\times 5}=\frac{15}{100}=0.15$.

But a 3 at the bottom never goes away. No power of 10 can be divided by 3, because its digits add up to 1. So $\frac{1}{6}$ can never get a bottom number such as 10, 100 or 1,000.
:::

For example, $20=2\times 2\times 5$, so $\frac{3}{20}$ ends. But $6=2\times 3$, and because of the 3, $\frac{1}{6}$ repeats. (A prime number is a whole number greater than 1 that can only be divided by 1 and by itself, such as 2, 3, 5 or 7.)

## Good to know by heart

| Fraction | Decimal |
|---|---|
| $\frac{1}{2}$ | 0.5 |
| $\frac{1}{4}$ | 0.25 |
| $\frac{3}{4}$ | 0.75 |
| $\frac{1}{5}$ | 0.2 |
| $\frac{1}{8}$ | 0.125 |
| $\frac{1}{3}$ | about 0.333 |

## Worked examples

::: example A repeating one
Q: Write $\frac{5}{6}$ as a decimal number, rounded to three digits after the point.
S: $50\div 6$ is 8, remainder 2.
S: $20\div 6$ is 3, remainder 2. The remainder 2 comes back, so the 3 repeats.
S: $\frac{5}{6}=0.8333\dots$
A: About 0.833.
:::

::: example Who is better?
Q: One player hits $\frac{9}{16}$ of her shots. Another player hits 0.55 of his shots. Who hits the larger share?
S: $9\div 16=0.5625$
S: $0.5625>0.55$
A: The first player.
:::

::: example Predict before you divide
Q: Which of these decimal numbers end: $\frac{7}{40}$, $\frac{9}{60}$, $\frac{5}{12}$? Decide without dividing.
S: $40=2\times 2\times 2\times 5$. Only 2s and 5s, so $\frac{7}{40}$ ends.
S: $\frac{9}{60}$ is not in simplest form: $\frac{9}{60}=\frac{3}{20}$. And $20=2\times 2\times 5$, so it ends too.
S: $12=2\times 2\times 3$. There is a 3, and 5 and 12 have no common factor except 1. So $\frac{5}{12}$ repeats.
S: Check: $\frac{7}{40}=0.175$ and $\frac{3}{20}=0.15$.
A: The first two end. The third one repeats.
:::

## In machine learning

::: note
Computers use the number 2 as their base, not 10. For them, even $\frac{1}{10}$ never ends. This is why a computer may show 0.30000000000000004 when you add 0.1 and 0.2. The computer is not broken. It only ran out of digits.
:::

## Practice

::: practice
Q: Write 0.85 as a fraction in simplest form.
A: 17/20 := 85/100 !simplest
H: The last digit is in the hundredths place.
S: $0.85=\frac{85}{100}=\frac{17}{20}$

Q: Write $\frac{9}{25}$ as a decimal number.
A: 0.36 := 9/25 !decimal
H: Turn the bottom number into 100.
S: $\frac{9}{25}=\frac{36}{100}=0.36$

Q: Write $\frac{7}{8}$ as a decimal number.
A: 0.875 := 7/8 !decimal
H: Divide 70 by 8 first.
S: $70\div 8$ is 8, remainder 6. $60\div 8$ is 7, remainder 4. $40\div 8=5$.
S: $\frac{7}{8}=0.875$
W: 1.142857 :: You divided the bottom by the top. It must be the top divided by the bottom.

Q: Write 1.25 as a mixed number.
A: 1 1/4 := 1.25 !mixed
H: What is 0.25 as a fraction?
S: $1.25=1\frac{25}{100}=1\frac{1}{4}$

Q: Which decimal number ends?
A: [ ] $\frac{5}{12}$ :: 12 contains the prime number 3, so it repeats.
A: [x] $\frac{3}{50}$ :: Yes. 50 is 2 times 5 times 5, so there are only 2s and 5s.
A: [ ] $\frac{2}{7}$ :: 7 is a prime number other than 2 and 5, so it repeats.
S: $\frac{3}{50}=\frac{6}{100}=0.06$. The other two bottom numbers contain a 3 or a 7.

Q: In class A, 11 of 20 students passed. In class B, the pass rate is 0.53. Which rate is higher?
A: [x] Class A :: Yes. Eleven of twenty is 0.55.
A: [ ] Class B :: Write eleven of twenty as a decimal number and compare again.
A: [ ] Both are equal :: The difference is small, but they are not equal.
S: $\frac{11}{20}=\frac{55}{100}=0.55$, and $0.55>0.53$.
:::

## Common mistakes

::: mistakes
$\frac{3}{4}=4\div 3$ => Top divided by bottom: $\frac{3}{4}=3\div 4=0.75$.
$\frac{1}{3}=0.3$ => $\frac{1}{3}\approx 0.333$. The digits never end.
$0.05=\frac{5}{10}$ => The 5 is in the hundredths place: $0.05=\frac{5}{100}=\frac{1}{20}$.
:::

## On your own

::: own
Q: What is the 50th digit after the point in $\frac{1}{7}=0.142857142857\dots$?
A: 4 := Mod(floor(10^50/7),10)
S: The group 142857 has 6 digits, and it repeats.
S: $6\times 8=48$, so after 48 digits a group has just ended.
S: The 49th digit is 1, and the 50th digit is 4.
:::

## Explain it yourself

::: tell
Q: Why must the decimal number of a fraction such as $\frac{3}{11}$ either end or repeat? Think about the remainders.
S: When you divide by 11, only the remainders from 0 to 10 are possible.
S: If the remainder is 0, the number ends.
S: If not, a remainder must come back after some steps, because there are only so many. From there the digits repeat.
:::
