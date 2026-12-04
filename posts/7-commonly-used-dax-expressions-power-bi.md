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
