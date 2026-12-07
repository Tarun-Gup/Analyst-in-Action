---
title: "Reference vs Duplicate in Power BI: What’s the Difference?"
layout: post.njk
date: 2022-02-06
description: "A practical explanation of the difference between Reference and Duplicate in Power BI Power Query, including when to use each approach."
tags:
  - posts
  - powerbi
  - data-modeling
  - best-practices
---



Finally, we are back with new blogs. The idea of all the blogs is to share the problem of the week which I faced and provide a solution to it. So, as Business Intelligence Analyst one of my major responsibilities is to design an optimized data model and avoid many to many relationships. The primitive approach to such a problem is to create bridge tables out of a big flat table and create one to many relationships in that process.

Creating bridge tables can be achieved in the Power Query Editor. There are mainly two ways to do it: create a reference to the big flat table, or create a duplicate of it. So what is the difference? A duplicate copies all the steps applied to the main query at that moment, and from then on it lives on its own, so later changes to the main query do not reach it. A reference starts from the output of the main query and always follows it, so any change you make to the main query flows through to the reference. Let's dig deeper.

## Reference

The reference query always points to the main query and does not copy its applied steps. It simply starts from the result of the main query. Let's see how it works in Power BI. I am using the Sample Superstore data. You just need to right-click the main table and you will see both Duplicate and Reference.

![Power Query right-click menu on the Orders query with the Duplicate and Reference options highlighted](/assets/images/reference-vs-duplicate-power-bi/step-1.png)

At first, we are creating a reference table out of the orders table and to avoid many to many relationships we will remove duplicates from the segment column. I have removed all other columns because I will set up a segment table and create relationships with other tables.

![Orders reference query with the Segment column's right-click menu and Remove Duplicates highlighted](/assets/images/reference-vs-duplicate-power-bi/step-2.png)

If you do that you will get a column with only three rows. Now let's see the m-script and query dependencies behind this reference. To see that you need to go to the view tab and there you can find both the options.

![Query Dependencies diagram showing the data source feeding Orders, which feeds Ref segment](/assets/images/reference-vs-duplicate-power-bi/step-3.png)

![Advanced Editor for the Ref segment query, which starts from Orders and removes other columns and duplicates](/assets/images/reference-vs-duplicate-power-bi/step-4.png)

## Duplicate

You can see the process and steps working in the background and it is evident that the reference tables always point to the main table. Now let's do the same thing with duplicates. You will get the duplicate table just following the same steps you just need to select the duplicate instead of reference. Let's see the query dependencies and the m-script for it.

![Query Dependencies diagram where both Orders and Duplicate segment come directly from the data source, and Ref segment comes from Orders](/assets/images/reference-vs-duplicate-power-bi/step-5.png)

![Advanced Editor for the Duplicate segment query, repeating the source and navigation steps before removing duplicates](/assets/images/reference-vs-duplicate-power-bi/step-6.png)

As you can see from the query dependencies when you create a duplicate table it doesn't point out to the main table but if you check the applied steps in duplicate you can see every step that has been applied to the main table is visible over there.

![Applied steps of Ref segment: Source, Removed Other Columns and Removed Duplicates](/assets/images/reference-vs-duplicate-power-bi/step-7.png)

![Applied steps of Duplicate segment: Source, Navigation, Promoted Headers, Changed Type, Removed Other Columns and Removed Duplicates](/assets/images/reference-vs-duplicate-power-bi/step-8.png)

A duplicate repeats every step of the main query and is independent of it. A reference builds on the main query. The effect on refresh time depends on your data source and on whether the main query is loaded, so if you work with a large source, compare both options with Query Diagnostics instead of assuming one is faster. Use a **duplicate** when you want an independent copy that will not change if you later edit the main query. Use a **reference** when the new table should always stay in sync with the main table's transformations, as with the segment bridge table in this example. The purpose of each is different, so choose based on what you want to achieve.

## What a reference does not do

It is easy to think that a reference reads the data once and then shares it, so everything after it is free. That is not how Power Query works. Each query that is loaded into the model is evaluated on its own during a refresh, and a reference query still has to run the steps of the main query behind it. Depending on the source and on the caching that happens in the background, the source can be hit more than once. So a reference is not a shortcut for speed. Its real value is that you keep one place where the shared steps live.

## Should the main query be loaded?

In this example the orders table is loaded into the model, and the segment table comes from it. Sometimes the main query is only there as a starting point, for example a big flat file that you split into several smaller tables. In that case you can right-click it and turn off Enable load, so that it does not sit in the model as an extra table. The references still work, because they read from the query, not from the loaded table. This keeps the model clean and the file smaller.

## A quick way to decide

Ask yourself one question: if I change a step in the main query next month, do I want this table to change too? If yes, use a reference. If no, because this table has to stay exactly as it is, use a duplicate. A good habit is to look at the query dependencies view after you create the table, so you can confirm that the connection is the one you meant.

One thing to watch with references is that someone may edit the main query later and not realise that other tables depend on it. If you remove a column that the segment table needs, the refresh will fail. The dependencies view helps here as well.
