---
title: Percentage Change
idea: A change is always compared with the starting value, and changes one after another multiply.
needs: ["1.6", "1.15"]
terms:
  percentage change: "The change divided by the starting value, in percent."
  percentage point: "The plain difference between two percentages. From 40% to 50% is 10 percentage points."
---
A price goes up by 20%. A week later it goes down by 20%. Is it back at the start? Most people say yes. Move the sliders and see.

::: sim change
Up and down again
Start with +20 and −20. Then try +50 and −50. Now set the first change to +25. Which second change brings the price back to \$100?
:::

## The rule

**Percentage change** compares the change with the starting value, which must be larger than 0:

::: rule Percentage change
Change = new value − old value.

Percentage change = change divided by the **old** value, times 100.
:::

From 50 to 65 the change is $65-50=15$. Compared with the start: $15\div 50=0.3=30\%$. From 80 to 60 the change is $60-80=-20$, and $-20\div 80=-0.25=-25\%$. The minus sign says that the value went down.

## One number for each change

After +20% you have 120% of the old value. So multiply by 1.2. After −15% you have 85% left. So multiply by 0.85.

| Change | Multiply by |
|---|---|
| +20% | 1.2 |
| +3% | 1.03 |
| −15% | 0.85 |
| −40% | 0.6 |

This makes changes one after another easy. Multiply the numbers:

$$1.2\times 0.8=0.96$$

::: why why up 20% and down 20% is not zero
So +20% and then −20% leaves 96% of the price, a loss of 4%. The second change takes 20% of a larger number, so it takes away more than the first one added.
:::

To go back from a new price to the old one, divide. A price after +20% is \$60. The old price was $60\div 1.2=50$ dollars.

## Percent or percentage points?

Sometimes the value itself is a percentage. A rate goes from 40% to 50%. There are two correct ways to say it:

- It went up by 10 **percentage points**. This is the plain difference.
- It went up by 25%, because $10\div 40=0.25$.

A news story that does not say which one it means can mislead you.

::: ask
Q: The unemployment rate (of all people who work or look for work, the share without a job) goes from 4% to 6%. Which sentence is correct?
A: [ ] It went up by 2%. :: 2% of 4% would be tiny. The plain difference is 2 percentage points.
A: [x] It went up by 2 percentage points. :: Yes. And as a percentage change it went up by 50%.
A: [ ] It went up by 6 percentage points. :: 6% is the new value, not the change.
S: Plain difference: 2 percentage points. Percentage change: $2\div 4=0.5=50\%$.
:::

## Worked examples

::: example Original price
Q: After 15% off, a bag costs \$51. What did it cost before?
S: 15% off means that you pay 85%, so the old price was multiplied by 0.85.
S: Go back by dividing: $51\div 0.85=60$.
S: Check: $60\times 0.85=51$.
A: \$60.
:::

::: example Growth over three years
Q: \$100 grows by 5% every year. How much is it after 3 years?
S: Every year multiplies by 1.05.
S: $100\times 1.05\times 1.05\times 1.05\approx 115.76$
A: About \$115.76. That is a little more than +15%, because each year also grows what was added before.
:::

::: example The hidden second change
Q: A price rises by 25%. Later it is back at the old value. By how many percent did it fall?
S: Take an easy start, 100. After +25% it is $100\times 1.25=125$.
S: To get back, it falls by 25. But now the old value is 125.
S: $25\div 125=0.2=20\%$
S: Check with the numbers for each change: $1.25\times 0.8=1$.
A: It fell by 20%.
:::

## In machine learning

::: note
"The new model makes 50% fewer mistakes." Maybe the error went from 40% to 20%. Maybe it went from 0.2% to 0.1%. Both are −50%, but one is a very different story from the other. Always ask for the starting value.
:::

## Practice

::: practice
Q: A price goes from 250 to 300. What is the percentage change?
A: 20 := (300-250)/250*100 !u%
H: Divide the change by the old value.
S: $300-250=50$ and $50\div 250=0.2=20\%$.
W: 50 :: This is the change. Now compare it with the old value.

Q: A number goes from 90 to 72. What is the percentage change?
A: -20 := (72-90)/90*100 !u%
H: The number went down, so the answer is negative.
S: $72-90=-18$ and $-18\div 90=-0.2=-20\%$.
W: -25 :: You divided by the new value. Divide by the old one, 90.

Q: Which number do you multiply by for a change of −40%?
A: 0.6 := 1-40/100
H: How many percent are left?
S: 60% is left, so multiply by 0.6.
W: 0.4 :: This gives you the part that is taken away. You need the part that is left.

Q: After a raise of 25%, a salary is \$50,000. What was it before?
A: 40000 := 50000/1.25 !udollars
H: Which number was the old salary multiplied by?
S: $50{,}000\div 1.25=40{,}000$
W: 37500 :: You took 25% of the new salary. The raise was 25% of the old one.

Q: A value falls by 50%. By how many percent must it rise to get back to the start?
A: 100 := (1/0.5-1)*100 !u%
H: Take 100 as the start. Now you have 50.
S: From 50 to 100 the change is 50, and $50\div 50=1=100\%$.
W: 50 :: From 50, a rise of 50% gives only 75.

Q: A risk goes from 4 in 100 to 3 in 100.
A: Change in percentage points || -1 := (3/100-4/100)*100
A: Percentage change || -25 := (3-4)/4*100 !u%
H: First the plain difference. Then divide the difference by the start.
S: From 4% to 3% is $-1$ percentage point.
S: $-1\div 4=-0.25=-25\%$
:::

## Common mistakes

::: mistakes
From 40 to 50 the change is 20%, because you divide by 50. => Divide by the old value: $10\div 40=25\%$.
+20% and then −20% brings you back to the start. => $1.2\times 0.8=0.96$. You lose 4%.
:::

## On your own

::: own
Q: A shop first raises all prices by 10%. Then it offers "20% off everything". What is the change from the first price to the last one, in percent? (Write a minus sign if it fell.)
A: -12 := (1.1*0.8-1)*100 !u%
S: The two changes multiply: $1.1\times 0.8=0.88$.
S: 88% of the first price is left, so the change is −12%. It is not −10%.
:::

## Explain it yourself

::: tell
Q: Something falls by 50%, and then it rises by 50%. Your friend says: "Then it is back." Explain why this is wrong.
S: The two percentages have a different "old value".
S: Start with 100. After −50% you have 50. And +50% of 50 is only 25, so you end at 75.
S: Or with the multipliers: $0.5\times 1.5=0.75$. To get back you need +100%.
:::
