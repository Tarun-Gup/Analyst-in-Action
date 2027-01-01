---
title: "Using Variables in DAX (Power BI Guide)"
layout: post.njk
date: 2022-09-02
description: "A practical guide to using variables in DAX to improve readability, performance, and maintainability of Power BI calculations."
tags:
  - posts
  - dax
  - powerbi
  - performance
  - best-practices
---



Variables are an integral part of almost every programming language, and they play a significant role in DAX too. A variable is declared with `VAR`, and every DAX expression that uses `VAR` must end with `RETURN`, which gives the final value the formula should return. You can define as many variables as you need before `RETURN`.

## A simple example

Let's see how variables work under different conditions. I am considering Sample Superstore data. The use case is getting the West region sales. For that, we first define the overall sales as the sum of Sales, and then show all the regions and their respective sales.


```DAX

Overall Sales =
SUM ( SampleSuperstore[Sales] )

```

Now, I am looking for West Region Sales. You can achieve the same by using the Calculate and filters [How to use Calculate and Filters?](/posts/filter-vs-keepfilters-dax-power-bi/)but let's try to achieve it by Var. We will define a variable called "WestSales" for that.

```DAX

West Sales =
VAR WestSales =
    FILTER ( ALL ( SampleSuperstore[Region] ), SampleSuperstore[Region] = "West" )
RETURN
    CALCULATE ( [Overall Sales], WestSales )

```

![West Sales measure using a variable with FILTER and ALL, and a region table where every row shows 725,457.82](/assets/images/using-variables-dax-power-bi/step-1.png)

Now, I am looking to get the percentage of sales for the west region by dividing the west sales by the overall sales. We can do this using basic calculation and dividing but let's explore how can we do the same using VAR. 

```DAX

Percentage of Sales =
VAR SalesTotal = [Overall Sales]
VAR WestSales = [West Sales]
RETURN
    DIVIDE ( WestSales, SalesTotal )

```

As you can see we defined two variables SalesTotal and West Sales also. Let's take all the sub-categories in the matrix and let's see how much percentage of sales is contributed by West.

![Table of overall sales, West sales and percentage of sales by sub-category, with the percentage column highlighted and a total of 31.58%](/assets/images/using-variables-dax-power-bi/step-2.png)

Yes, that's how variable functions in DAX but if you can achieve the same result without Var then why should we opt for this? Yes, you can achieve the same without Var but let's consider a scenario where you have to create lots of measures with the same fields. Generally, it occurs when you are trying to create YoY, MoM, and so on.

## Variables remove repeated calculations

In such cases you would have to repeat the same calculation again and again with a slight change. Variables avoid that: define the basic calculation once and reuse it. Here is a year-over-year example, assuming the model has a Date table marked as the date table:

```DAX
Sales YoY % =
VAR CurrentSales = [Overall Sales]
VAR LastYearSales =
    CALCULATE ( [Overall Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
RETURN
    DIVIDE ( CurrentSales - LastYearSales, LastYearSales )
```

The formula is shorter and easier to read, and each part is calculated only once. You can also use a variable to define a table.


> **Pro tip:** A variable is evaluated once, in the filter context where it is defined, and it keeps that value everywhere you use it inside the same expression. A later `CALCULATE` inside the same formula does not change it. Because it is evaluated only once, a variable can also make a formula faster when the same calculation is used more than once.

## A variable keeps the value from where it was defined

This is the idea that confuses most people at first, so let's see it with an example. Say we have the sub-categories in a table and we want to know how much each one contributes to its category.

```DAX

Share of Category =
VAR CurrentSales = [Overall Sales]
VAR CategorySales =
    CALCULATE ( [Overall Sales], ALLEXCEPT ( SampleSuperstore, SampleSuperstore[Category] ) )
RETURN
    DIVIDE ( CurrentSales, CategorySales )

```

CurrentSales is calculated first, in the filter context of the row, so for the Chairs row it holds the sales of Chairs. Then CategorySales uses CALCULATE to change the filter context and look at the whole category. That change only affects CategorySales. CurrentSales has already been calculated, and it does not change. Without variables you would have to be careful about which part of the formula is inside CALCULATE and which is not.

## Use a variable to debug a measure

When a long measure gives a strange number, you do not have to guess which part is wrong. Change the line after RETURN to one of your variables, like this.

```DAX

Share of Category =
VAR CurrentSales = [Overall Sales]
VAR CategorySales =
    CALCULATE ( [Overall Sales], ALLEXCEPT ( SampleSuperstore, SampleSuperstore[Category] ) )
RETURN
    CategorySales

```

Now the visual shows only CategorySales, and you can check it by itself. Do the same for the other variables, and once every piece looks right, put the final formula back.

## A few rules to remember

- **Order matters:** a variable can only use the variables that are defined above it, never the ones below.
- **No changing later:** you cannot assign a new value to a variable. If you need a different value, create another variable.
- **Only inside the measure:** a variable exists only inside the formula where you created it. To reuse a calculation across measures, create a measure.
- **Clear names:** avoid names that look like a column or a measure, because they make the formula difficult to read.

## Final thoughts

Using `VAR` is usually beneficial because it removes repeated work and makes formulas easier to read, but you have to choose clear names for your variables, since descriptive names are what make a long formula understandable later.

## Related reading

- [Understanding SUMMARIZE in DAX (Power BI Guide)](/posts/understanding-summarize-dax-power-bi/)
- [Highlighting Top N Results Using RANKX and TOPN in Power BI](/posts/highlighting-top-10-rankx-topn-power-bi/)
- [7 Commonly Used DAX Expressions in Power BI](/posts/7-commonly-used-dax-expressions-power-bi/)
