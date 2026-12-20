---
title: "FILTER vs KEEPFILTERS in DAX: Which One to Use and Why (Power BI Guide)"
layout: post.njk
date: 2022-08-22
description: "How a condition, FILTER and KEEPFILTERS each change filter context in DAX, with a matrix example and a DAX Studio test of which one runs lighter in Power BI."
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---



Do you struggle to spot the difference between the different ways of filtering inside a DAX measure? It can feel vague when you are new to Power BI, and the three options we look at here, a simple condition, `FILTER` and `KEEPFILTERS`, often return the same number in a card. In this article I explain what each one does to the filters that are already on your report, and then we test them in DAX Studio to see how they behave behind the scenes.

There are countless ways to get the same result in DAX, but the key thing to keep in mind is how the formula behaves in your situation. For this article I am using Sample Superstore data (you can download it from kaggle.com). If you are new to filters in Power BI, our earlier post on the different filters that exist in Power BI is a good place to start.

## First, what is filter context?

Everything in this post depends on one idea. Every number in a report is calculated inside a filter context, which is the set of filters that apply at that moment. A slicer adds a filter. A row in a matrix adds a filter. A page or report filter adds a filter. When DAX calculates a measure, it only sees the rows that survive all of these filters.

`CALCULATE` is the function that lets us change this context. We give it a measure and one or more filters, and it recalculates the measure with the new context. The only question is how our new filter combines with the filters that are already there. Replace them, add to them, or look at the whole table first? That is the real difference between the options we look at below.

## Boolean filter in CALCULATE

Let's get started. The basic idea is to calculate sales for every sub-category and, by using a filter, to see sales in the Corporate segment.

```DAX

Corporate Sales =
CALCULATE ( SUM ( Orders[Sales] ), 'Orders'[Segment] = "Corporate" )

```

![Corporate Sales measure using CALCULATE with a Segment filter, and a sub-category table with the Corporate Sales column highlighted](/assets/images/filter-vs-keepfilters-dax-power-bi/step-1.png)

The above formula is the basic approach. When you pass a simple condition like this to `CALCULATE`, DAX treats it as a shortcut for `FILTER ( ALL ( column ), condition )`. It is compact and usually the most efficient option, but each condition can refer to only one column. If you need another condition, such as the Region, you can add another filter argument. If a single condition has to compare two columns or use a measure, you need `FILTER`.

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

You can add another filter condition apart from the segment, for example `&& 'Orders'[Region] = "East"`. This is the case where `FILTER` is the right tool.

> **Pro tip:** Do not confuse `FILTER` with `FILTERS`. `FILTER` returns a table of the rows that meet a condition. `FILTERS` returns the values of a column that are currently filtered directly, for example `FILTERS ( Orders[Region] )` returns the regions that are selected right now. They do very different jobs.

## KEEPFILTERS

The last option is `KEEPFILTERS`. It does not make the calculation faster by itself. It changes how your filter combines with filters that are already applied. By default, a condition inside `CALCULATE` replaces any existing filter on the same column. `KEEPFILTERS` keeps the existing filter and applies yours on top of it, so only the rows that satisfy both remain. Let's check what the formula looks like.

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

## A second example: ALL, VALUES and KEEPFILTERS side by side

Let's take the same idea one step further with a second measure. The idea is to get sales for the sub-category "Tables" and look at it in a matrix of category and sub-category.

![Matrix of sales by category and sub-category comparing the basic filter, FILTER with ALL, FILTER with VALUES and KEEPFILTERS measures](/assets/images/do-we-really-need-keepfilters-dax/step-1.png)

Looking at the image above, the measures all look alike at first. The DAX for the basic version is as follows.

```DAX

TABLE Sales =
    CALCULATE ( [Total Sales], 'SampleSuperstore'[SubCategory] = "Tables" )

```

### Why the first measure looks wrong

In a matrix, each row adds a filter for its own sub-category. When we write a condition like `SubCategory = "Tables"` inside `CALCULATE`, DAX does not add it to the row's filter. It replaces the filter that is already on that column. So every row shows the sales for Tables, no matter which sub-category the row is for. Looking at the totals it does make sense, but in a table or matrix the result can confuse the user.

What we want is for Tables to show its own sales and every other row to stay blank. The three versions below are three ways to get there.

### Three ways to write it

The second method uses `ALL` and `FILTER`. `ALL` removes any filter on the column you pass to it (here the sub-category), so `FILTER` can pick out "Tables" from all sub-categories. Because the existing sub-category filter is gone, we get the Tables sales for the whole category in every row. It behaves like the basic approach.

