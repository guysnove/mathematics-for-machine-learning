---
title: Ranking Web Pages
idea: A page is important if important pages link to it. An eigenvector finds out which ones.
needs: ["5.15"]
terms:
  PageRank: "The share of time that a random surfer spends on a page. A high share means an important page."
  random surfer: "An imagined person who clicks on random links forever."
  damping factor: "The probability d that the random surfer follows a link. Otherwise the surfer jumps to any page."
  power method: "Multiplying by the same matrix again and again, until the vector stops changing."
---
You search for "pizza", and a million pages contain this word. Which one should stand at the top? In 1998, two students at Stanford, Sergey Brin and Larry Page, described an answer: let the links decide. A link is like a vote. But not every vote counts the same. A link from an important page should count more. And which pages are important? Those with links from important pages. This sounds like going in circles. An eigenvector ends the circle.

## A surfer who clicks forever

Here is a tiny web with four pages:

| Page | links to |
|---|---|
| A | B |
| B | A and C |
| C | A, B and D |
| D | A |

Now imagine a **random surfer**. This person stands on a page, clicks on one of its links by chance, and does this forever. The surfer comes to a page often if many links lead there, and above all if they come from pages that are visited often. So the share of time on a page tells how important the page is. This share is its **PageRank**.

::: sim pagerank
Follow the surfer
The surfer starts on page A. Click a few times. The size of each circle shows the probability of being there. A has three links coming in, and B has only two. Which one wins in the end?
:::

This is a Markov chain, as in [[5.15]]. Each column of the matrix belongs to the page where you are. If it has 3 links, each of them gets $\frac{1}{3}$:

$$S=\begin{pmatrix}0&\frac{1}{2}&\frac{1}{3}&1\\1&0&\frac{1}{3}&0\\0&\frac{1}{2}&0&0\\0&0&\frac{1}{3}&0\end{pmatrix}$$

Column 3 belongs to C. It has $\frac{1}{3}$ in the rows of A, B and D.

In the long run the probabilities stop changing: $S\mathbf{r}=\mathbf{r}$. So $\mathbf{r}$ is an eigenvector with the eigenvalue 1. Written row by row, for the pages A, B, C and D:

$$a=\tfrac{1}{2}b+\tfrac{1}{3}c+d\qquad b=a+\tfrac{1}{3}c\qquad c=\tfrac{1}{2}b\qquad d=\tfrac{1}{3}c$$

Take $d=1$. Then $c=3$, $b=6$ and $a=6-1=5$. The first row fits too: $3+1+1=5$. The sum is 15, so

$$\mathbf{r}=\left(\tfrac{5}{15},\tfrac{6}{15},\tfrac{3}{15},\tfrac{1}{15}\right)$$

B wins with 40%, although A has more links coming in. Why? B gets the **whole** vote of A, a strong page. A gets only half of the vote of B, a third of the vote of C, and the vote of D, a weak page.

::: ask
Q: A page has the rank 0.3 and links to 6 other pages. How much does it give to each of them?
A: 0.05 := 0.3/6
H: The vote is shared equally.
S: $0.3\div 6=0.05$
W: 0.3 :: This is the whole vote. It is shared by 6 pages.
:::

## Two traps

On the real web, the plain surfer gets into trouble.

- **A dead end.** A page has no links at all. The surfer can't go on. Repair: from such a page, jump to any page, all with the same probability.
- **A closed loop.** Two pages link only to each other. Once inside, the surfer never comes out. If every other page can lead there, and there is no other such loop, these two pages have everything in the end, and all others have 0.

Go back to the experiment and choose the web with the trap. Then make the chance to follow a link smaller than 100%.

The cure for the loop: now and then the surfer gets bored and jumps to a random page. With the probability $d$ the surfer follows a link. With the probability $1-d$ there is a jump, and each of the $n$ pages is equally likely. The number $d$ is the **damping factor**. Brin and Page usually took $d=0.85$.

::: rule PageRank
Let $S$ be the matrix of the links, with dead ends repaired. Then the ranks $\mathbf{r}$ satisfy

$$\mathbf{r}=d\,S\mathbf{r}+\frac{1-d}{n}\begin{pmatrix}1\\\vdots\\1\end{pmatrix}$$

For $0\le d<1$ there is exactly one solution. All its entries are positive, and their sum is 1.

For one page in a web without dead ends: its rank is $\frac{1-d}{n}$ plus $d$ times the sum of $\frac{\text{rank}}{\text{number of links}}$ over all pages that link to it.
:::

With $d=0.85$ our four pages get about 33.3%, 37.6%, 19.7% and 9.3%. The order is still the same: B, A, C, D.

::: why why every start leads to the same ranks
Two surfers start on different pages. Let $\mathbf{p}$ and $\mathbf{q}$ be their probabilities, and let $\mathbf{e}=\mathbf{p}-\mathbf{q}$ be the difference. After one round, the part $\frac{1-d}{n}$ from the jumps is the same for both, so it cancels. Only $d\,S\mathbf{e}$ is left.

