---
title: Chapter Exam
idea: 17 questions, 70 points. Test your logic.
needs: ["3.14"]
exam: true
---
Take paper and a pencil. You don't need a calculator. Plan about 40 minutes. A sketch with two circles or a small grid often helps. Then press "Check the whole exam".

## Part A: short questions

::: exam
Q: How many subsets does $\{a,b,c\}$ have?
A: 8 := 2^3
S: Each element is in or out: $2^3=8$. See [[3.1]].
P: 2

Q: Find $\{1,3,5,7\}\cup\{3,4,5\}$.
A: 1, 3, 4, 5, 7 := [1,3,4,5,7] !set
S: 3 and 5 are written once. See [[3.2]].
P: 2

Q: Find $\{1,3,5,7\}\cap\{3,4,5\}$.
A: 3, 5 := [3,5] !set
S: Only 3 and 5 are in both. See [[3.3]].
P: 2

Q: $U=\{1,2,3,4,5,6\}$ and $A=\{2,3\}$. Find $A^c$.
A: 1, 4, 5, 6 := [1,4,5,6] !set
S: Everything in $U$ except 2 and 3. See [[3.4]].
P: 2

Q: $n(A)=12$, $n(B)=9$, $n(A\cap B)=4$. Find $n(A\cup B)$.
A: 17 := 12+9-4
S: $12+9-4=17$. See [[3.5]].
P: 2

Q: $n(A)=4$ and $n(B)=5$. Find $n(A\times B)$.
A: 20 := 4*5
S: $4\times 5=20$. See [[3.6]].
P: 2

Q: Which interval is $-1\le x<3$?
A: [ ] $(-1,3]$ :: The brackets are the wrong way round.
A: [x] $[-1,3)$ :: Yes. $-1$ is included and 3 is not.
A: [ ] $[-1,3]$ :: 3 is not included.
S: Square for included, round for not included. See [[3.7]].
P: 2

Q: What is the negation of "some cars are red"?
A: [ ] Some cars are not red. :: Both sentences can be true together.
A: [x] No car is red. :: Yes. Not (some are) = none are.
A: [ ] All cars are red. :: This is not the opposite. If all are red, some are red.
S: Not (some are) = none are. See [[3.8]].
P: 2

Q: "If 2 plus 2 is 5, then the moon is made of cheese." In logic, this conditional is
A: [x] true :: Yes. The first part is false, so the conditional is not broken.
A: [ ] false :: It would be false only if the first part were true.
A: [ ] neither :: Every statement is true or false.
S: Only "true, then false" breaks a conditional. See [[3.8]].
P: 2

Q: What is "$n$ is divisible by 6" for "$n$ is divisible by 3"?
A: [x] Sufficient, but not necessary :: Yes. 6 divides $n$ is enough, but 9 shows that it is not needed.
A: [ ] Necessary, but not sufficient :: 9 is divisible by 3 but not by 6.
A: [ ] Both :: Think of 9.
S: If 6 divides $n$, then 3 does too. But 9 is divisible by 3 and not by 6. See [[3.9]].
P: 2
:::

## Part B: several steps

::: exam
Q: $U=\{1,\dots,12\}$, $A$ is the multiples of 2, $B$ is the multiples of 3.
A: $A\cap B$ || 6, 12 := [6,12] !set
A: $A\setminus B$ || 2, 4, 8, 10 := [2,4,8,10] !set
A: $(A\cup B)^c$ || 1, 5, 7, 11 := [q for q in range(1,13) if q%2 and q%3] !set
S: Both: 6 and 12. In $A$ without $B$: 2, 4, 8, 10.
S: Neither: 1, 5, 7, 11. See [[3.4]].
P: 6

Q: 50 people read the news. 28 read it online, 22 on paper, 9 do both.
A: Only online || 19 := 28-9
A: At least one || 41 := 28+22-9
A: Neither || 9 := 50-41
A: Probability of exactly one, as a decimal number || 0.64 := (19+13)/50 !decimal
S: $28-9=19$ and $28+22-9=41$. Neither: $50-41=9$.
S: Exactly one: $19+13=32$, and $\frac{32}{50}=0.64$. See [[3.5]].
P: 8

Q: A die with four sides (1 to 4) is rolled two times.
A: How many results are there? || 16 := 4^2
A: How many have a sum of at least 7? || 3 := len([1 for i in range(1,5) for j in range(1,5) if i+j>=7])
A: Probability that the sum is at least 7 or the first roll is a 4 || 5/16 := len([1 for i in range(1,5) for j in range(1,5) if i+j>=7 or i==4])/16
S: $4\times 4=16$ pairs. Sum at least 7: $(3,4),(4,3),(4,4)$.
S: First roll 4: four pairs, and two of them already have a sum of at least 7. So $3+4-2=5$ of 16. See [[3.6]].
P: 6

Q: Grades: F is $[0,50)$, C is $[50,65)$, B is $[65,80)$, A is $[80,100]$. In a class of 40 students, 6 have the grade F, 14 have C and 12 have B.
A: Grade for 80 points || A := A !text
A: Grade for 49.5 points || F := F !text
A: How many students have an A? || 8 := 40-6-14-12
S: 80 is included in $[80,100]$, and 49.5 is below 50.
S: The grades are a partition: $40-6-14-12=8$. See [[3.7]].
P: 6
:::

## Part C: proofs

::: exam
Q: Claim: $n^2+n+41$ is prime for every natural number $n$.
A: Value for $n=3$ || 53 := 9+3+41
A: Value for $n=40$ || 1681 := 1600+40+41
A: Which positive number, multiplied by itself, gives this value? || 41 := sqrt(1681)
S: $9+3+41=53$, which is prime. $1600+40+41=1681=41\times 41$, which is not.
S: So $n=40$ is a counterexample, and the claim is false. See [[3.10]].
P: 9

Q: You prove $2+6+10+\dots+(4n-2)=2n^2$ by induction.
A: Both sides for $n=1$ || 2 := 2*1^2
A: In the step you add this term to $2k^2$ || 4k+2 := 4*(k+1)-2 !expr
A: The result is 2 times the square of a positive number. Which one, for $k\ge 1$? || k+1 := k+1 !expr
S: For $n=1$: $2=2\times 1^2$.
S: The next term is $4(k+1)-2=4k+2$.
S: $2k^2+4k+2=2(k+1)^2$, the claim for $k+1$. ∎ See [[3.13]].
P: 9

Q: A drawer has socks in 4 colors. How many must you take in the dark to be sure of two with the same color?
A: 5 := 4+1
S: Four socks can all be different. The fifth must match one of them. See [[3.12]].
P: 6
:::

## Write one proof

This part gives no points, because the program behind this page can't judge a proof in your own words. Write it on paper, or in the box. If you can, show it to a teacher or a friend. You can compare your proof as soon as you have checked the exam.

::: tell
Q: Prove your answer to the last question, the one about the socks. Show why your number of socks is always enough. Then show with an example why one sock fewer may not be enough.
S: 4 are not enough: it is possible to take one sock of each color. Then there is no pair.
S: 5 are always enough: assume that there is no pair. Then all 5 socks have different colors.
S: But there are only 4 colors. This is a contradiction, so there is a pair.
S: Both parts are needed. The first one shows that you can't do it with fewer, and the second one shows that 5 always work.
:::
