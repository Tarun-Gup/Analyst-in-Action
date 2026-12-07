---
title: "7 Commonly Used DAX Expressions in Power BI"
layout: post.njk
date: 2021-06-02
description: "A practical overview of seven commonly used DAX expressions in Power BI and how they are applied in real-world reporting scenarios."
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---


In today's blog, we will focus on making the Power BI journey more riveting in nature. We will target the Data Analysis Expressions (DAX) in Power BI. Let's get started by getting a gist of it. DAX is a sort of language in Power BI which helps to create measures, calculated columns, and customized tables by using various functions and operators. It makes the Power BI more interactive in nature which can result in better visualization.

## The seven expressions

We will focus on the seven most commonly used DAX expressions in Power BI. These can vary according to your needs but according to my novice experience, these expressions prove out to be very common and nifty in nature. So let's jump to the expressions. We are using sample superstore data for every expression.

- Sum and SumX- As the name suggests sum is responsible to add all the values in the column. But if you spot the difference between the two the latter one is responsible for returning the sum of expressions for each row in the table. For SumX we are calculating cost which is the difference between the sales and profit.

```DAX

Sum of Sales =
SUM ( Orders[Sales] )

```

```DAX

Cost =
SUMX ( Orders, Orders[Sales] - Orders[Profit] )

```


![Power BI table of sales, profit and cost by sub-category, with the SUMX cost measure shown in the formula bar](/assets/images/7-commonly-used-dax-expressions-power-bi/step-1.png)

- Average and AverageX- It is responsible for taking an average to all the values present in a column and AverageX is similar to SumX because it focuses on averaging the expressions for each row in the table. To get a better understanding of AverageX we will calculate avg sales per day.

```DAX

Average of Sales =
AVERAGE ( Orders[Sales] )

```

```DAX

Average of Sales per day =
AVERAGEX ( VALUES ( Orders[Order Date].DATE ), [Sum of Sales] )

```

![Table of average sales by sub-category, with the AVERAGE measure shown in the formula bar](/assets/images/7-commonly-used-dax-expressions-power-bi/step-2.png)

![Table of average sales per day by sub-category, with an AVERAGEX measure over the order date in the formula bar](/assets/images/7-commonly-used-dax-expressions-power-bi/step-3.png)

- Minimum and Maximum- Min function is responsible for returning the minimum value in the column or expression similarly Max function is responsible for returning the maximum value in the column or expression. We are taking the minimum for sales according to the subcategory.

```DAX

Min of Sales =
MIN ( Orders[Sales] )

```

![Table of minimum and maximum sales by sub-category, with the MIN measure in the formula bar](/assets/images/7-commonly-used-dax-expressions-power-bi/step-4.png)

- Calculate and Filter- These are two of the most important DAX functions. `CALCULATE` evaluates an expression after changing the filters that apply to it. `FILTER` returns a table made of the rows that meet a condition, and `CALCULATE` can use that table as a filter. To understand it better, we are calculating the sales of Binders (one of the sub-categories).

```DAX

Binder Sales =
CALCULATE (
    [Sum of Sales],
    FILTER ( Orders, Orders[SubCategory] = "Binders" )
)

```

- Switch- This is one of my favorites functions as it will help you to get rid of nested ifs statements which can sometimes become baffling. It gives results based on several logical conditions. We are assigning different colors for different delivery modes or ship modes.

```DAX

Ship Mode Color =
SWITCH (
    SELECTEDVALUE ( Orders[ShipMode] ),
    "First Class", "Green",
    "Same Day", "Red",
    "Second Class", "Tan",
    "Standard Class", "Yellow",
    "White"
)

```

![Ship Mode Color measure written with SWITCH, beside a list of ship modes filled green, red, tan and yellow](/assets/images/7-commonly-used-dax-expressions-power-bi/step-5.png)

## Using SWITCH for conditional colours

If you only apply the ship mode color measure then you won't get different colors for different ship modes. To get that you need to do conditional formatting based on the field value which is ship mode color. There can be more DAX expressions that can be used often but all the above-mentioned DAX is heavily used by me. 

## Why do the X functions exist?

SUM works on one column. It adds up everything in that column, and that is all it can do. If you need to calculate something for every row first, and then add the results, you need SUMX. It goes through the table one row at a time, calculates the expression for each row, and then adds all the answers. Our cost measure does exactly that, for every row it takes the sales and subtracts the profit.

The same idea applies to the other X functions. AVERAGEX calculates for each row (or each value in a list) and then takes the average of the answers. Here is a case where plain SUM would not work. If a table had a Quantity column and a Unit Price column, the revenue is not the sum of one column times the sum of the other, it is the quantity times the price of each row, added up.

```DAX

Revenue =
SUMX ( Orders, Orders[Quantity] * Orders[Unit Price] )

```

The Superstore data does not have these two columns, so this is only to show the idea. The rule to remember is that if the calculation needs to happen row by row, use the X version.

## A shorter way to write Binder Sales

We wrote Binder Sales with FILTER on the whole table, and that works. When the condition is simple, you can also put it directly inside CALCULATE.

```DAX

Binder Sales =
CALCULATE ( [Sum of Sales], Orders[SubCategory] = "Binders" )

```

Both give the same result here. The second one is shorter, and it filters only the sub-category column and not the full table, so it is also easier for Power BI to calculate. Use FILTER when your condition needs more than one column or a measure.

## Where to go next

Once these seven feel comfortable, the next things worth learning are how filters change inside CALCULATE and how variables keep your formulas clean. These posts cover that:

- [FILTER vs KEEPFILTERS in DAX](/posts/filter-vs-keepfilters-dax-power-bi/)
- [ALL vs ALLSELECTED vs ALLEXCEPT](/posts/all-vs-allselected-vs-allexcept-dax-power-bi/)
- [Using variables in DAX](/posts/using-variables-dax-power-bi/)
