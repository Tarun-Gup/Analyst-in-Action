---
title: "Why Totals Look Wrong in Power BI (And How to Fix Them)"
layout: post.njk
date: 2023-03-24
description: "An explanation of why totals sometimes appear incorrect in Power BI and practical techniques to fix common DAX and context-related issues."
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---



Have you ever seen a matrix where the numbers in a column do not add up to the total at the bottom? It is one of the most common questions in the Power BI community. Power BI is not making a mistake: a total is calculated by the same measure over a bigger filter context, not by adding up the rows above it. So let's figure out what happens and how to correct your totals.

I am using Sample Superstore data to start getting rid of the implicit measures that have already been created. I am creating a matrix with categories and sub-categories. Let's include the total sales, total profit, and the total number of orders received (if you are wondering how these measures are created then it's just the sum of sales, profit, and distinct count of order ID respectively).

> **Pro tip:**  One of the best practices involves creating a separate table for measures (stand-alone table). In this case, we only have 5 measures but what if you have 70-80 measures all in the fact table.

![Matrix of total sales, quantity sold and total number of orders by category, with the order counts highlighted and a total of 5,009](/assets/images/why-totals-look-wrong-power-bi/step-1.png)

If you critically note the total for sales and quantity sold shows the correct total but if you sum up the total number of orders for furniture it doesn't sum up to 1764. Also, if we look at the total at the end for several orders it is 5009 which exactly matches the distinct count of the order ID.

![SampleSuperstore data table with the Order ID column selected, showing 9,994 rows and 5,009 distinct values in the status bar](/assets/images/why-totals-look-wrong-power-bi/step-2.png)

## Why the total looks wrong

What's actually going on?? Let's debug this so the total on the matrix is the total where we haven't defined the level on which the calculation needs to be done so by default it shows me the distinct count of order id. There are multiple ways to correct this the most common approach will be using SUMX and values.

## Fix it with SUMX

Let's see how it works. I am creating another measure using SUMX and Values. We will define the level as a sub-category and the measure will look something like this.

```DAX

Total Nr of Orders SUMX =
SUMX ( VALUES ( SampleSuperstore[SubCategory] ), [Total Nr of Orders] )

```

Now let's get back to our matrix. You can see now the total is corrected. But is it the correct number?

![Matrix adding a Total Nr Orders SUMX column, whose total of 9,159 equals the sum of the rows](/assets/images/why-totals-look-wrong-power-bi/step-3.png)

With the new measure, you are creating an iterated sum at the sub-category level. The two totals answer different questions. The distinct count at the category level (1764 for Furniture) counts every order once, even if it contains products from several sub-categories. The iterated total (1984) counts an order once for each sub-category it appears in, so an order with products in two sub-categories is counted twice. Neither number is wrong, but you should pick the one that matches the question the report is meant to answer, and label it clearly.

## Be careful about the level

If you are using the above method, be cautious about the level you want to sum, because the result changes with the level you iterate over. Another method, not so common, is to create calculated columns (see [Calculated Columns vs Measures in Power BI](/posts/calculated-columns-vs-measures-power-bi/) to learn more about them). This is something a BI developer generally does not prefer, because calculated columns come with their own disadvantages, such as a larger model.


