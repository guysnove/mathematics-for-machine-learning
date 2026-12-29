---
title: Percentages
idea: Percent means "of 100", so any two groups can be compared on one scale.
needs: ["1.13", "1.14"]
terms:
  percent: "Out of 100. 35% is 35/100, which is 0.35."
---
In school A, 18 of 24 students passed the test. In school B, 25 of 40 passed. Which school did better? The groups have different sizes, so it is hard to see. Let us imagine that both schools have 100 students.

## Out of 100

**Percent** means "out of 100". The sign is %.

$$35\%=\frac{35}{100}=0.35$$

- From a decimal number to percent: times 100. $0.08=8\%$.
- From percent to a decimal number: divided by 100. $4.5\%=0.045$.
- From a fraction to percent: divide first, then times 100. $\frac{3}{8}=0.375=37.5\%$.

For the two schools: $\frac{18}{24}=0.75=75\%$, and $\frac{25}{40}=0.625=62.5\%$. School A did better.

::: sim percent
Percent of what?
Set the whole and the percent. Compare 50% of 80 with 20% of 200. Then go above 100%.
:::

## Three questions, one rule

::: rule Part, percent, whole
Part = percent (as a decimal number) times the whole.
:::

::: why one rule for three questions
35% means 35 for each 100. So 35% of 80 is $\frac{35}{100}$ of 80, and "of" means times: $0.35\times 80=28$.

The other two questions only go backwards. If the part is 28 and the whole is 80, then the percent is the number that you multiply 80 by to get 28. That is $28\div 80=0.35$. If the whole is missing, ask: which number times 0.35 gives 28? That is $28\div 0.35=80$.
:::

**Find the part.** What is 35% of 80? $0.35\times 80=28$.

In your head, use easy blocks. 10% of 80 is 8. So 30% is 24. And 5% is 4. Together $24+4=28$.

**Find the percent.** 18 is what percent of 24? $18\div 24=0.75=75\%$. Always divide the part by the whole.

**Find the whole.** 12 is 30% of what? If 30% is 12, then 10% is 4, and 100% is 40. Or directly: $12\div 0.3=40$.

::: ask
Q: 18 is 40% of which number?
A: 45 := 18/(40/100)
H: How much is 10%?
S: 10% is $18\div 4=4.5$, so 100% is 45.
S: Or directly: $18\div 0.4=45$.
W: 7.2 :: This is 40% of 18. Here 18 is the part, not the whole.
:::

## Always ask "percent of what?"

A shop offers "40% off". Another shop offers "30 dollars off". Which one is better? For a coat of 80 dollars, 40% is 32 dollars, so the first offer wins. For a coat of 60 dollars, 40% is only 24 dollars, so the second offer wins. A percentage alone does not tell you the amount.

## Worked examples

::: example A tip
Q: How much is a 15% tip on a bill of \$60?
S: 10% of 60 is 6.
S: 5% of 60 is half of that: 3.
S: $6+3=9$, and as a check $0.15\times 60=9$.
A: \$9.
:::

::: example Find the full price
Q: You pay \$45 now. That is 15% of the price. What is the full price?
S: 5% is $45\div 3=15$ dollars.
S: 100% is 20 times 5%: $20\times 15=300$.
A: \$300.
:::

::: example Two classes together
Q: In class A, 80% of 20 students passed. In class B, 50% of 40 students passed. What percentage passed in both classes together?
S: Don't take the middle of 80% and 50%. The classes have different sizes, so go back to the students.
S: Class A: $0.8\times 20=16$. Class B: $0.5\times 40=20$.
S: Together $16+20=36$ of $20+40=60$ students.
S: $36\div 60=0.6=60\%$
A: 60%. The larger class pulls the result toward its 50%.
:::

## In machine learning

::: note
"Our model is 95% correct." Ask: 95% of what? Of all emails? Of the spam only? The same model can have 95% in one place and 20% in the other. The first number is called **accuracy**: the share of all emails that the model sorts correctly. The second one is called **recall**: the share of the real spam that the model finds.
:::

## Practice

::: practice
Q: Write 0.06 as a percentage.
A: 6 := 0.06*100 !u%
H: Times 100.
S: $0.06=6\%$

Q: Write 65% as a fraction in simplest form.
A: 13/20 := 65/100 !simplest
H: Start with 65 over 100.
S: $65\%=\frac{65}{100}=\frac{13}{20}$

Q: Write $\frac{5}{8}$ as a percentage.
A: 62.5 := 5/8*100 !u%
H: Divide 5 by 8 first.
S: $\frac{5}{8}=0.625=62.5\%$

Q: What is 35% of 140?
A: 49 := 35/100*140
H: 10% is 14.
S: 30% is 42 and 5% is 7. $42+7=49$.

Q: A team won 21 of 30 games. What percentage did it win?
A: 70 := 21/30*100 !u%
H: Part divided by whole.
S: $\frac{21}{30}=\frac{7}{10}=0.7=70\%$

Q: 10% of the people in town A have a horse, and 10% of the people in town B. Do both towns have the same number of horse owners?
A: [ ] Yes, 10% is 10% :: The percentages are equal, but the towns may have different sizes.
A: [x] Only if both towns have the same number of people :: Yes. The amount depends on the whole.
A: [ ] No, never :: If both towns have the same number of people, the numbers are equal.
S: 10% of 500 people is 50 people. 10% of 20,000 people is 2,000 people.
:::

## Common mistakes

::: mistakes
$0.6=0.6\%$ => Times 100: $0.6=60\%$.
18 of 24 is $24\div 18$. => Part divided by whole: $18\div 24=0.75$.
"40% off is always better than 30 dollars off." => It depends on the price.
:::

## On your own

::: own
Q: A fresh melon weighs 10 kilograms, and 90% of it is water. In the sun it loses only water. After some days, water is only 80% of it. How many kilograms does it weigh now?
A: 5 := (10*(1-0.9))/(1-0.8)
S: The part that is not water does not change. At the start it is 10% of 10 kilograms, so 1 kilogram.
S: Later water is 80%, so this same 1 kilogram is now 20% of the melon.
S: 20% are 1 kilogram, so 100% are 5 times as much: 5 kilograms. Half of the weight is gone, although 90% and 80% look close.
:::

## Explain it yourself

::: tell
Q: A shop says "50% off". Another shop says "50 dollars off". Your friend wants to know which one is better. What do you explain?
S: A percentage is a part of something. You must ask "percent of what?"
S: At a price of 100 dollars both are the same.
S: Above 100 dollars, 50% is more than 50 dollars. Below 100 dollars, the 50 dollars are more.
:::
