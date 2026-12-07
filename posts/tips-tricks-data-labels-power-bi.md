---
title: "Tips and Tricks for Data Labels in Power BI"
layout: post.njk
date: 2022-12-02
description: "Practical tips and tricks for formatting and customizing data labels in Power BI to improve readability and visual clarity."
tags:
  - posts
  - powerbi
  - best-practices
  - architecture
---



If we talk about the level of detail then data labels can make your visuals stand out and add more context to them. There is a flip side too with them. The most common issue is when you put the data labels it creates a bit of a mess in your visuals and it becomes an intricate task if you consider the readability for the end users. That's not the objective of visualization.

## Start with a line chart

Let's consider a use case where we are creating a basic line graph with the evolution of discount percentages over a period. We are considering Sample Superstore data. Also, we have enabled the data labels for the whole series.

![Line chart of sales for Ohio with data labels turned on for every point, and the data labels setting highlighted in the format pane](/assets/images/tips-tricks-data-labels-power-bi/step-1.png)

You can play around with the formatting of your data labels. We can adjust the position, colors, and much more. If you focus on the title of the visual it's dynamic in nature and depends on the selection in the slicer. To know more about dynamic titles you can read [Dynamic Titles in Power BI](/posts/dynamic-titles-power-bi/). From a visual point of view, the abovementioned visual is not so intuitive in nature. 

## Show only the highest and lowest labels

To make it more intuitive we can reduce the number of labels and just show the minimum and maximum discount percentages. This will take the normal line graph a step ahead. How to do it? If you consider other BI tools such as Tableau this feature is just a toggle but in Power BI you can do it with the help of basic DAX.

We are creating two DAX named Max Discount and Min Discount. The formula is very basic and uses MaxX and MinX. It will return the largest and the smallest value of the Discount Percentage.

```DAX

MAX Discount =
VAR Period =
    ALLSELECTED ( SampleSuperstore[OrderDate] )
VAR GetMaxValue =
    MAXX ( Period, 'SampleSuperstore'[Discount%] )
RETURN
    IF ( [Discount%] = GetMaxValue, GetMaxValue, BLANK () )


```

```DAX

MIN Discount =
VAR Period =
    ALLSELECTED ( SampleSuperstore[OrderDate] )
VAR GetMinValue =
    MINX ( Period, 'SampleSuperstore'[Discount%] )
RETURN
    IF ( [Discount%] = GetMinValue, GetMinValue, BLANK () )


```

It's very basic and does the job so first disable the data labels from the formatting and put these measures in the Y axis. 

![Y-axis field well holding Discount %, MAX Discount and MIN Discount, with Order Date on the X-axis](/assets/images/tips-tricks-data-labels-power-bi/step-2.png)

Once you put these measures in the Y axis then you can format it. The most basic thing is to change the color. Generally, I put red for minimum and green for maximum. You can adjust it according to your needs. You can find it under colors in the formatting pane. 

## Why does this trick work?

Power BI shows a data label for every point that has a value, and it shows nothing for a point that is blank. The two measures use that idea. For each point on the line, the measure checks whether the discount of that point is equal to the highest (or lowest) discount of the whole period. If it is, it returns the value. If not, it returns BLANK, so there is nothing to label.

ALLSELECTED is the part that makes the comparison possible. Each point on the line only sees its own date, so it cannot know whether it is the highest one. ALLSELECTED brings back all the dates that are currently in the visual, including the filter from the slicer, and MAXX or MINX then picks the extreme value from that list. So if the user changes the city or the date range, the labels move to the new highest and lowest points automatically.

## Apply the settings

So back to the data labels enable it and you have to look for Apply settings to. Under that, you can see three options- Discount, Max Discount, and Min Discount. Select the Discount and disable the toggle to show data labels. Then select the Max discount and enable the toggle for data labels. You have to do the same for the Min discount.

![Data labels format settings with the Apply settings to Series list showing All, Discount %, MAX Discount and MIN Discount](/assets/images/tips-tricks-data-labels-power-bi/step-3.png)

Once you do that you can see the desired results. Only labels for the min and max discount are there on the line graph. Such tricks give an extra edge and add a level of detail to your visuals. For more tips and tricks do follow us.

## Label the latest value too

Another label that many people like is the most recent point, because it tells the reader where the trend ended. The idea is exactly the same, we only change the condition.

```DAX

Latest Discount =
VAR LastDate =
    MAXX ( ALLSELECTED ( SampleSuperstore[OrderDate] ), SampleSuperstore[OrderDate] )
RETURN
    IF ( MAX ( SampleSuperstore[OrderDate] ) = LastDate, [Discount%], BLANK () )

```

Add it to the Y axis, and in the Apply settings to list switch on the data labels for it, like we did for the other two.

## Things to watch out for

- **Ties:** if the same highest value appears on two dates, both points will get a label. That is correct, but it can surprise you.
- **Fewer labels is the goal:** if a chart still looks crowded after this, the answer is usually to leave the labels out and let the axis and the tooltip do the work.
- **Same format:** set the number format of the new measures to the same as Discount %, otherwise the labels on the line will not match.