```DAX

Filter with All =
CALCULATE (
    [Total Sales],
    FILTER (
        ALL ( SampleSuperstore[SubCategory] ),
        SampleSuperstore[SubCategory] = "Tables"
    )
)

```

The third method uses `FILTER` with `VALUES`. `VALUES` returns the distinct values that are visible in the current context, so the existing filters stay in play. The DAX is similar to the previous one, with `ALL` replaced by `VALUES`.

```DAX

Filter with Values =
CALCULATE (
    [Total Sales],
    FILTER (
        VALUES ( 'SampleSuperstore' ),
        SampleSuperstore[SubCategory] = "Tables"
    )
)

```

This version shows sales only for Tables and blanks for the other sub-categories. Many DAX developers prefer either `FILTER` with `VALUES` or `KEEPFILTERS`, because they respect the filters that are already on the report.

The fourth method is `KEEPFILTERS`. It lets you add a filter without losing the external filters that are already applied.

```DAX

Sales with Keepfilters =
CALCULATE (
    [Total Sales],
    KEEPFILTERS ( SampleSuperstore[SubCategory] = "Tables" )
)

```

### What KEEPFILTERS changes

As said above, `KEEPFILTERS` does not make the filter faster by itself. It changes how the new filter is combined with the old one. Instead of replacing the existing filter on the column, it keeps it and applies yours on top. In our matrix, the Chairs row keeps its own filter and we add "Tables" on top. No row is both Chairs and Tables, so the result is blank. The Tables row stays as Tables and shows its sales.

## Comparing performance in DAX Studio

Now that the DAX is clear, let's take a look at how each version performs in DAX Studio. To do so I connected my Power BI report to DAX Studio and defined the measures there. How to do it? Just right-click on the specific measure and you will get an option to define your measure. For a closer look at the tool itself, see our post on [optimizing measures with DAX Studio](/posts/optimizing-measures-dax-studio-power-bi/).

![DAX Studio query for the Filter with All measure, with its result table of 206,965.53 below](/assets/images/do-we-really-need-keepfilters-dax/step-2.png)

On line 12 I have included an `EVALUATE` statement to get the same result as in Power BI. Now we will take a glimpse at the server timings.

![DAX Studio server timings for the first measure: two storage engine queries, one scanning 120 rows](/assets/images/do-we-really-need-keepfilters-dax/step-3.png)

The first thing I noticed is that using `FILTER` with `ALL` generates 2 queries in the background, which will affect the load time at the end. Also note the number of rows the DAX scans to give the result. Similarly, I did this exercise with `FILTER` and `VALUES`, and the server timings are as follows.

![DAX Studio server timings for the second measure: two storage engine queries, each returning 6 rows](/assets/images/do-we-really-need-keepfilters-dax/step-4.png)

The number of queries is still the same but the number of rows gets reduced, which is a good sign for the performance. Let's see the result for `KEEPFILTERS`.

![DAX Studio server timings for the KEEPFILTERS measure: a single storage engine query returning 6 rows](/assets/images/do-we-really-need-keepfilters-dax/step-5.png)

The number of queries is reduced to 1. When comparing the three, `KEEPFILTERS` turned out to be the most efficient in this test, but this is one model and one measure, so treat the result as an example and not a rule. The speed benefit comes from the engine doing less work, not from a trick in the function. Always check the performance of your own DAX in DAX Studio. As a BI developer you should be aware of how your DAX performs, and there is no hard rule to use `KEEPFILTERS` every time. It depends on the use case.

## Which one should you use?

Here is how I think about it when I write a measure. Ask what should happen when the report already has a filter on the same column.

- Start with the simple condition inside `CALCULATE`. It is short and easy to read, and it is the right choice when the new filter should override whatever is selected.
- Move to `FILTER` when the condition needs more than one column of the same table, or when it needs to use a measure.
- Add `KEEPFILTERS` when the result should stay inside the current selection and not override it. When the logic is more complex, `FILTER` with `VALUES` gives you the same respect for existing filters.

And whatever you choose, test the measure with a slicer and in a matrix, not only in a card. A measure that works in one place can behave differently in another, and the only way to know is to check. If you want to go deeper into how filters are removed and kept, our post on [ALL vs ALLSELECTED vs ALLEXCEPT](/posts/all-vs-allselected-vs-allexcept-dax-power-bi/) covers the other side of this topic.
