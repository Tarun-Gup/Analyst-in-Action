---
title: "FILTER vs KEEPFILTERS in DAX (Power BI Guide)"
layout: post.njk
date: 2022-08-22
description: "A practical comparison of FILTER and KEEPFILTERS in DAX, explaining how each function affects filter context and when to use them in Power BI."
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---



Do you struggle to spot the difference between different types of filters that are available in Power BI? It can turn out to be vague for beginners in Power BI. In today's article, we will refer to these filters and explain the purpose of each one of them. If you are a novice to Power BI then you must refer to our previous blog which covers an overview of different filters that exist in Power BI. (Different Filters in Power BI).

As most of you are aware there are countless methods to attain the same result using DAX but the key thing to keep in mind is the efficiency of the DAX formula in that particular situation. For this article I am using Sample Superstore data (you can download it from kaggle.com). I will demonstrate the purpose of every formula.

## First, what is filter context?

Everything in this post depends on one idea. Every number in a report is calculated inside a filter context, which is the set of filters that apply at that moment. A slicer adds a filter. A row in a matrix adds a filter. A page or report filter adds a filter. When DAX calculates a measure, it only sees the rows that survive all of these filters.

`CALCULATE` is the function that lets us change this context. We give it a measure and one or more filters, and it recalculates the measure with the new context. The only question is how our new filter combines with the filters that are already there. Replace them, add to them, or look at the whole table first? That is the real difference between the three options we look at below.

## Boolean filter in CALCULATE

Let's get started!!! so the basic idea is to calculate sales for every sub-category and by using the filter formula I need to see sales in the corporate segment.   

```DAX

Corporate Sales =
CALCULATE ( SUM ( Orders[Sales] ), 'Orders'[Segment] = "Corporate" )

```

![Corporate Sales measure using CALCULATE with a Segment filter, and a sub-category table with the Corporate Sales column highlighted](/assets/images/filter-vs-keepfilters-dax-power-bi/step-1.png)

The above-mentioned formula is the basic approach. When you pass a simple condition like this to `CALCULATE`, DAX treats it as a shortcut for `FILTER ( ALL ( column ), condition )`. It is compact and usually the most efficient option, but each condition can refer to only one column. If you need another condition, such as the Region, you can add another filter argument. If a single condition has to compare two columns or use a measure, you need `FILTER`.

## FILTER

The next option is to use `FILTER` explicitly. `FILTER` goes through the table row by row and keeps the rows that meet your condition, so it can compare different columns of the same table and can use measures. That flexibility comes at a cost: on a table with millions of rows it is generally slower than the simple column condition above, so use it when you really need it.

```DAX

Corporate Sales using Filter =
CALCULATE (
    SUM ( Orders[Sales] ),
    FILTER ( 'Orders', 'Orders'[Segment] = "Corporate" )
)

```

![Table comparing Corporate Sales and Corporate sales using FILTER, which both give the same result by sub-category](/assets/images/filter-vs-keepfilters-dax-power-bi/step-2.png)

You can another filter condition apart from the segment just by adding && and the 'Orders'[Region]="East" {another condition}. This is the case where `FILTER` is the right tool.

> **Pro tip:** Do not confuse `FILTER` with `FILTERS`. `FILTER` returns a table of the rows that meet a condition. `FILTERS` returns the values of a column that are currently filtered directly, for example `FILTERS ( Orders[Region] )` returns the regions that are selected right now. They do very different jobs.

## KEEPFILTERS

The last formula is `KEEPFILTERS`. It does not make the calculation faster. It changes how your filter combines with filters that are already applied. By default, a condition inside `CALCULATE` replaces any existing filter on the same column. `KEEPFILTERS` keeps the existing filter and applies yours on top of it, so only the rows that satisfy both remain. Let's check what the formula looks like.

```DAX

Corporate Sales with Keepfilters =
CALCULATE (
    SUM ( Orders[Sales] ),
    KEEPFILTERS ( 'Orders'[Segment] = "Corporate" )
)


```

![Table comparing the three Corporate sales measures, including the KEEPFILTERS version, with identical values](/assets/images/filter-vs-keepfilters-dax-power-bi/step-3.png)

All three formulas give the same result as long as nothing else filters the Segment column. The difference appears when something does. Suppose a slicer has "Consumer" selected. The first formula replaces that selection and still shows Corporate sales. The `FILTER ( 'Orders', ... )` version and `KEEPFILTERS` both respect the slicer and return a blank, because no row is both Consumer and Corporate. So choose by the behaviour you want, not by speed: use the simple condition by default, `FILTER` when you need more complex logic, and `KEEPFILTERS` when your condition should narrow down the current selection instead of overriding it. For the official definitions, see Microsoft's documentation for [KEEPFILTERS](https://learn.microsoft.com/en-us/dax/keepfilters-function-dax) and [FILTER](https://learn.microsoft.com/en-us/dax/filter-function-dax).

## See the difference in a matrix

The easiest way to feel the difference is to build a matrix with Segment on the rows and put the three measures next to each other. With nothing else on the page, you will see a different result in the first measure. Because it replaces the filter on Segment, the Corporate number repeats on every row, even in the Consumer row. The `KEEPFILTERS` measure shows the Corporate value in the Corporate row and blank in the others, because the row filter is kept.

Neither result is wrong. It depends on what you want to show. If the report needs "Corporate sales no matter what is selected", for example as a fixed comparison, then replacing the filter is exactly right. If the measure should answer "sales that are Corporate within what the user has selected", then you want the filter to be kept. Mixing up the two is one of the most common reasons why a number looks right in a card and wrong in a table.

## Which one should you use?

Here is how I think about it when I write a measure:

- Start with the simple condition inside `CALCULATE`. It is short and easy to read.
- Move to `FILTER` when the condition needs more than one column of the same table, or when it needs to use a measure.
- Add `KEEPFILTERS` when the result should stay inside the current selection and not override it.

And whatever you choose, test the measure with a slicer and in a matrix, not only in a card. A measure that works in one place can behave differently in another, and the only way to know is to check. If you want to go deeper into how filters are removed and kept, our post on [ALL vs ALLSELECTED vs ALLEXCEPT](/posts/all-vs-allselected-vs-allexcept-dax-power-bi/) covers the other side of this topic.
