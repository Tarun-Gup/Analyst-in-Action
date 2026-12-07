---
title: "Append vs Merge in Power BI: What’s the Difference?"
layout: post.njk
date: 2022-02-13
description: "A clear explanation of the difference between Append and Merge in Power BI, including when to use each in Power Query transformations."
tags:
  - posts
  - powerbi
  - data-modeling
  - best-practices
---



Let's discuss another problem of the week. As a Power BI user, there are times when you want to combine queries. What are the ways to do so? In most cases, you can attain it by using either append or merge and both serve different purposes. Let's understand what do these terms mean in Power BI and how they are functionally different from each other. 

## A simple way to remember the difference

Think of two tables lying on your desk. Merge puts them side by side and adds columns, so you need something that links the rows, like an Order ID. Append puts one under the other and adds rows, so you need the columns to be the same. If you have used Excel or SQL, merge is close to a VLOOKUP or a join, and append is close to a UNION.

## Merge queries: add columns

It is quite common to get data from various sources and you need to combine those data depending on a particular column which is common in both tables so that you can add extra information or column to your big table. In such cases, we use merge queries. How to perform merge queries? For instance, I am considering Sample Superstore data and we will merge the returns table to the order table. You will find both merge and append in the home tab in extreme right in the power query editor.

![Power Query Editor with the Orders and Returns queries selected and the Merge Queries button highlighted on the ribbon](/assets/images/append-vs-merge-power-bi/step-1.png)

> **Pro tip:**  You will find two options when you click on the drop-down in merge which are merge queries and merge queries as new. When you use merge queries as new you will make the query dependencies more complex. It's much better to use merge queries.

![Merge Queries drop-down on the Power Query ribbon, offering Merge Queries and Merge Queries as New](/assets/images/append-vs-merge-power-bi/step-2.png)

So, when you select the merge queries option there will be a pop-up box that will open, and there you can select the common columns in both queries and you can also select the type of join you need as you can see in the below picture Power BI offers a lot of options on the type of joins so choose your join wisely.

![Merge dialog showing the Orders and Returns tables and the Join Kind list with Left Outer, Right Outer and Full Outer](/assets/images/append-vs-merge-power-bi/step-3.png)

I am selecting the left outer join for this merge and once you select the ok at the bottom of this pop-up box you will get a column added to the main query which is orders in our case. But you can't see any data in it why this is so? This is mainly because the return query contains two columns and you didn't specify which data needs to be showcased in the orders table. You can do it by clicking on the button which is available at the right in the new column and there you can unselect the order id and you will see only the return status data.


![Expand panel for the Returns column with only the Returned column ticked](/assets/images/append-vs-merge-power-bi/step-4.png)

Isn't it easy? Just a matter of a few clicks and you will see the results. Let's do the same for append too. But before that, I created a sample data where one table consist of Customer Name for 2017 and the other table consists of Customer Names for 2018. We will use append in case to combine rows from different tables. Append matches columns by name, so the same columns in the two tables line up even if they are in a different order. A column that exists in only one table is filled with null in the rows that come from the other table. We will append queries and it will lead to a pop-up box where you need to select both the tables.

![Append dialog with Append 1 as the primary table and Sheet1 as the table to append](/assets/images/append-vs-merge-power-bi/step-5.png)

![Append Queries drop-down on the Power Query ribbon, offering Append Queries and Append Queries as New](/assets/images/append-vs-merge-power-bi/step-6.png)

## Append queries: add rows

Append 1 is the primary table which contains customer information from 2017 and sheet 1 contains the same information from 2018. You can change the primary table according to your needs. You can see the result in the below picture.

![Appended table of customers A to F with order years 2017 and 2018, produced by Table.Combine](/assets/images/append-vs-merge-power-bi/step-7.png)

## Join kinds in simple words

The join kind in the merge pop-up decides which rows survive. These are the ones you will use most.

- **Left outer:** keep every row from the first table and bring matching data from the second. Rows without a match get null. This is what we used for Orders and Returns.
- **Inner:** keep only the rows that have a match in both tables.
- **Full outer:** keep everything from both tables.
- **Left anti:** keep only the rows of the first table that have no match in the second. It is useful when you want to find what is missing, for example orders without any customer record.

## Check these after merging or appending

- **Row count:** after a left outer merge your table should have the same number of rows as before. If it grew, the second table has duplicate keys, and each duplicate creates one more row.
- **Matching values:** a merge matches exactly, so a trailing space or a different letter case can break the match, and the data types of both columns need to be the same. If you see nulls where you expect data, check this first.
- **Column names in append:** append matches columns by name, so Sales and sales are not the same column. You will end up with two columns and plenty of nulls.

## Do you even need to merge?

Merge is not always the right tool. If you only want to filter or group the orders by something in the returns table, you can keep the two tables separate and connect them with a relationship in the model. That keeps your tables smaller and usually performs better than one big flat table. Merge when you really need the extra columns in the same table.
