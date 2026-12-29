---
title: Very Large and Very Small Numbers
idea: Write the digits and the size separately, as a number times a power of ten.
needs: ["1.12", "1.19"]
terms:
  scientific notation: "A number from 1 up to, but not including, 10, times a power of ten, such as 4.5 × 10⁶."
---
Which number is larger, 700000000 or 70000000? You have to count zeros, and it is easy to make a mistake. There is a better way to write such numbers.

## Digits and size

$$4{,}500{,}000=4.5\times 10^6$$

This is **scientific notation**. (In this lesson all numbers are positive. A negative number just keeps its minus sign in front.) The front number holds the digits. It is at least 1 and less than 10. The power of ten holds the size.

::: sim scale
Walk along the powers of ten
Each step to the right makes the number 10 times larger. Look at the number as seconds. How long is a million seconds? And how long is $10^9$ seconds?
:::

**From a large number:** move the point to the left until one digit is in front of it. Count the places. 230,000 becomes $2.3\times 10^5$.

::: why what moving the point does
Moving the point one place to the left divides the number by 10. To keep the value, multiply by 10 again. In 230,000 the point moves 5 places, so you divide by 10 five times and multiply by 10 five times:

$$230{,}000=2.3\times 10\times 10\times 10\times 10\times 10=2.3\times 10^5$$

For small numbers it is the other way around. In 0.00032 the point moves 4 places to the right. That multiplies by $10^4$, so you must divide by $10^4$ again. Dividing by $10^4$ is the same as multiplying by $10^{-4}$.
:::

**From a small number:** move the point to the right until one digit that is not 0 is in front of it. The exponent is negative. 0.00032 becomes $3.2\times 10^{-4}$.

::: rule Which sign does the exponent have?
Numbers of 10 or more have a positive exponent. Numbers between 0 and 1 have a negative exponent. For numbers from 1 up to, but not including, 10, the exponent is 0.
:::

If the front number is too large or too small, repair it: $45\times 10^5=4.5\times 10^6$.

## Compare and multiply

To compare, look at the powers first. $3\times 10^8>9\times 10^7$, because $10^8$ is ten times $10^7$. Only when the powers are equal do you compare the front numbers.

To multiply, multiply the front numbers and add the exponents:

$$(2\times 10^3)\times(4\times 10^5)=8\times 10^8$$

To divide, divide the front numbers and subtract the exponents.

## How computers write it

Many programs have no raised numbers. They write 3.5E6 for $3.5\times 10^6$ and 1.2E-5 for $1.2\times 10^{-5}$. The E stands for "exponent". It has nothing to do with an error.

::: ask
Q: A program shows 2E-4. Which number is this?
A: 0.0002 := 2*10^(-4) !decimal
H: The exponent is $-4$, so move the point four places to the left.
S: $2\times 10^{-4}=0.0002$
W: -20000 :: The minus sign belongs to the exponent. It makes the number small, not negative.
:::

## Worked examples

::: example Multiply
Q: Work out $(3\times 10^4)\times(7\times 10^{-6})$.
S: Front numbers: $3\times 7=21$. Exponents: $4+(-6)=-2$.
S: $21\times 10^{-2}=2.1\times 10^{-1}=0.21$
A: $2.1\times 10^{-1}$, which is 0.21.
:::

::: example How many visitors buy something?
Q: A website had $6\times 10^6$ visits, and $1.5\times 10^4$ of these visits led to a sale. What proportion is that?
S: Divide the front numbers: $1.5\div 6=0.25$. Subtract the exponents: $4-6=-2$.
S: $0.25\times 10^{-2}=2.5\times 10^{-3}=0.0025$
A: 0.0025, which is 0.25%. That is 1 sale in 400 visits.
:::

::: example Add two numbers with different powers
Q: Work out $3\times 10^5+4\times 10^4$ in scientific notation.
S: You can't add the front numbers yet, because they count different things: hundred thousands and ten thousands.
S: Write both with the same power: $4\times 10^4=0.4\times 10^5$.
S: Now add: $3\times 10^5+0.4\times 10^5=3.4\times 10^5$.
S: Check with ordinary numbers: $300{,}000+40{,}000=340{,}000$.
A: $3.4\times 10^5$.
:::

## In machine learning

::: note
You will meet this notation in every training log. The learning rate, which sets how big each step of learning is, is often a number such as 1e-4 or 3e-5. The number of values inside a model may be $7\times 10^9$.
:::

## Practice

::: practice
Q: Write 700,000 in scientific notation.
A: 7*10^5 := 700000 !sci
H: How many places must the point move?
S: Five places to the left: $700{,}000=7\times 10^5$.

Q: Write 0.00008 in scientific notation.
A: 8*10^-5 := 0.00008 !sci
H: The number is smaller than 1, so the exponent is negative.
S: Five places to the right: $0.00008=8\times 10^{-5}$.

Q: Write $6\times 10^{-4}$ as an ordinary decimal number.
A: 0.0006 := 6*10^(-4) !decimal
H: Move the point four places to the left.
S: $6\times 10^{-4}=0.0006$

Q: $(4\times 10^6)\times(2.5\times 10^{-2})$, in scientific notation.
A: 1*10^5 := (4*10^6)*(2.5*10^(-2)) !sci
H: $4\times 2.5=10$. Repair the front number at the end.
S: $10\times 10^4=1\times 10^5$

Q: Order from small to large: $2\times 10^5$, $9\times 10^4$, $1.5\times 10^5$. Type ordinary numbers without commas inside them.
A: 90000, 150000, 200000 := sorted([200000,90000,150000]) !list
H: Look at the powers first.
S: $9\times 10^4<1.5\times 10^5<2\times 10^5$, and that is 90000, 150000, 200000.

Q: How many seconds are in one day? Use scientific notation.
A: 8.64*10^4 := 24*60*60 !sci
H: 24 hours, 60 minutes, 60 seconds.
S: $24\times 60\times 60=86{,}400=8.64\times 10^4$
:::

## Common mistakes

::: mistakes
$0.00032=3.2\times 10^4$ => A small number needs a negative exponent: $0.00032=3.2\times 10^{-4}$.
$9\times 10^7>3\times 10^8$, because 9 is greater than 3. => Compare the powers first: $9\times 10^7<3\times 10^8$.
Leaving the answer as $45\times 10^5$. => The front number must be less than 10: $4.5\times 10^6$.
:::

## On your own

::: own
Q: Light travels $3\times 10^8$ meters in one second. The sun is $1.5\times 10^{11}$ meters away. How many minutes does its light need to reach us? Give one digit after the point.
A: 8.3 := 1.5*10^11/(3*10^8)/60 !~0.051 !decimal
S: Time is distance divided by speed: $1.5\div 3=0.5$ and $11-8=3$. That is $0.5\times 10^3=500$ seconds.
S: One minute has 60 seconds: $500\div 60\approx 8.3$ minutes.
:::

## Explain it yourself

::: tell
Q: How can you see at once that $2\times 10^6$ is larger than $9\times 10^5$, although 9 is larger than 2?
S: The power of ten says how large the number is. $10^6$ is ten times $10^5$.
S: The front number is always less than 10, so it can never make up for a missing power.
S: Compare the front numbers only when the powers are equal.
:::
