---
title: What Numbers Do
idea: A number is a short, exact record of how many or how much.
needs: []
terms:
  number: "A mark that records how many or how much. The number 7 is the same for 7 apples and for 7 cars."
  data: "Recorded facts, very often numbers, that we collect to learn something."
---
Imagine you own a small fruit shop. How many apples are left on the shelf? How much money is in the cash box? Did you sell more today than yesterday? You can point at the shelf, but pointing does not answer these questions. You need numbers.

## Seven of anything

Count the apples on a shelf: one, two, three, and so on, up to seven. The apples are real things. You can eat them. The mark 7 is not an apple. It is a record of how many there are.

::: why the same number
Seven apples, seven cars and seven students look very different. But you can put them in pairs, one apple with one car, and nothing is left over. That shared amount is what the **number** 7 means. A number tells you how many. It does not tell you what.
:::

::: sim shop
Sell some apples
Tap an apple to sell it, or move the slider. Look at the shelf and at the cash box. Two short calculations follow every sale.
:::

If you sell 3 of the 7 apples, then $7-3=4$ are left. If one apple costs \$1, then $3\times 1=3$ dollars go into the cash box.

## Four jobs for numbers

| Job | The question | Example |
|---|---|---|
| Count | How many? | 7 apples |
| Measure | How much? | 72 degrees |
| Order | Which place? | 2nd in line |
| Compare | Which is more? | 7 is more than 4 |

Counting and measuring are different in one important way. Counts jump. A shop has 3 customers or 4 customers, never 3 and a half. Measurements flow. A temperature can be 72, or 72.5, or anything between.

::: rule Count or measure?
Ask what the number stands for. If it says how many, you are counting, and only whole numbers make sense. If any value between two numbers also makes sense, you are measuring. (A whole number can also be just a place in an order, such as third in a race.)
:::

::: ask
Q: You write down how long a bus ride takes. Is this number a count or a measurement?
A: [ ] A count :: Minutes look like whole numbers on a clock, but time does not jump from minute to minute.
A: [x] A measurement :: Yes. A ride can take 12 minutes, 12 and a half minutes, or anything between.
A: [ ] Neither, it is an order :: An order says which place something has, such as 1st or 2nd.
S: A bus ride can take any time between 12 and 13 minutes. So it is a measurement.
:::

## From numbers to data

Your shop writes down the number of customers every day.

| Mon | Tue | Wed | Thu | Fri |
|---|---|---|---|---|
| 12 | 15 | 9 | 18 | 14 |

This is **data**: numbers that somebody recorded. Now you can answer questions. Thursday was the busiest day. Wednesday was the quietest.

Data also helps you decide. Suppose you sell about 5 apples a day, and new apples come after 7 days. Count 5 apples for each day: 5, 10, 15, 20, 25, 30, 35. So you need about 35 apples each time. Without numbers, your order is a guess. With numbers, it is a plan.

## Worked examples

::: example Read the table
Q: Look at the customers in the table above. On which day did the most people come? On which day did the fewest people come? On how many days did more than 12 people come?
S: Go through the numbers: 12, 15, 9, 18, 14. The largest one is 18. That is Thursday.
S: The smallest one is 9. That is Wednesday.
S: More than 12: Tuesday with 15, Thursday with 18 and Friday with 14. Monday has exactly 12, and that is not more than 12.
A: Thursday, Wednesday, and 3 days.
:::

::: example What is each number for?
Q: "Mia finished in 3rd place. The race was 5 kilometers long, and 40 people took part." Which number counts, which one measures, and which one gives an order?
S: 3rd place says where Mia stands in a line. It is an order.
S: The length of a race could also be 5 and a half kilometers. It is a measurement.
S: People come one by one. So 40 is a count.
A: 3 is an order, 5 is a measurement, and 40 is a count.
:::

