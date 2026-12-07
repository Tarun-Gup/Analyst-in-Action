---
title: "How to Handle Blanks Effectively in Power BI"
layout: post.njk
date: 2024-05-17
description: "A practical guide to understanding and handling blank values in Power BI, including common pitfalls and techniques to avoid incorrect calculations."
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---



Blanks in the dashboards is one of the pain and impacts the user experience. It can occur due to multiple reasons - due to data unavailability which is something is out of control of Power BI developer. One of the best practices suggest to avoid blanks with different approaches in Power BI. In this blog, we will showcase the most common approaches to tackle the blanks.

This blog is mainly divided in two parts - dealing with blanks in the KPI cards and dealing with blanks in table or matrix. 

## What is a blank?

Before we try to remove blanks, it is important to know what they are. In DAX a blank is not the same as zero, and it is not the same as an empty text. A blank means "there is no value here". Zero means "we looked and the value is zero". These are two different statements, and the report can say the wrong thing if we mix them.

A blank also has a special behavior in visuals. When a measure returns blank for a row in a table or a matrix, Power BI usually leaves that row out. This is helpful, because you do not see a long list of empty rows. It is also the reason why categories seem to disappear, as we see in the matrix below, and why replacing blanks with 0 can bring all of them back.

## Blanks in KPI cards

Let's start from the KPI cards with the updates dealing with blanks in the cards became very easy. In the new cards it is now possible to provide a separate value when a blank appears in the card. This feature is available under the formatting option of new KPI cards. Do keep in mind this feature is currently available for the new cards.

![New card visual showing Total Sales 2.30M with the Show blank as setting in the format pane](/assets/images/handle-blanks-effectively-power-bi/step-1.png)

In the above example we are showcasing the total sales and total sales last year in the reference. Under the highlighted section we can provide the value that will be shown if the blank appears on the card. By default it is always -- that can be changed.

If you are not familiar with the new KPI cards yet do check one of the most viewed [article](/posts/new-kpi-card-visual-power-bi/) on it. We have covered all the basic functionalities that the new KPI cards come up with.

What if I am using the old KPI cards? How to deal with blanks in such scenarios? It can be done in the DAX itself by providing IF(ISBLANK(Measure),0, Measure).

## Blanks in tables and matrices

Tackling with blanks in the tables or matrix. There are two ways to do it. To understand in a better way we have created a matrix containing Categories, subcategories and showcasing the furniture sales.  If we drag these 3 in a matrix then the other categories won't appear. We avoid the blanks by doing it.

![Matrix of furniture sales with Show items with no data disabled, so only the Furniture categories appear](/assets/images/handle-blanks-effectively-power-bi/step-2.png)

But what if the user asked to include other categories as well in the matrix. This can be done by enabling the show item with no data. To enable it go to categories and right click you will see option of show item with no data. Once you enable it other categories will appear.

![Matrix with Show items with no data enabled, now listing Office Supplies and Technology categories with blank values](/assets/images/handle-blanks-effectively-power-bi/step-3.png)

> **Pro tip:**  Show item with no data has its own limitations. One of the most common limitation is if the categories and sub categories are coming from 2 separate tables that aren' related then it will lead to an error. To know more about it do visit this [article](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-show-items-no-data).

The user of the dashboard requested to show 0s instead of blanks for other categories. To do so we can use function called COALESCE. It will return the first non blank argument. 

![Furniture Sales Coalesce measure using COALESCE to return 0, with the extra categories showing 0.00 in the matrix](/assets/images/handle-blanks-effectively-power-bi/step-4.png)

First argument is the furniture sales measure and second argument is 0. You can also provide another measure as second argument. If you do it make sure out of the 2 measures one of them shows some value otherwise the end result will be blank. 

> **Pro tip:**  Why blank with COALESCE? Basic purpose of this function is to provide the first non blank argument but if all arguments are blank then the end result will be blank. In such cases, it is advised to provide a value such as 0.

## COALESCE and ISBLANK

The COALESCE and ISBLANK serves a common purpose. Let's see how ISBLANK works. I have created a matrix with total sales, total sales last year and YoY%. Since we do not have historical data before 2012 the total sales last year shows blank.

![YoY% measure using IF and ISBLANK, and a matrix filtered to 2012 where the last year and YoY% columns show 0.00%](/assets/images/handle-blanks-effectively-power-bi/step-5.png)

The YoY% will return blank as there is no historical data before 2012. To tackle such scenarios it is always advised to use ISBLANK with a simple IF condition. In the DAX, we have stated IF the total sales last year is blank that show 0 otherwise YoY%.

## Should you replace every blank?

Not always. Replacing a blank with 0 makes the visual look complete, but it can also hide the fact that there is no data. If a store has no sales in a month because it was closed, then 0 may be right. If there is no sales number because the data did not load, then 0 says something that is not true. Think about what the reader will understand when they see the number.

There are also two practical points to keep in mind:

- A measure that returns 0 instead of blank makes every row show up in a table or matrix, even for combinations that never existed. With a big model this can create a long list of rows and make the visual slower.
- In a calculation, blank is treated like 0 in addition and subtraction, but a division by blank or by zero is a different case. That is why we used ISBLANK for the YoY% example above, and why `DIVIDE` is a safe choice for ratios.

A good rule is to keep the blank when it means "no data", and show a value only when it helps the reader to understand the report. If you need a clear message, the blank option in the new card or a dash in the visual is often better than a fake zero.

## Other useful functions

There are other functions that help deal with blanks too, such as `ISEMPTY`, which checks whether a table has no rows. To learn more about the DAX functions, see the Microsoft documentation for [ISBLANK](https://learn.microsoft.com/en-us/dax/isblank-function-dax) and [COALESCE](https://learn.microsoft.com/en-us/dax/coalesce-function-dax).


