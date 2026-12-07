---
title: "Introduction to Field Parameters in Power BI"
layout: post.njk
date: 2023-02-10
description: "An introduction to field parameters in Power BI, how they work, and how they enable dynamic switching of dimensions and measures in reports."
tags:
  - posts
  - powerbi
  - architecture
  - best-practices
---



Have you worked with field parameters? Another functionality that Power BI offers is to improve your reports. What does it do for the users? At first, it looks like a button but it helps to toggle between different fields (can be columns or measures). Let's get our hands dirty and start with an example.

I am using sample superstore data. The idea is to make a clustered bar chart with profit and sales in it. On the Y axis, I need both category and subcategory. The basic approach will be just to add another level to the Y axis which will act as a drill down. But what if I say you don't need a drill down. Yes, that's possible with the use of field parameters.

## Create a field parameter

Let's create one!! Go to the new parameter under modeling. Select the field parameter from there you will get a pop-up window that looks something like this. You can name your parameter and just drag the fields from the respective tables. I need only category and sub-category.

> **Pro tip:**  Field parameters are available under Modeling > New parameter in current versions of Power BI Desktop. If you are on an older version and cannot find it, enable the field parameters preview feature under Options and settings.

![New field parameter dialog with Category and Sub-Category added to the parameter and the field list on the right](/assets/images/introduction-to-field-parameters-power-bi/step-1.png)

Once you click OK it will create a slicer (default setting). I am selecting a slicer with tiles. My visual has this parameter (parameter 1) on the Y-axis. Sales and profit on the X axis. If you check the data model you can see the parameter there. Now you can easily toggle around between categories and sub-categories.

![Clustered bar chart of sales and profit by category, with a Category and Sub-Category slicer above it](/assets/images/introduction-to-field-parameters-power-bi/step-2.png)

## Edit and extend the parameter

Now, what if you want to add another field to the parameter or you want to edit the name of the fields that are showcased in the tiles. To do so go to the fields section in the report under it you can see the parameters. If you select the parameter you can see the DAX behind it. You can easily add or replace fields.

![Field parameter DAX listing Category with order 0 and Sub-Category with order 1](/assets/images/introduction-to-field-parameters-power-bi/step-3.png)

> **Pro tip:** Keep the fields in one parameter of the same kind. In our case we took category and sub-category, which are both columns. A parameter made of only measures also works well. Mixing columns and measures in the same parameter is possible, but it can give confusing results in a visual, so it is best avoided.

Let's take the field parameter to the next level. Currently, we only have category and sub-category but I also want to see overall total sales and profit. To do it we are creating a calculated column " None" which contains only text. Let's adjust the parameter accordingly.

![Field parameter DAX with a No Selection entry added at order 0 and highlighted](/assets/images/introduction-to-field-parameters-power-bi/step-4.png)

Isn't it easy? It will add another tile in your slicer and when you click it it will show overall profit and sales.

![Chart titled Sales and Profit by No Selection, with a slicer that includes a No Selection option](/assets/images/introduction-to-field-parameters-power-bi/step-5.png)

## What is a field parameter behind the scenes?

A field parameter looks like a slicer, but it is really a small calculated table. If you open the DAX of the parameter we created, you will see something like this.

```DAX

Parameter =
{
    ( "Category", NAMEOF ( 'SampleSuperstore'[Category] ), 0 ),
    ( "Sub-Category", NAMEOF ( 'SampleSuperstore'[Sub-Category] ), 1 )
}

```

Each row has three parts: the name shown in the slicer, a reference to the field, and a number for the order. NAMEOF does not return any data, it only points to the field. So when you pick a tile in the slicer, Power BI is not filtering the rows of your data. It swaps the field that is used in the visual, and that is the reason one visual can show category now and sub-category the next second.

This also explains the edit step from earlier. If you want to rename a tile, change the first text of that row. If you want a different order, change the number.

## Use it for measures as well

We used columns in this example, but a very common use case is a measure switcher. You put Total Sales, Total Profit and Total Quantity in one parameter, use it as the value of the chart, and the user chooses what the chart shows. It saves you from building three copies of the same visual. Remember that these should be explicit measures, like we discussed.

## Things to watch out for

- **Multiple selection:** a slicer lets you select more than one tile, and Power BI will show all of those fields together. If you want only one at a time, turn on single select in the slicer settings.
- **Titles:** the default title of a visual follows the selected field, which is why our last tile says "Sales and Profit by No Selection". If you write your own title, it will not change with the tile, so check that it still makes sense.
- **Hidden columns:** the parameter table has two hidden columns, the field reference and the order. Do not delete them, otherwise the parameter can stop working.

## Final thoughts

Field parameters improve the quality of your report. I prefer to use them as slicers but you can play around with them. But make sure you don't use implicit measures in field parameters always go for explicit measures. To know more about implicit and explicit measures read our [blog](/posts/implicit-vs-explicit-measures-power-bi/).