::: example Which shop had the better week?
Q: Shop A had these customers from Monday to Friday: 12, 15, 9, 18, 14. Shop B had 10, 16, 11, 13, 12. On how many days did shop A have more customers? Does this prove that more money came in at shop A?
S: Compare day by day. Monday: 12 is more than 10. Shop A.
S: Tuesday: 15 is less than 16. Shop B. Wednesday: 9 is less than 11. Shop B.
S: Thursday: 18 is more than 13. Friday: 14 is more than 12. Shop A both times.
S: So shop A had more customers on 3 days. But the table counts people, not dollars. Nobody wrote down what they bought.
A: On 3 days. The numbers say nothing about the money. Always ask what a number stands for.
:::

## In machine learning

::: note
A machine learning model learns from data. It never sees your apples or your customers. It only sees the numbers you recorded. So the first skill is simple and important: know what each number stands for.
:::

## Practice


::: practice
Q: Look at the table of customers again. On how many days did fewer than 15 people come?
A: 3 := len([1 for x in [12,15,9,18,14] if x<15]) !udays
H: Go through the five numbers, one after another. Is 15 itself fewer than 15?
S: Monday with 12, Wednesday with 9 and Friday with 14. Tuesday has exactly 15, and that is not fewer.

Q: Which of these is a measurement, not a count?
A: [ ] The number of eggs in a box :: Eggs come one by one. You count them.
A: [x] The weight of a bag of rice :: Yes. The weight can be any value between two whole numbers.
A: [ ] The number of people in a room :: People come in whole numbers, so this is a count.
A: [ ] Your place in a line :: A place says who is first or second. That is an order.
S: Ask whether a value between two whole numbers makes sense. For a weight it does. For eggs and people it does not.

Q: Why is the mark 7 not the same thing as seven apples? Say it in your own words.
S: You can hold and eat apples. The mark 7 only records how many there are. The same 7 also works for cars or students.
:::

The next questions use plus and minus with larger numbers. If you can't do them yet, go on with the next lesson. Come back after [[1.6]].

::: practice
Q: A warehouse had 120 boxes. It sent 45 boxes away. How many boxes are left?
A: 75 := 120-45 !uboxes
H: Boxes leave, so the number gets smaller.
S: $120-45=75$
S: Check: $75+45=120$.
W: 165 :: You added. The boxes left the warehouse, so take them away.

Q: Tuesday had 15 customers and Thursday had 18. How many more customers did Thursday have?
A: 3 := 18-15 !ucustomers
H: Find the difference between the two numbers.
S: $18-15=3$

Q: Use the table of customers above. How many customers came from Monday to Friday, all together?
A: 68 := 12+15+9+18+14 !ucustomers
H: Add one day at a time and keep a running total.
S: $12+15=27$, then $27+9=36$, then $36+18=54$.
S: $54+14=68$

Q: A parking lot has 40 spaces. 31 cars are there. How many spaces are free?
A: 9 := 40-31 !uspaces
H: Every space is free or taken.
S: $40-31=9$
:::

## Common mistakes

::: mistakes
Thinking that every number counts something. => Some numbers are only names. The number 23 on a football shirt does not count anything.
Giving a number alone, such as "285". => Say what it stands for: "285 dollars".
:::

## On your own

::: own
Q: At a bakery everybody takes a ticket with a number. The numbers go up one by one. The first customer today got the ticket 15, and the last one got the ticket 23. How many customers came today?
A: 9 := 23-15+1 !ucustomers
S: Count the tickets with your fingers: 15, 16, 17, 18, 19, 20, 21, 22, 23.
S: These are 9 tickets, so 9 customers. If you said 8, you counted the steps from ticket to ticket, and not the tickets.
S: Also note: the 23 is a name for a place in the line. It does not say that 23 customers came.
:::

## Explain it yourself

::: tell
Q: Your friend says: "The number of customers and the temperature are both just numbers. There is no difference." What do you answer?
S: Customers are counted. Only whole numbers make sense.
S: A temperature is measured. Any value between two numbers is possible.
S: An example, such as: a day can have 72.5 degrees, but a shop can't have 3 and a half customers.
:::
