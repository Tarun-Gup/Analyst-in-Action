---
title: "Introduction to Calculation Groups in Power BI"
layout: post.njk
date: 2023-03-10
description: "An introduction to calculation groups in Power BI, how they work, and how they simplify time intelligence and reusable DAX logic."
tags:
  - posts
  - dax
  - powerbi
  - data-modeling
  - architecture
  - best-practices
---



Let's consider a scenario where you have 10 fields and the request is to create all-the-time intelligence measures such as MTD, 3M, QTD, and YTD. So as a BI developer in total, you need 40 measures. What??? A long list of measures doesn't look good to me. So can we avoid it? Absolutely yes we can avoid it using calculation groups.

## What is a calculation group?

A calculation group is a table in your model that holds a list of calculation items. Each item is not a number, it is a piece of DAX logic that changes how a measure is calculated. When a user selects an item, for example from a slicer, the logic is applied to whatever measure is in the visual.

The key to understand this is the function SELECTEDMEASURE(). It is a placeholder that means "the measure that is being calculated right now". So the item itself does not need to know whether it is working with sales, profit or quantity. It just wraps that measure in a time intelligence function, and the result changes depending on the measure in the visual.

## Create a calculation group

How does calculation group? It is actually available in an external tool called "Tabular Editor". You can download it from [here](https://tabulareditor.com/downloads). Let's get our hands dirty. I am creating a table with Category and Total Sales. From time intelligence I need MTD and YTD. You can do it with simple measures but let's try calculation groups.

Under external tools, you can find Tabular Editor. Once you open it you can see the tables you are using. To create a calculation group you can right-click on the table and under create you can find the calculation group or you can do the same with the help of the shortcut (Alt+7). I am naming the group Time Intelligence. 

![Tabular Editor TOM Explorer with the Time Intelligence calculation group table selected under Tables](/assets/images/introduction-to-calculation-groups-power-bi/step-1.png)

There will be different calculation items that are part of a particular calculation group. Right now we only created a calculation group now we will create items. You can do it just by right-clicking the first item will be MTD. For this, the expression will look something like the below DAX.

```DAX

MTD =
CALCULATE ( SELECTEDMEASURE (), DATESMTD ( 'DateTable'[Date] ) )

```

Let's understand what we are actually trying to do with this measure. The selected measure can be any measure (in this case it is total sales). When you select MTD it will provide you with the results of MTD sales. Similarly, we did the same with YTD. Just replace the DatesMTD with DatesYTD. Doesn't it look familiar? You are just doing it once for all the measures you have.

```DAX

TI YTD =
CALCULATE ( SELECTEDMEASURE (), DATESYTD ( 'DateTable'[Date] ) )

```

Once you created this just save it from the top and refresh your Power BI report. You can see we now have another table named "Time Intelligence". Let's see the fields in this table. We have 2 fields Name and ordinal. The name refers to the calculation item you created in the external tool.

> **Pro tip:** Ordinal refers to the sorting of your calculation items and generally, this column is hidden. 

## Use it in a report

Let's take a look at how you can use the calculation group in the dashboard. I have a table with sales associated with every category. I have created a slicer that includes the calculation items we created once you select MTD the values in the table get adjusted to MTD values and similarly for YTD. Just to double-check whether we are getting the right results I have created basic DAX for MTD and YTD.

![Report page with a Total Sales MTD card of 90,474.60, a YTD card, a category table and an MTD and YTD slicer](/assets/images/introduction-to-calculation-groups-power-bi/step-2.png)

The value in the card is calculated via DAX in Power BI and the value in the table is calculated via the calculation group. The calculation group does work but what if I need to format it using a specific expression. It can be done in Tabular Editor too. We will cover this in future blogs. 

## What happens when two things apply at the same time

If you use a calculation group in a visual, the item is applied on top of the measure. This is easy to follow with one item, but it gets tricky when your report has more than one calculation group, or when a measure already has its own time logic inside. In that case the order of the calculation groups matters, and it is set with a property called precedence. If you see a number that you cannot explain, this is the first place I would look.

Also remember that a calculation group changes the result of every measure that is used with it. If you have a ratio or a percentage in the same visual, you need to check that applying MTD or YTD makes sense for it, and if it does not, handle it separately.

## What you should check before using it

- The measures must be explicit. Implicit measures, the ones created by dragging a column into a visual, will not be changed by a calculation group.
- You need a proper date table that is marked as a date table, because the time intelligence functions rely on it.
- The slicer or the field that uses the group should allow one selection at a time, unless you know how the items behave when more than one is selected.
- Test the numbers against a measure you wrote by hand, as we did in the example above, before you trust them.

Once these are in place, calculation groups can save a lot of time, and they are one of the cleanest ways to keep a model small when the same logic is needed everywhere.

## When to use calculation groups

Calculation groups reduce the work of creating the same measure over and over. As with any DAX, test the performance on your own model, especially with many calculation items. One key thing to keep in mind is that a calculation group only works with explicit measures, not with the implicit measures that Power BI creates automatically. To know more about explicit and implicit measures you can read [Implicit vs Explicit Measures in Power BI](/posts/implicit-vs-explicit-measures-power-bi/). Recent versions of Power BI Desktop can also create calculation groups directly in Model view, so Tabular Editor is no longer the only way to do it.

## Related reading

- [Introduction to Field Parameters in Power BI](/posts/introduction-to-field-parameters-power-bi/)
- [Going Beyond with Field Parameters in Power BI](/posts/going-beyond-field-parameters-power-bi/)
