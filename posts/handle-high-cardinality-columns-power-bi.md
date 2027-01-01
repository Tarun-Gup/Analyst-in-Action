---
title: "How to Handle High Cardinality Columns in Power BI"
layout: post.njk
date: 2024-04-12
description: "A practical explanation of high cardinality columns in Power BI, why they affect performance, and strategies to optimize your data model."
tags:
  - posts
  - powerbi
  - data-modeling
  - performance
  - best-practices
---


Are you still struggling with slow reports and a complex data model, even though you have tried many approaches to optimise it? One of the major reasons behind slow reports is high cardinality columns. What is cardinality? The simplest definition is the number of distinct values in a particular column.

Do note that this is different from the number of rows. A column with a million rows can have only 12 distinct values (such as months), which is low cardinality. A column with a different value in every row (such as a transaction ID) has high cardinality.

Want to learn more about cardinality here is a [great article from Arno](https://www.linkedin.com/pulse/learning-power-bi-identify-cardinality-levels-columns-arno-wakfer-/). If you have a background in data analysis then the term cardinality may not be alien for you. When we talk about optimising the data model then it is always advised to reduce the cardinality as more the unique values available in a particular column  more it will take the memory and impacts the performance.

## Why does cardinality cost memory?

Power BI stores your data in a column-based engine called VertiPaq. Instead of storing every value as it is, it builds a dictionary of the distinct values in a column and then stores a small reference to that dictionary for each row. When a column has few distinct values, the dictionary is tiny and the references compress very well. When a column has many distinct values, the dictionary becomes large, and the compression is much weaker. That is why two columns with the same number of rows can have very different sizes.

This is also why the number of rows is not the main problem. A table with many rows and low cardinality columns can be small, while a table with fewer rows and a few very unique columns can be heavy.

## Step 1: remove unused columns

In this article, we will focus on a few easy steps to reduce the cardinality of the data model. The very fundamental and the simplest step will be to only include the fields that are necessary and identify the ones which are not used at all in the report. Discard them it will give your report a slight boost.

How to identify unused column? You can do it via the help of external tools such as DAX Studio. If you are beginner to DAX Studio then do visit our most visited [article](/posts/ultimate-beginners-guide-dax-studio/) on it. You can connect to DAX Studio and view the metrics that will give you this information.  

![VertiPaq Analyzer table in DAX Studio with the Product Code and ProductKey columns highlighted, each with 2,517 distinct values](/assets/images/handle-high-cardinality-columns-power-bi/step-1.png)

In this case, we have identified we are not using Product Key. When we get rid off the Product Key the size of your report reduced to half from 12mb to 5mb.

![VertiPaq Analyzer summary for Contoso.pbix showing total size in memory of 4.99 MB, 5 tables and 43 columns](/assets/images/handle-high-cardinality-columns-power-bi/step-2.png)

## Step 2: split columns such as Date/Time

Second, try to reap the benefits of splitting columns such Date/Time. Fundamental step will be to check do you need the time at all? In most cases you do not need it and you can change the data type to only date but if you need it then make sure date and time are split in 2 columns. 

Isn't this easy? This article mainly details with the fundamentals to optimize your reports. Another fundamental step is to check if you are dealing with the correct data type or not. How to check this? Longer route will be to go over each and every field and see the data type but as a reader of analyst in action you are PRO. 

How PROs do it? Once you are connected to DAX Studio you can view at a glance in view metrics. In the contoso dataset we have changed the data type for Quantity to decimal number. Let's see how the metrics look with the decimal number data type.

![VertiPaq Analyzer columns list sorted by size, with the Quantity column highlighted](/assets/images/handle-high-cardinality-columns-power-bi/step-3.png)

Do notice the total size column for Quantity. Now, we are reverting back to whole number and you can see the drop in the total size.

![VertiPaq Analyzer after changing Quantity to a whole number, with its size reduced to 6,640 bytes](/assets/images/handle-high-cardinality-columns-power-bi/step-4.png)

## Step 3: limit calculated columns

Lastly, try to limit the use of calculated columns in your reports. Let's take an example from the Contoso data: I created a calculated column to get the cost. Now let's take a look at what is happening behind the scenes.

![DAX Studio VertiPaq Analyzer showing the Cost calculated column near the top of the size list](/assets/images/handle-high-cardinality-columns-power-bi/step-5.png)

Whhaattt!! Suddenly you can see Cost on top of the metrics, which is not good for your data model. If you take a close look at the cardinality column for Cost, it is the highest, and a column like that takes more memory and can slow down the model. Now imagine if you have 10-20 of those calculated columns. Where possible, calculate such values upstream (in the source or in Power Query) or use a measure instead, and keep calculated columns for cases where you really need a stored column.

## Not every column can be removed

Some high cardinality columns are there for a reason. A key that you use in a relationship has to stay, even if it has a lot of distinct values. The question to ask is whether the column is needed in the model, and not whether it is unique. An ID that is only used to join two tables in Power Query can be removed before loading. An ID that you show in a table visual so that people can look up an order may need to stay.

## More ways to reduce cardinality

If a column has to stay, there are still a few things you can try:

- Reduce the precision. If a decimal column has many digits after the point but your report only shows two, rounding it in Power Query gives the column far fewer distinct values.
- Split long text. If a column holds a combined value, like a code with several parts, splitting it into separate columns can make each part more repetitive and compress better.
- Move columns to the right table. A description that repeats for every row in a fact table belongs in a dimension, where it is stored once per item.

After each change, go back to DAX Studio and look at the metrics again. This is how you confirm that the change helped, instead of guessing.

## Related reading

- [Append vs Merge in Power BI: What’s the Difference?](/posts/append-vs-merge-power-bi/)
- [How to Identify and Delete Unused Columns and Measures in Power BI](/posts/identify-delete-unused-columns-measures-power-bi/)
