---
title: "Do We Really Need KEEPFILTERS in DAX?"
layout: post.njk
date: 2023-06-23
description: "An explanation of how KEEPFILTERS works in DAX, when it is necessary, and how it affects filter context in Power BI calculations."
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---



Writing a DAX can be tricky at times and making it efficient for the system is always a challenge for a BI Developer. The most prominent example is the use of filters in DAX. There are zillion ways to filter something in DAX and attain the same result but when you look behind the scenes you will get to know what effect it makes on performance.

![Matrix of sales by category and sub-category comparing the basic filter, FILTER with ALL, FILTER with VALUES and KEEPFILTERS measures](/assets/images/do-we-really-need-keepfilters-dax/step-1.png)

Looking at the above image it all looks the same. In this blog, we will cover the most common scenarios to use filters including the use of filter with all, filter with values, and keepfilters. I am using the sample superstore data for demonstration. The idea is to get sales for "Tables". The DAX is as follows.


```DAX

TABLE Sales =
    CALCULATE ( [Total Sales], 'SampleSuperstore'[SubCategory] = "Tables" )

```

## Three ways to write the same measure

The most common and basic approach will be this. Looking at the matrix it gives the sales amount of tables as the total sales for "Furniture". If we use this in a table or matrix results can be perplexing for the user. Considering the total it does make sense. But we want every sub-category to get their respective sales or show blank.

Coming to the second method, the use of `ALL` and `FILTER`. What does `ALL` do here? It removes any filter on the column you pass to it (here the sub-category), so `FILTER` can pick out "Tables" from all sub-categories. Because the existing sub-category filter is gone, we get the Tables sales for the whole category in every row. It is similar to the basic approach.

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

Someone who has a decent experience in writing DAX always recommends the use of filter and values together. What does it actually do? The use of values removes the duplicates and provides distinct values. The DAX will be similar to the filter with all just replace all with values. 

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

As mentioned in DAX we only sales for table values and will only consider the table as the only subcategory and showcase blanks for other subcategories. Many DAX developers prefer either a filter with values or `KEEPFILTERS`, because they respect the filters that are already on the report. 

The use of keepfilters helps to handle multiple filters without losing any external filters applied. Using it with calculating will help to add additional filter context to the existing setup and doesn't overlook the external filters.

```DAX

Sales with Keepfilters =
CALCULATE (
    [Total Sales],
    KEEPFILTERS ( SampleSuperstore[SubCategory] = "Tables" )
)

```

## Comparing performance in DAX Studio

Now we are clear with the DAX let's take a look at the performance of every DAX in DAX Studio. BTS time!! To do so I have connected my Power BI report to DAX Studio and defined the measures there. How to do it? Just right-click on the specific measure and you will get an option to define your measure. We will be publishing a detailed blog on how to use DAX Studio soon.

![DAX Studio query for the Filter with All measure, with its result table of 206,965.53 below](/assets/images/do-we-really-need-keepfilters-dax/step-2.png)

On line 12 I have included an evaluate function to get the same result as in Power BI. Now we will take a glimpse at the server timings.

![DAX Studio server timings for the first measure: two storage engine queries, one scanning 120 rows](/assets/images/do-we-really-need-keepfilters-dax/step-3.png)

The first thing I noticed is using filters generates 2 queries in the background which will affect the load time at the end. Also, the number of rows the DAX scans to give the result. Similarly, I did this exercise with a filter with values and the server timings are as follows.

![DAX Studio server timings for the second measure: two storage engine queries, each returning 6 rows](/assets/images/do-we-really-need-keepfilters-dax/step-4.png)

The number of queries is still the same but the number of rows gets reduced which is a good sign for the performance. Let's see the ultimate result for the keepfilters. 

![DAX Studio server timings for the KEEPFILTERS measure: a single storage engine query returning 6 rows](/assets/images/do-we-really-need-keepfilters-dax/step-5.png)

The number of queries is reduced to 1. When comparing the three, `KEEPFILTERS` turned out to be the most efficient in this test, but this is one model and one measure, so treat the result as an example and not a rule. Always check the performance of your own DAX in DAX Studio. As a BI developer you should be aware of how your DAX performs, and there is no hard rule to use `KEEPFILTERS` every time. It depends on the use case.


