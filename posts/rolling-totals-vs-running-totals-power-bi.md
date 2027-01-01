---
title: "Rolling Totals vs Running Totals in Power BI: What’s the Difference?"
layout: post.njk
date: 2023-04-28
description: "A clear explanation of the difference between rolling totals and running totals in Power BI, including practical examples and common use cases."
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---



When working with totals in Power BI running totals and rolling totals are the most common ones used to see trends. It can be confusing at times. This article will cover the purpose of both the totals and how you can create DAX for them?

## The question each one answers

The two names sound alike, but they answer different questions. A running total asks how much we have sold from the start until this point, so it keeps growing. A rolling total asks how much we sold in the last few months, so the window moves forward and the old months drop out. The first one is about the whole story and the second one is about the recent trend.

## Running totals

Let's start with the running totals. It is quite similar to Year to Date(YTD). What is YTD? YTD covers all the data points from 1st Jan of the respective year till the recent date. We have a separate DAX that is DatesYTD. But what if you want to do the same but from a year in the past. 

```DAX

Sales Running Total =
VAR MaxDate =
    MAX ( 'Date Table'[Date] )
RETURN
    CALCULATE ( [Total Sales], 'Date Table'[Date] <= MaxDate, ALL ( 'Date Table' ) )

```
We want the total sales where the current date is less than or equal to the maximum date. It will cover all data points in the past. In the below-mentioned image you can see values in the last column for 2012 is actually the sum of sales in 2011 and 2012.

![Table of total sales and sales run total by year, reaching 2,297,200.86 in 2014](/assets/images/rolling-totals-vs-running-totals-power-bi/step-1.png)

### How the running total works

The measure has two steps. First, MaxDate finds the last date in the current row of the visual. For the 2012 row that is 31 December 2012. Second, CALCULATE asks for all the sales where the date is less than or equal to that date. The reason we need ALL on the date table is that, without it, the row for 2012 would still only see the dates of 2012 because of the filter that comes from the visual. ALL removes that filter, so the measure can look back to the beginning of the data.

Isn't it amazing!! Running totals can help you analyze the trends over a long period of time. In the example, we saw the trend from 2011 to 2014. Let's take a deep dive and analyze the trends for the last 3 months.

## Rolling totals

Rolling total can help to achieve this. It can go back for 3 months in this case and calculate the total. If you are in April and you need the sum of sales for the last 3 months (Jan, Feb, and March) you can achieve it using the below-mentioned DAX.


```DAX

Rolling Sales 3 months =
CALCULATE (
    [Total Sales],
    DATESINPERIOD ( 'Date Table'[Date], MAX ( 'Date Table'[Date] ), -3, MONTH )
)

```

I am using DATESINPERIOD and taking the current date to 3 months back. There are different ways by which you can achieve the same for eg you can also use DATESBETWEEN instead of DATESINPERIOD. 

![Table of 2014 monthly total sales and three-month rolling sales, with the October to December values highlighted](/assets/images/rolling-totals-vs-running-totals-power-bi/step-2.png)

With the DAX we are getting the results that include the current month as well. So, the sum at last is actually the sum of months 10,11, and 12. But we need to exclude the current month.


```DAX

Rolling Sales 3M excluding current month =
CALCULATE (
    [Total Sales],
    DATESINPERIOD (
        'Date Table'[Date],
        EOMONTH ( MAX ( 'Date Table'[Date] ), -1 ),
        -3,
        MONTH
    )
)

```

You need to exclude the current month using EOMONTH. Rest DAX remains the same.

![Table adding a rolling sales column that excludes the current month, next to the three-month rolling sales](/assets/images/rolling-totals-vs-running-totals-power-bi/step-3.png)

## Visualise the result

Next and the most crucial aspect is to visualize the rolling total. It is actually the trend over a certain period so the user wants to see this along with the total sales. You can use Line and stack column charts. You can also do the same for 12 months.

![Column chart of monthly total sales with lines for three-month rolling sales and rolling sales excluding the current month](/assets/images/rolling-totals-vs-running-totals-power-bi/step-4.png)

> **Pro tip:**  You can also use quick measures to get the running total

## Things to watch out for

- **Use a proper date table:** these formulas move through dates, so the date table should be continuous, with no missing days, and marked as a date table. Otherwise the window can skip or miss periods.
- **The first months look smaller:** a 3 month rolling total for January only has one month of data behind it, so it will look low. This is not an error, the window is simply not full yet.
- **Running totals and slicers:** because ALL removes every filter on the date table, a year slicer will not change the running total. If you want the total to start from the first date the user selected, use ALLSELECTED instead of ALL.
- **YTD is not the same:** a year to date total starts again every January, while the running total keeps adding up over the years. Pick the one that matches the question the report needs to answer.

## Related reading

- [Highlighting Top N Results Using RANKX and TOPN in Power BI](/posts/highlighting-top-10-rankx-topn-power-bi/)
- [Dynamic Titles in Power BI](/posts/dynamic-titles-power-bi/)
