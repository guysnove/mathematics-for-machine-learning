---
title: Functions
idea: A function gives exactly one output for every input.
needs: ["2.2"]
terms:
  function: "A rule that gives exactly one output for every allowed input."
  domain of a function: "All the inputs that are allowed."
  range of a function: "All the outputs that can come out."
---
Press the same button on a good vending machine, and you always get the same drink. If button 5 gave you water today and juice tomorrow, you would call it broken. Mathematics has a word for a machine that is not broken.

## One input, one output

A **function** is a rule that gives exactly one output for every input. Take the rule "times 2, plus 1". The input 3 gives 7. The input 0 gives 1. The input $-2$ gives $-3$. As a formula:

$$y=2x+1$$

::: sim machine
Feed the machine
Choose a rule and send some inputs through. Each result becomes a point. Can one input ever have two points? Can one output come from two inputs?
:::

You can describe the same function in words, with a formula, with a table, or with a graph.

## Function or not?

::: rule The test
Every input has one output: it is a function.

Some input has two different outputs: it is not a function.
:::

::: why why one output is so important
You want to use the rule to say something for sure. "The input is 5, so the output is 11." This only works if there is no second possible output. If two inputs share one output, nothing goes wrong: you can still say for sure what comes out. So the test looks at the inputs only, and never at whether outputs repeat.
:::

Every person has exactly one birthday, so "person to birthday" is a function. Many people share a birthday, and that is no problem. But "birthday to person" is not a function, because one date belongs to many people.

::: ask
Q: The inputs 5, 5, 6 give the outputs 1, 2, 3. Is this a function?
A: [ ] Yes, every output is different. :: Different outputs are not the question. Look at the inputs.
A: [x] No, the input 5 has two outputs. :: Yes. A machine that gives 1 today and 2 tomorrow is broken.
A: [ ] Yes, because 5 appears two times. :: This is exactly the problem: 5 gives two different outputs.
S: The input 5 gives 1 and also 2. So it is not a function.
:::

## What goes in, what comes out

The **domain of a function** is the set of allowed inputs. The **range of a function** is the set of outputs that can come out.

For $y=x^2$ you can put in any real number. But a square is never negative, so the range is $y\ge 0$. For the price of $n$ tickets at 8 dollars, the domain is 0, 1, 2 and so on, and the range is 0, 8, 16 and so on.

Some functions have different rules for different inputs. A package costs 5 dollars below 1 kilogram, 9 dollars from 1 to 5 kilograms, and 15 dollars above that. It is still a function, because every weight has exactly one price.

## Worked examples

::: example Temperatures
Q: The rule $F=1.8C+32$ turns degrees Celsius into degrees Fahrenheit. What is 25 °C in Fahrenheit? What is 50 °F in Celsius?
S: Put in 25: $1.8\times 25+32=45+32=77$.
S: The other way round: $1.8C+32=50$, so $1.8C=18$ and $C=10$.
A: 77 °F and 10 °C.
:::

::: example Read a table
Q: The inputs 1, 2, 3 all give the output 3. Is this a function? What is its range?
S: Every input has exactly one output. It is always the same one, and that is allowed.
S: Only the number 3 comes out.
A: It is a function. Its range is just the number 3.
:::

::: example A price with steps
Q: A parking garage costs 2 dollars for each hour that has started, but never more than 15 dollars a day. What do 3.5 hours cost? What do 9 hours cost? Is this a function, and what is its range, if you park for more than 0 and at most 24 hours?
S: 3.5 hours: the 4th hour has started, so $4\times 2=8$ dollars.
S: 9 hours would cost $9\times 2=18$ dollars. That is more than 15, so you pay 15.
S: Every parking time has exactly one price. So it is a function.
S: The prices that can come out are 2, 4, 6, 8, 10, 12, 14 and then 15.
A: 8 dollars and 15 dollars. It is a function, and its range has only these eight prices.
:::

%% 9*25/5+32 == 77
%% solve(9*c/5+32-50,c) == [10]
%% minimum(x**2+1,x,S.Reals) == 1

## In machine learning

::: note
You can see a trained machine learning model as a function. The input may be a photo, a sentence, or the size of a house. The output is a label, the next word, or a price. Training does not change this idea. It only changes which function it is.
:::

## Practice

::: practice
Q: The rule is "times 3, then minus 2". What is the output for 4?
A: 10 := 3*4-2
H: Do the two steps in the given order.
S: $3\times 4-2=10$
W: 6 :: You subtracted first.

Q: The same rule, "times 3, then minus 2". What is the output for $-1$?
A: -5 := 3*(-1)-2
H: $3\times(-1)=-3$
S: $-3-2=-5$

Q: The same rule again. Which input gives the output 19?
A: 7 := (19+2)/3
H: Go backwards: undo the last step first.
S: $19+2=21$ and $21\div 3=7$.

Q: Use $F=1.8C+32$. What is $-10$ °C in Fahrenheit?
A: 14 := 1.8*(-10)+32
H: Multiply first.
S: $1.8\times(-10)+32=-18+32=14$

Q: You may put in any real number $x$. What is the range of $y=x^2+1$?
A: [ ] all real numbers :: Can you get 0? The square would have to be $-1$.
A: [ ] $y\ge 0$ :: The square is at least 0, but then 1 is added.
A: [x] $y\ge 1$ :: Yes. The smallest square is 0, so the smallest output is 1.
S: $x^2\ge 0$ for every $x$, so $x^2+1\ge 1$. Nothing below 1 comes out.
S: And everything from 1 on does come out: for the output $y$, put in $x=\sqrt{y-1}$.

Q: Which one is not a function?
A: [ ] A student and his or her height today :: Every student has one height.
A: [x] A month and a day in it :: Right. The month of May has 31 days, so one input would have 31 outputs.
A: [ ] A product and its price in one shop :: Each product has one price in this shop.
S: One input must not have several outputs. A month has many days.
:::

## Common mistakes

::: mistakes
"Two inputs give the same output, so it is not a function." => This is allowed. Only one input with two outputs is forbidden.
"Times 2, then plus 1" for 3 is 8. => Keep the order: $3\times 2+1=7$.
:::

## On your own

::: own
Q: A secret function has the form $y=ax+b$. The input 2 gives 11, and the input 5 gives 20. What comes out for the input 10?
A: 35 := 3*10+5
S: From 2 to 5 the input grows by 3, and the output grows by 9. So one more in the input is 3 more in the output: $a=3$.
S: $3\times 2+b=11$, so $b=5$. The rule is $y=3x+5$.
S: For 10: $3\times 10+5=35$.
:::

## Explain it yourself

::: tell
Q: "Student to seat number" and "seat number to student": your class writes both for a whole week, and on some days students change seats. When is such a table a function? Explain with your own words.
S: A function has exactly one output for each input.
S: On one single day, every student has one seat. So "student to seat" is a function for this day.
S: Over the whole week, a student can have two different seats. Then one input has two outputs, and it is not a function any more.
S: The other direction has the same problem. On one day, a seat that is taken has one student. Over the week, two students can use seat 4 on different days. If the day is a part of the input, both directions are functions again.
:::
