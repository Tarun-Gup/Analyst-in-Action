---
title: "Dynamic Titles in Power BI"
layout: post.njk
date: 2022-11-18
description: "A practical guide to creating dynamic titles in Power BI using DAX to make reports more interactive and context-aware."
tags:
  - posts
  - dax
  - powerbi
  - best-practices
---



As Power BI users, we use titles for visuals or for pages. But what if I tell you to make the title of your visual more intuitive in nature. Is it possible? Yes, it is think of a scenario you have a slicer and a bar graph on a page.

## Create the title measure

The management requested to make the title on the bar graph dynamic in nature. So let's dig deep into how can we build dynamic titles for your visuals. I am considering Sample Superstore data. The use case is to create a stacked column chart with a slicer of the city on the page. On the X axis, we are taking Category and Sub Category and on the Y axis, we are taking Sales amount. Now, if you see the title of the column chart it's static and doesn't change with the selection in the slicer. To make it dynamic in nature we will create a simple measure.

```DAX

Selected City =
"Sales for " & SELECTEDVALUE ( SampleSuperstore[City], "US" )

```

The DAX is quite simple in this case if we consider the selected value first we need to specify the column name and then we need to specify the alternate result if nothing is selected in the slicer.

## What does SELECTEDVALUE actually do?

SELECTEDVALUE returns a value only when exactly one value is left in the filter context. If you select Atlanta in the slicer, the city column has one value, so you get Atlanta. If nothing is selected, the column still has all the cities, and if you select three cities it has three. In both cases there is no single value, so SELECTEDVALUE returns the alternate result we typed, which is "US" here. That is also why the first measure breaks as soon as someone picks more than one city, and why we need the second measure later.

A title is just text that comes from a measure. Because the measure is calculated for that visual, it reacts to whatever is filtering the visual, which includes slicers and also clicks on other visuals on the page.

## Apply it to the visual title

Go to the formatting pane on the right and in the title section of the visual, you can see the conditional formatting. It will take you to a pop-up as mentioned below.

![Title settings in Power BI with the format style set to Field value and the Selected City measure chosen](/assets/images/dynamic-titles-power-bi/step-1.png)

As mentioned in the above image we have selected the measure in the field section. Click on OK and you can see if you select any of the cities it will show the city name in the visual. If you clear the selection in the slicer the title will show "Sales for US".

![Bar chart of sales by sub-category with a City slicer set to Atlanta and the title reading Sales for Atlanta](/assets/images/dynamic-titles-power-bi/step-2.png)

## Handle multiple selections

Isn't it simple?? Let's take it a step further if someone does multiple selections in the slicer then this measure won't show the right result to do so we need to create another measure.

```DAX

Visual Title Multiple =
VAR CityName =
    CONCATENATEX ( VALUES ( SampleSuperstore[City] ), SampleSuperstore[City], "/" )
RETURN
    "Current Selection(" & CityName & ")"

```

The idea behind this DAX is to get concatenate a list of values in this case city and return a text (last line). Now if we select multiple cities in the slicer the visual title will adjust according to the measure. After creating the measure we need to put it in the field section in conditional formatting. Same as it was in the previous case.

![Bar chart with several cities selected and the dynamic title Current Selection (Akron/Alexandria/Albuquerque) highlighted](/assets/images/dynamic-titles-power-bi/step-3.png)

## Use a quick measure instead

We can do the same using quick measures for that create a quick measure and in the calculation, we need to select the concatenated list of values, in the field we will take the city.

![Quick measure dialog set to Concatenated list of values, using the City field and six values before truncation](/assets/images/dynamic-titles-power-bi/step-4.png)

It will create a measure and we need to put it in the field in the conditional formatting of the title. Isn't interesting?? You can use dynamic titles to take your reports to next level.

## A title that stays readable

The concatenated list works well for two or three cities. If someone selects forty, the title becomes a very long line that does not fit in the visual. A simple way to handle it is to show the names only when there are a few, and a count otherwise.

```DAX

Visual Title Smart =
VAR SelectedCities =
    COUNTROWS ( VALUES ( SampleSuperstore[City] ) )
RETURN
    SWITCH (
        TRUE (),
        NOT ISFILTERED ( SampleSuperstore[City] ), "Sales for all cities",
        SelectedCities <= 3,
            "Sales for "
                & CONCATENATEX ( VALUES ( SampleSuperstore[City] ), SampleSuperstore[City], ", " ),
        "Sales for " & SelectedCities & " cities"
    )

```

ISFILTERED checks whether the city column is being filtered at all, so when nothing is selected we can say "all cities" instead of typing a made up value like "US". Now the title reads well whether the user selects one city, three cities or forty.

## Things to watch out for

- **Use the right column:** the measure only reacts to the column you used. If you use City in the title and the slicer is on State, the title will not change.
- **Text only:** the title measure has to return text. If you want a number in it, join it with the text using &.
- **Keep it short:** a title that wraps into three lines takes space away from the chart. When in doubt, shorten it.