How large can that be? Measure the size of $\mathbf{e}$ by adding up all its parts without their signs. $S$ only shares out each part: the shares in a column are not negative, and they add up to 1. So the total size can't grow. It can only get smaller, when a plus and a minus meet. Then the factor $d$ makes everything smaller.

So with $d=0.85$, the size of the difference is multiplied by at most 0.85 in every round. After 100 rounds, less than $0.0000001$ times the first difference is left. Every start leads to the same list, and this list is the solution of the rule.
:::

## Billions of pages

Nobody solves this with Gaussian elimination, because the table is far too large. Instead, start with equal ranks and multiply, again and again, until almost nothing changes. This is the **power method**. Most entries of $S$ are 0, because a page links to only a few others. So one round is cheap. Page and Brin reported that about 52 rounds were enough for a web with 322 million links.

## Worked examples

::: example Write the matrix
Q: X links to Y. Y links to X and Z. Z links to X and Y. Write the matrix $S$, and check that every column has the sum 1.
S: Column X: the only link goes to Y. So it is $(0,1,0)$.
S: Column Y: two links, to X and Z. So it is $\left(\frac{1}{2},0,\frac{1}{2}\right)$.
S: Column Z: two links, to X and Y. So it is $\left(\frac{1}{2},\frac{1}{2},0\right)$.
A: $S=\begin{pmatrix}0&\frac{1}{2}&\frac{1}{2}\\1&0&\frac{1}{2}\\0&\frac{1}{2}&0\end{pmatrix}$. Each column has the sum 1.
:::

::: example Find the ranks without jumps
Q: Take the web with X, Y and Z from the first example, and $d=1$. Which list of ranks reproduces itself?
S: The rows say $x=\frac{1}{2}y+\frac{1}{2}z$, then $y=x+\frac{1}{2}z$, and $z=\frac{1}{2}y$.
S: Take $z=2$. Then $y=4$, and $x=2+1=3$.
S: Check the second row: $3+1=4$. It fits.
S: The sum is $3+4+2=9$. Divide by it.
A: $\left(\frac{3}{9},\frac{4}{9},\frac{2}{9}\right)$. Page Y is the most important one.
:::

::: example A trap, and the way out
Q: A links to B, B links to C, and C links back to B. What happens without jumps? Find the ranks for $d=0.8$.
S: Without jumps: the surfer goes from A to B and never comes back. Then it is B, C, B, C forever. A gets 0, and the probabilities of B and C never settle down.
S: With $d=0.8$ and three pages, every page gets $\frac{0.2}{3}=\frac{1}{15}$ from the jumps. No link leads to A, so $a=\frac{1}{15}$.
S: $b=\frac{1}{15}+0.8(a+c)$ and $c=\frac{1}{15}+0.8b$.
S: Put $a$ and $c$ into the first equation: $b=\frac{1}{15}+\frac{0.8}{15}+\frac{0.8}{15}+0.64b$. So $0.36b=\frac{2.6}{15}$ and $b=\frac{13}{27}\approx 0.481$.
S: Then $c=\frac{1}{15}+0.8\times\frac{13}{27}\approx 0.452$. Check the sum: $0.067+0.481+0.452=1$.
A: About 6.7%, 48.1% and 45.2%. Now there is one clear answer, and A is no longer at 0.
:::

%% M([0,1/2,1/3,1],[1,0,1/3,0],[0,1/2,0,0],[0,0,1/3,0])*V(5,6,3,1) == V(5,6,3,1)
%% M([0,1/2,1/2],[1,0,1/2],[0,1/2,0])*V(3,4,2) == V(3,4,2)
%% solve([a-1/15,b-1/15-4/5*(a+c),c-1/15-4/5*b],[a,b,c]) == {a:1/15,b:13/27,c:61/135}
%% solve([a-3/80-17/20*(b/2+c/3+d),b-3/80-17/20*(a+c/3),c-3/80-17/20*b/2,d-3/80-17/20*c/3],[a,b,c,d])[a] ~ 0.333
%% solve([a-3/80-17/20*(b/2+c/3+d),b-3/80-17/20*(a+c/3),c-3/80-17/20*b/2,d-3/80-17/20*c/3],[a,b,c,d])[b] ~ 0.376
%% solve([a-3/80-17/20*(b/2+c/3+d),b-3/80-17/20*(a+c/3),c-3/80-17/20*b/2,d-3/80-17/20*c/3],[a,b,c,d])[c] ~ 0.197
%% solve([a-3/80-17/20*(b/2+c/3+d),b-3/80-17/20*(a+c/3),c-3/80-17/20*b/2,d-3/80-17/20*c/3],[a,b,c,d])[d] ~ 0.093
%% 0.85**100 ~ 0.0000001
%% M([0,1/2,1/3,0],[1,0,1/3,1],[0,1/2,0,0],[0,0,1/3,0])*V(4,6,3,1) == V(4,6,3,1)

## In machine learning

::: note
The idea works for many networks, not only for web pages: scientific papers that cite each other, people who follow each other, products that are bought together. Some recommendation systems use a version in which the surfer always jumps back to **your** favorites. Then the ranks show what is close to you. At Google, links are still one of many signals, but the method has changed a lot since 1998.
:::

