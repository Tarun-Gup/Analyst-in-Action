---
title: "ALL vs ALLSELECTED vs ALLEXCEPT in DAX (Power BI Guide)"
layout: post.njk
date: 2022-08-26
description: "A clear explanation of the differences between ALL, ALLSELECTED, and ALLEXCEPT in DAX, including how they affect filter context in Power BI."
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---



We have several types of ALL available in the DAX and it is quite difficult to write a DAX using any of them if you aren't aware of each of them and the purpose they serve in different situations. In today's article, we will mainly focus on ALL, ALLSelected, and AllExcept. I will highlight the purpose of each of them and the difference between them.

## ALL: remove every filter

Let's get started with the basic DAX which every BI Analyst or DAX expert is familiar with. Before diving into the DAX let's define the use case. We are currently using the Sample Superstore data. The idea is to look for corporate sales in the east region. If you want to know how to calculate Corporate Sales using filters and keep filters you can refer to one of our old blogs [Filter vs KEEPFILTERS in Power BI](/posts/filter-vs-keepfilters-dax-power-bi/).

```DAX

East Corporate Sales =
CALCULATE (
    [Corporate Sales],
    FILTER ( ALL ( Orders[Region] ), Orders[Region] = "East" )
)

```

![East Corporate Sales measure using CALCULATE with FILTER and ALL, and a sub-category table with the East column highlighted](/assets/images/all-vs-allselected-vs-allexcept-dax-power-bi/step-1.png)

`Corporate Sales` is another measure that we defined using simple DAX. `ALL` removes every filter from the table or columns you pass to it, no matter where the filter comes from, including slicers on the page. That is why `ALL ( Orders[Region] )` lets the measure ignore any region selected in a slicer. You can also get the same result by selecting the East region and the Corporate segment in the filters for the visual.

> **Pro tip:** `ALL` can be used in two ways. As a filter argument inside `CALCULATE`, it removes the filters on the columns or table you pass in. As a table function (for example inside `COUNTROWS ( ALL ( Orders ) )`), it returns every row of the table while ignoring filters. If you only want to clear filters inside `CALCULATE`, `REMOVEFILTERS` does the same job and makes the intent clearer.

## ALLSELECTED: respect the outer filters

Now let's see `ALLSELECTED`. `ALL` clears every filter on the columns you name, but `ALLSELECTED` is more careful. It removes the filters that come from the visual itself, such as the rows and columns of a matrix, and keeps the filters that come from outside the visual, such as slicers, page filters and report filters. That makes it the right choice for calculations like "share of the total of what the user selected".

We will take the same example as above and calculate sales with `ALLSELECTED`. The result is the same here because nothing outside the visual filters the Region. As in the image below, we only passed one argument to the formula, but you can pass several.

```DAX

East Corporate Sales All Selected =
CALCULATE (
    [Corporate Sales],
    ALLSELECTED ( Orders[Region] ),
    Orders[Region] IN ( "East" )
)

```

![East Corporate Sales measure using ALLSELECTED, and the same sub-category table with the East column highlighted](/assets/images/all-vs-allselected-vs-allexcept-dax-power-bi/step-2.png)

You can replace `ALL` with `REMOVEFILTERS` when it is used as a `CALCULATE` filter argument, but you cannot do the same with `ALLSELECTED`. `ALLSELECTED` can behave in subtle ways depending on the visual it is used in, so this is just an overview of what it does. A common use is a percentage of the visible total, such as `DIVIDE ( [Corporate Sales], CALCULATE ( [Corporate Sales], ALLSELECTED ( Orders[SubCategory] ) ) )`: the denominator is the total of the sub-categories left after the slicers are applied. Neither `ALL` nor `ALLSELECTED` is "better". Pick the one that matches the question you are answering.

## ALLEXCEPT: keep only chosen filters

At last, we will take a look at ALLExcept which is also most commonly used in DAX. I am considering the same situation in the matrix.

![Result of the ALLSELECTED measure by sub-category, with the East sales column and its 2,00,409.35 total highlighted](/assets/images/all-vs-allselected-vs-allexcept-dax-power-bi/step-2.png)

In the above image you can see the same value for every subcategory in the highlighted column it is because AllExcept removes the filter from all the columns in the orders table except the region and hence we are getting the same value. Here is the formula that I used.

```DAX

All Except Sales =
CALCULATE ( [Corporate Sales], ALLEXCEPT ( Orders, Orders[Region] ) )

```

## How to pick the right one

All three functions are about the same thing: what happens to the filters that are already there. A simple way to remember them:

- `ALL` clears the filters on what you name, from anywhere, so slicers are ignored too. Use it when you want a grand total that never changes.
- `ALLSELECTED` clears only what comes from the visual and respects slicers and page filters. Use it for a share of what the user is looking at.
- `ALLEXCEPT` clears everything on the table except the columns you list. Use it when you want to keep one or two filters and ignore the rest.

If you are not sure, put the three versions in a matrix next to each other with a slicer on the page, and move the slicer. You will see right away which one moves with the slicer and which one does not.

## A mistake to watch for

`ALLEXCEPT` only works with the columns of the table you give it. In a model with separate dimension tables, a filter that comes from a related table, like a Product or Customer table, may still be applied, even if you pass the fact table to `ALLEXCEPT`. If you get a value that does not look like it ignores everything you expected, check which table the filter is really coming from.

Another thing is to be careful with percentages. If the denominator uses `ALL` and the slicer is set to one region, the percentage will be calculated against the total of all regions and not against the region that the user selected. That is sometimes what you want and sometimes not, so decide it on purpose, and not by accident.
