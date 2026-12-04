---
title: "Playing with Totals in Power BI"
layout: post.njk
date: 2025-04-19
description: "A practical guide to understanding and controlling totals in Power BI, including common mistakes and techniques to get accurate results."
featuredImage: /assets/images/playing-with-totals-power-bi/cover.png
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---


Are you a fan of matrix visual in Power BI? If you are as I am, I always struggle to get the correct totals and get something else instead of the totals it can be average. After a lot of research and going over different community posts, finally we have found 3 common scenarios that can elevate your matrix to the next level.

To start with, I am using Sample Superstore data. Let's first explain the 3 different scenarios that we will tackle -
- We would like to show both Total Sales and Average Monthly Sales across different categories and different periods.
- We would like to show the Average Sales in the row subtotals and Total Sales in the column subtotals.
- Last and the most interesting scenario is to show the Total sales excluding the furniture sales in the row subtotals and total sales in the column subtotals.

## Get the correct totals first

Let's start by getting the correct totals in a matrix. Generally, if use basic Sum, Average... functions in your measures then most likely you will get the incorrect totals. But why? The simple answer is that a total is calculated by the same measure over a bigger filter context, and does not add up the rows above it, so the measure has to be written with that in mind. How to get it right then? Use of iterator functions such as SUMX, and AVERAGEX.. to know more about it in detail we would recommend having a quick read on one of the most popular blogs on our website- [Why totals look wrong in Power BI](/posts/why-totals-look-wrong-power-bi/).

## Scenario 1: two measures across the matrix

Once you have the totals corrected we will start with the first scenario. So, we will pull Order Year (calculate column) in the columns and Category in the rows. For every year we would like to see Average Monthly Sales next to the Total Sales. We would need a different measure that will help to land into this condition if there is one value provided for the year then show the total sales otherwise the average sales are calculated with AVERAGEX.

```DAX
Avg Monthly Sales =
IF (
    HASONEVALUE ( 'Date'[Year] ),
    [Total Sales],
    AVERAGEX (
        SUMMARIZE ( 'Date', 'Date'[MonthNumber] ),
        [Total Sales]
    )
)
```


We have utilized HASONEVALUE to define this condition. HASONEVALUE checks if a particular column has a single value if not then it returns FALSE. We have taken advantage of the FALSE scenario of HASONEVALUE. We would recommend, to refer the DAX Guide for HASONEVALUE to know in detail what else can be achieved with this function.

## Scenario 2: different subtotals for rows and columns

Easy peasy lemon squeezy!! 😂 Moving to the second scenario, now we are looking for a similar setup as the first scenario but this time we only need the average sales on the row subtotals and total sales as the column subtotals. To achieve it with a single measure we will take benefit of basic SWITCH and ISINSCOPE functions.

```DAX
Correct Subtotals =SWITCH (
    TRUE (),
    ISINSCOPE ( SampleSuperstore[Category] )
        && ISINSCOPE ( SampleSuperstore[Order Year] ), [Total Sales],
    ISINSCOPE ( SampleSuperstore[Category] ), [Average Sales],
    ISINSCOPE ( SampleSuperstore[Order Year] ), [Total Sales],
    [Total Sales]
)

```

To calculate Average Sales we are using this measure

```DAX
Average Sales =
CALCULATE (
    AVERAGEX ( VALUES ( SampleSuperstore[Order Year] ), [Total Sales] )
)

```

![Matrix of total sales by category and year with an Average Sales column and a Total Sales row highlighted](/assets/images/playing-with-totals-power-bi/step-1.png)

What is going on here 😵‍💫??? Okay, let's debunk the DAX step by step. To understand the Correct Subtotals measure wewill first need to understand the function ISINSCOPE. In simple words, ISINSCOPE allows us to detect if a particular field is in the row or column of a visual. To understand ISINSCOPE in detail we would recommend visiting [DAXGUIDE](https://dax.guide)

```DAX
Correct Subtotals DEBUNKED =
SWITCH (
    TRUE (),
    ISINSCOPE ( Row_Name )
        && ISINSCOPE ( Column_Name ), [Total Sales], -- show all inner values
    ISINSCOPE ( Row_Name ), [Average Sales],         -- row subtotal
    ISINSCOPE ( Column_Name ), [Total Sales],        -- column subtotal
    [Total Sales]                                    -- grand total
)
```

## Scenario 3: total excluding a category

Too much playing with DAX for the day!! Let's do one last scenario, we would like to show the Order year in the row and Categories in the column. Row subtotals should represent the Sales without the furniture category sales and column subtotals should show the total sales.

```DAX
Correct Subtotals excluding furniture =
SWITCH (
    TRUE (),
    ISINSCOPE ( SampleSuperstore[Category] )
        && ISINSCOPE ( SampleSuperstore[Order Year] ), [Total Sales],
    ISINSCOPE ( SampleSuperstore[Order Year] ), [Sales excluding furniture],
    ISINSCOPE ( SampleSuperstore[Category] ), [Total Sales],
    [Sales excluding furniture]
)
```
![Matrix of sales by order year and category with a Sales excluding furniture column and a Total Sales for a category row](/assets/images/playing-with-totals-power-bi/step-2.png)

It's too confusing now. Okay, let's create a debunk measure for it then. We are using the same ISINSCOPE function which will return TRUE if a particular field is used in the row or column in a visual (matrix in this case). Otherwise, it will return FALSE.

> **Pro tip:** Using all these measures is fun but beware that by default matrix will only show totals as the label for the column and row subtotals. To change it select the matrix and go to the Column Subtotal and Row Subtotal to change it. Also, if you do not want to provide a label just click on the Subtotal label and provide a space.

![Matrix format pane with the Columns subtotal setting and Show subtotal turned on, highlighted](/assets/images/playing-with-totals-power-bi/step-3.png)

Isn't it amazing?? In this blog, we have only explored 3 scenarios but there can be more such scenarios. Most of such scenarios can be tackled with a slight tweaking to the measures provided above. We would strongly recommend before you try these measures have a basic understanding of HASONEVALUE and ISINSCOPE. 