## Practice

::: practice
Q: Page P has links to 4 different pages, and one of them is Q. The surfer is on P and follows a link. What is the probability of going to Q?
A: 0.25 := 1/4
H: All links are equally likely.
S: $\frac{1}{4}=0.25$

Q: The pages are X, Y, Z in this order. X links to Y and Z. Write the column of X.
A: 0, 1/2, 1/2 := [0,1/2,1/2] !list
H: X does not link to itself.
S: Two links, so each gets $\frac{1}{2}$: the column is $\left(0,\frac{1}{2},\frac{1}{2}\right)$.

Q: There are no jumps. Only two pages link to B. The first has the rank 0.4 and 2 links in all. The second has the rank 0.2 and only this one link. Find the rank of B.
A: 0.4 := 0.4/2+0.2
H: Each page shares its rank equally among its links.
S: $0.4\div 2+0.2\div 1=0.2+0.2=0.4$

Q: Which link is worth more to you?
A: [ ] One from a page with the rank 0.3 and 10 links :: It gives $0.3\div 10=0.03$.
A: [x] One from a page with the rank 0.1 and 2 links :: Yes. It gives $0.1\div 2=0.05$.
A: [ ] Both are worth the same :: Divide each rank by the number of links.
S: $0.3\div 10=0.03$ and $0.1\div 2=0.05$. A strong page with many links gives little to each of them.

Q: A web has 4 pages and no dead ends, and $d=0.85$. No page links to page N. What is the rank of N?
A: 0.0375 := 0.15/4
H: Only the jumps lead there.
S: $\frac{1-0.85}{4}=\frac{0.15}{4}=0.0375$
W: 0 :: Without jumps this would be right. But the surfer sometimes jumps to N.

Q: H links to P and Q. Both P and Q link only back to H. Which ranks reproduce themselves, without jumps? Give the ranks of H, P and Q.
A: 1/2, 1/4, 1/4 := [2/4,1/4,1/4] !list
H: $p=\frac{1}{2}h$, $q=\frac{1}{2}h$ and $h=p+q$.
S: Take $p=1$. Then $q=1$ and $h=2$. The sum is 4, so the ranks are $\frac{1}{2}$, $\frac{1}{4}$ and $\frac{1}{4}$.

Q: In the web with H, P and Q, the surfer starts on H and never jumps. What happens to the probability of being on H?
A: [ ] It settles down at $\frac{1}{2}$. :: Write down the first four rounds.
A: [x] It is 1, 0, 1, 0, and so on. :: Yes. After an even number of clicks the surfer is always on H.
A: [ ] It goes to 0. :: Every second click leads back to H.
S: From H the surfer goes to P or Q, and from there always back to H. So the probability jumps between 1 and 0 forever. With jumps ($d<1$) it settles down.

Q: Why do we need the jumps to random pages?
A: [ ] They make the calculation exact. :: The calculation is not the problem. The surfer is.
A: [x] Without them, a closed loop can keep the surfer forever. :: Yes. With jumps, every page can be reached from every other page.
A: [ ] They give the first page more visitors. :: Every page is equally likely in a jump.
S: With jumps the surfer always gets out again, and there is exactly one long-run answer.
:::

## Common mistakes

::: mistakes
The page with the most links coming in always wins. => It also matters who links to you, and how many other links that page has.
Writing the links of a page into its row. => In this book, column A says where you can go **from** A. So each column has the sum 1.
:::

## On your own

::: own
Q: Take the first web of this lesson: A links to B, B to A and C, C to A, B and D, and D to A. The owner of D changes one link. Now D links to B, and no longer to A. There are no jumps. Find the new ranks of A, B, C and D, as fractions. Does A lose a lot?
A: A || 2/7 := 4/14 !fraction
A: B || 3/7 := 6/14 !fraction
A: C || 3/14 := 3/14 !fraction
A: D || 1/14 := 1/14 !fraction
S: The equations are now $a=\frac{1}{2}b+\frac{1}{3}c$, $b=a+\frac{1}{3}c+d$, $c=\frac{1}{2}b$ and $d=\frac{1}{3}c$.
S: Take $d=1$. Then $c=3$, $b=6$ and $a=3+1=4$. Check the second one: $4+1+1=6$.
S: The sum is 14. The ranks are $\frac{4}{14}=\frac{2}{7}$, $\frac{6}{14}=\frac{3}{7}$, $\frac{3}{14}$ and $\frac{1}{14}$.
S: A falls from about 33% to about 29%. One link from a weak page changes only a little.
:::

## Explain it yourself

::: tell
Q: Explain to a friend how a page with two links can stand above a page with three links. Then say why the ranks are an eigenvector.
S: A link counts as much as the page behind it, shared by the number of its links. One link from a strong page can be worth more than several from weak pages.
S: The surfer follows links again and again. Each click is one multiplication by the matrix.
S: In the long run the probabilities don't change any more. A vector that a matrix does not change is an eigenvector with the eigenvalue 1.
:::
