---
title: Ratios and Proportions
idea: A ratio compares two parts, and equal ratios let you scale anything up or down.
needs: ["1.9", "1.11"]
terms:
  ratio: "A comparison of two amounts, such as 3 : 2, read 3 to 2."
  proportion: "A statement that two ratios are equal, such as 2/3 = 8/12."
  unit rate: "The amount for one: for one hour, one bottle, one person."
---
A recipe for paint says: 3 cans of yellow for every 2 cans of blue. You need much more paint than that. How do you keep the same color? You keep the ratio.

## Comparing parts

A **ratio** compares two amounts. We write $3:2$ and say "3 to 2". The order matters: yellow to blue is $3:2$, and blue to yellow is $2:3$.

You can multiply or divide both sides by the same positive number, just as with fractions:

$$3:2=6:4=9:6$$

So 9 cans of yellow and 6 cans of blue give the same color.

## A part of all

Be careful here. With $3:2$, yellow is not $\frac{3}{2}$ of the paint, and it is not $\frac{2}{3}$ either. There are $3+2=5$ parts in all, and yellow is 3 of them. So yellow is $\frac{3}{5}$ of the paint.

::: sim share
Share the money
Ana and Ben share some money. Set their parts. How much is one part worth? Try 3 to 2 and then 6 to 4.
:::

::: rule Share in a ratio
Add the parts. Find the value of one part. Multiply.
:::

::: ask
Q: In a group, the ratio of boys to girls is $2:3$. Which fraction of the group are boys?
A: 2/5 := 2/(2+3) !fraction
H: How many parts are there in all?
S: $2+3=5$ parts, and 2 of them are boys: $\frac{2}{5}$.
W: 2/3 :: This compares boys with girls. The question is about the whole group.
:::

## The amount for one

If a car drives 150 kilometers in 3 hours, then on average it drives $150\div 3=50$ kilometers in one hour. The amount for one of something is a **unit rate**. Unit rates make it easy to compare prices: find the price of one, or of 100 grams.

## Find a missing number

A **proportion** says that two ratios are equal. Often one number is missing:

$$\frac{2}{3}=\frac{?}{12}$$

From 3 to 12 is times 4. So the missing number is $2\times 4=8$.

If the step is not a whole number, multiply across. When two fractions are equal, the top of each one times the bottom of the other gives the same product. In $\frac{5}{8}=\frac{?}{20}$, the missing number times 8 must be $5\times 20=100$. So it is $100\div 8=12.5$.

::: why why you may multiply across
Take two equal fractions, $\frac{3}{4}$ and $\frac{15}{20}$. Give both the bottom number $4\times 20=80$. The first top becomes $3\times 20$, and the second top becomes $15\times 4$. The fractions are equal and the bottoms are equal, so the tops must be equal as well: $3\times 20=15\times 4$. That is 60 on both sides.
:::

## Worked examples

::: example Better price
Q: 500 grams of coffee cost \$3.00. 750 grams cost \$4.20. Which pack is cheaper for the same amount?
S: Price of 100 grams in the small pack: $3.00\div 5=0.60$ dollars.
S: Price of 100 grams in the large pack: $4.20\div 7.5=0.56$ dollars.
A: The large pack.
:::

::: example From a sample to a town
Q: You ask 200 people, and 30 of them ride a bicycle to work. The town has 10,000 people. About how many ride a bicycle to work?
S: From 200 to 10,000 is times 50.
S: $30\times 50=1{,}500$
A: About 1,500 people, if your 200 people are typical for the town.
:::

::: example Three friends share
Q: Three friends share a prize in the ratio $2:3:5$. The one with the largest share gets \$90 more than the one with the smallest share. How large is the prize?
S: The largest share has 5 parts and the smallest has 2 parts. The difference is 3 parts.
S: 3 parts are \$90, so one part is $90\div 3=30$ dollars.
S: All together there are $2+3+5=10$ parts: $10\times 30=300$.
S: Check: 60, 90 and 150 dollars. $150-60=90$.
A: \$300.
:::

## In machine learning

::: note
In a data set of emails, the ratio of normal mail to spam may be $99:1$. A lazy model that always says "normal" is right for 99 of 100 emails, and it is useless. Whoever works with data checks this ratio first.
:::

## Practice

::: practice
Q: Write $18:24$ in simplest form.
A: 3:4 := 18:24 !ratio
H: 6 divides both numbers.
S: $18:24=3:4$

Q: Write 40 minutes to 2 hours as a ratio in simplest form.
A: 1:3 := 40:120 !ratio
H: Use minutes on both sides.
S: 2 hours are 120 minutes. $40:120=1:3$.
W: 20 :: Change the hours to minutes first.

Q: Share \$63 in the ratio $4:3$.
A: Larger share || 36 := 63*4/7 !udollars
A: Smaller share || 27 := 63*3/7 !udollars
H: There are 7 parts.
S: One part: $63\div 7=9$.
S: $4\times 9=36$ and $3\times 9=27$. Check: $36+27=63$.

Q: Find the missing number: $\frac{3}{5}=\frac{?}{40}$.
A: 24 := 3*40/5
H: From 5 to 40 is times what?
S: $5\times 8=40$, so $3\times 8=24$.

Q: Find the missing number: $\frac{4}{7}=\frac{10}{?}$.
A: 17.5 := 7*10/4
H: Multiply across: 4 times the missing number is $7\times 10$.
S: $7\times 10=70$ and $70\div 4=17.5$.

Q: 6 of 150 tested lamps are broken. About how many of 5,000 lamps are broken?
A: 200 := 6*5000/150 !ulamps
H: Make $\frac{6}{150}$ simpler first.
S: $\frac{6}{150}=\frac{1}{25}$, and $5{,}000\div 25=200$.

Q: Two villages lie on a road at kilometer 12 and kilometer 48. A fuel station stands between them. It is twice as far from the first village as from the second one. At which kilometer is it?
A: 36 := 12+2*(48-12)/3
H: The two distances have the ratio $2:1$. How many parts is that in all?
S: The distance between the villages is $48-12=36$ kilometers. The ratio $2:1$ makes 3 equal parts, and one part is $36\div 3=12$ kilometers.
S: From the first village go 2 parts: $12+24=36$. The second village is then 12 kilometers away. That fits.
:::

## Common mistakes

::: mistakes
With $2:3$, the first part is $\frac{2}{3}$ of everything. => There are 5 parts, so it is $\frac{2}{5}$ of everything.
Comparing 50 centimeters with 2 meters as $50:2$. => Use one unit: $50:200=1:4$.
:::

## On your own

::: own
Q: A mixture has water and juice in the ratio $3:1$, and it is 2 liters all together. How many liters of juice must you add, so that the ratio becomes $1:1$?
A: 1 := 3/2-1/2
S: There are 4 parts in 2 liters, so one part is 0.5 liters. Water: 1.5 liters. Juice: 0.5 liters.
S: For $1:1$ there must be as much juice as water, 1.5 liters. So add $1.5-0.5=1$ liter.
S: Note that the water does not change. Only the juice does.
:::

## Explain it yourself

::: tell
Q: In a class the ratio of girls to boys is $3:4$. A friend says: "So $\frac{3}{4}$ of the class are girls." What is wrong?
S: The ratio compares girls with boys, not girls with the whole class.
S: There are $3+4=7$ parts in the class.
S: So $\frac{3}{7}$ of the class are girls. $\frac{3}{4}$ is the number of girls compared with the number of boys.
:::
