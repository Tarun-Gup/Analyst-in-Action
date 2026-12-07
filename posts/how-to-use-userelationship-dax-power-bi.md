---
title: "How to Use USERELATIONSHIP in DAX (Power BI Guide)"
layout: post.njk
date: 2023-07-07
description: "A practical explanation of how USERELATIONSHIP works in DAX, when to use it, and how to handle multiple relationships in Power BI."
tags:
  - posts
  - dax
  - powerbi
  - data-modeling
  - best-practices
---



Data modeling is an essential part of creating perfect visuals. While creating complex data models there can be a case where you can find an inactive relationship represented by dotted lines and it occurs because you already have an active relationship between the two tables. But as a developer, you need to use both the relationship. How can it be done? You can use "Use Relationship" in such cases.

Use relationship can be added to your DAX and act as a modifier or enhancer for calculation. It activates the inactive relation for the duration of that calculation only. But make sure you have an inactive relationship in place before using the use relationship function. Let's see how it works on Sample Superstore data. In my fact table I have two dates- Order date and Ship date. I am making the two relations between my date table and fact table.

![Manage relationships dialog listing an inactive Calendar (Date) to Ship Date relationship and an active Date relationship](/assets/images/how-to-use-userelationship-dax-power-bi/step-1.png)

The relation between the sample superstore (date) to date table (date) is active while the relation between the sample superstore (ship date) to date table (date) is inactive which is quite predictable behavior. The latter is represented by dotted lines.

![Model view with the Calendar table linked to SampleSuperstore by one active and one inactive relationship](/assets/images/how-to-use-userelationship-dax-power-bi/step-2.png)

## Calculate sales by shipping date

I am looking to calculate the sales amount based on the shipping date. Is it possible with inactive relationships? Yes, we will make use of the relation along with the calculation. Our DAX will look like this.

![Total Shipping Sales measure using CALCULATE with USERELATIONSHIP on Calendar Date and Ship Date](/assets/images/how-to-use-userelationship-dax-power-bi/step-3.png)

```DAX

Total Shipping Sales =
CALCULATE (
    [Total Sales],
    USERELATIONSHIP ( 'Calendar'[Date], SampleSuperstore[Ship Date] )
)

```

Total sales is an explicit measure that calculates the sum of sales amount. To get a better understanding of implicit and explicit measures we recommend reading this [article](/posts/implicit-vs-explicit-measures-power-bi/). Using relationship is helping to activate the inactive relation we created between the sample superstore and the date table based on the shipping date. Let's see how it looks when compared with total sales.

![Table by year and month comparing Total Sales with Total Shipping Sales](/assets/images/how-to-use-userelationship-dax-power-bi/step-4.png)

The difference between Total Sales and Total Shipping Sales is evident because of the different relationships being used while calculating total shipping sales. This is the power of use relationship and is heavily used when you have lots of inactive relationships.

## USERELATIONSHIP in a calculated column?

The next question that comes to mind is can I use this function in a calculated column? The perfect use case is to get a particular column from a different table into your fact with the help of related. Related function only works when you have an active relationship between the tables. The inactive relationship doesn't work with this function. It's better to achieve this with a lookup value.

With lookup value, you do not need to create the relationship between two tables. To know more about how related and lookupvalue works do visit this [article](/posts/related-vs-lookupvalue-power-bi/).

## Why is there an inactive relationship in the first place?

Power BI allows only one active relationship between two tables. If both Order Date and Ship Date were active between the Calendar table and the fact table, a date slicer would not know which date to filter, so Power BI keeps one active and shows the other as a dotted line. The model decides the default, and USERELATIONSHIP lets us change that choice for one calculation only.

## What USERELATIONSHIP does and what it does not do

It does not create a relationship. The relationship must already exist in the model, active or inactive, otherwise you get an error. It also does not change the model. Inside CALCULATE, Power BI uses the relationship you named for that measure and ignores the active one between the same two tables. Every other measure keeps using the active relationship.

That is why Total Sales and Total Shipping Sales can sit side by side in the same table and still give different numbers. They are both reading the same fact table, only through a different date.

## Should I use a second date table instead?

There is another way to handle two dates. You can create a second date table, like Ship Calendar, and relate it to Ship Date. Both are valid, but they suit different cases.

- **USERELATIONSHIP:** one date table, one slicer, and you write a separate measure for each calculation you want by ship date. It works well when only a few measures need it.
- **Second date table:** you can put Order Date and Ship Date in different slicers at the same time, and you do not need extra measures. The cost is one more table in the model.

## Things to watch out for

- **Months on the axis:** if the visual uses Calendar Month and the measure uses USERELATIONSHIP, the month shows when the order was shipped, not ordered. Name the measure clearly, like Total Shipping Sales, so nobody reads it as order month.
- **Row-level security:** if you use row-level security, test the measure with your roles. USERELATIONSHIP can return an error when security is defined on the tables involved.
- **Typos in column names:** the two columns must match the relationship exactly. A wrong column gives you an error and not a blank, which is a good thing because you notice it.

## In short

- Only one relationship can be active between two tables.
- USERELATIONSHIP switches to another existing relationship inside one calculation.
- Use it with CALCULATE.
- If you need both dates in slicers at the same time, a second date table is usually easier.

If you want to go deeper, I would highly recommend the article from [SQL BI on this topic](https://www.sqlbi.com/articles/using-userelationship-in-dax/).
