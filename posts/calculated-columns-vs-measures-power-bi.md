---
title: "Calculated Columns vs Measures in Power BI"
layout: post.njk
date: 2022-02-27
description: "A clear explanation of the difference between calculated columns and measures in Power BI, including when to use each and how they impact performance."
tags:
  - posts
  - dax
  - powerbi
  - data-modeling
  - performance
---

Calculated columns and measures are the foundation of DAX in Power BI. You will find both on the Home tab, next to each other, and they look similar, but they behave very differently. In this post we will see how each one works, when to use which, and what the trade-offs are.

## The short version

| | Calculated column | Measure |
|---|---|---|
| When it is calculated | When the data is refreshed | When a visual or query asks for it |
| Where the result lives | Stored in the model, row by row | Not stored, calculated on demand |
| Evaluation context | Row context (one row at a time) | Filter context (slicers, filters, visual) |
| Effect on model size | Increases it | Almost none |
| Can be used on an axis, in a slicer, or as a filter | Yes, it is a real column | No, it returns a value for the current context |
| Typical use | Categories, buckets, keys, flags | Totals, ratios, percentages, KPIs |

## Calculated columns: calculated row by row

A calculated column adds a new column to a table, and its formula is evaluated for every row when the model is refreshed. The result is stored in the model, so it takes up memory, and a large table with many calculated columns gets heavy. Use them when you need something a measure cannot give you, such as a column to group by or to use in a slicer, or a column to build a relationship on.

Let's see how it works with the Sample Superstore data. I am creating a column called Cost, which is the difference between Sales and Profit.

```DAX
Cost = Orders[Sales] - Orders[Profit]
```

![Power BI table view with a new calculated column named Cost, calculated as Sales minus Profit](/assets/images/calculated-columns-vs-measures-power-bi/step-1.png)

Because a calculated column is a real column in the table, you can use it like any other column: on an axis, in a slicer, or as a filter. Here I am building a table with Order ID, Sales, Cost and Profit, and filtering it to show only the orders where the cost is greater than 100 USD.

![Table visual with Order ID, Sales, Cost and Profit, filtered to orders where Cost is greater than 100 USD](/assets/images/calculated-columns-vs-measures-power-bi/step-2.png)

## Measures: calculated when you ask

A measure is not stored in the table. It is calculated at the moment a visual needs it, and the result depends on the filters and slicers that apply at that moment. That is why measures are the right choice for aggregated values such as totals, ratios and percentages.

Using the same dataset, here is a measure that sums the cost, which we can show in a card visual:

```DAX
Total Cost = SUM ( Orders[Cost] )
```

Put this measure in a card and it shows the total cost. Add a slicer for Region and the same measure recalculates for the selected region, because its result depends on the filter context. Measures live in a table in the model, but they are not columns of that table, so you cannot use a measure to create a relationship between tables.

## Why the same formula behaves differently

This is where the two are most often confused. If you write `SUM ( Orders[Cost] )` as a calculated column, every row gets the same number: the total of the whole column. A calculated column is evaluated in row context, and `SUM` does not use the current row. It looks at the whole table, so the result is the grand total on every row. As a measure, the same formula returns the total for whatever the visual is currently filtered to. If you want a value that depends on the row, refer to the columns of that row directly (as in `Orders[Sales] - Orders[Profit]`), or use `CALCULATE` to bring row context into the calculation.

## Calculated column or Power Query?

A calculated column is one place to add a column, but not the only one. You can also add a column in Power Query, before the data is loaded into the model. Both give you a stored column, but they work at different times. A Power Query column is created during data load, and it can often be pushed back to the source, which keeps the logic close to the data. A calculated column is created inside the model using DAX, after the load. If you can create the column in Power Query or in the source, that is usually a good choice, and a calculated column is better when the logic needs other tables in the model or DAX functions that are not available in Power Query.

## Common mistakes

- Creating a calculated column for a total or a percentage. It will give the same value on each row and will not react to slicers. Use a measure.
- Dragging a numeric column into a visual and letting Power BI sum it, instead of writing a measure. You can read more about this in our post on [implicit vs explicit measures](/posts/implicit-vs-explicit-measures-power-bi/).
- Using a measure when you need to slice or group, for example in a slicer. A measure cannot be used for that, so you need a column.

## When to use which

- **Use a measure** for anything you want to aggregate or that should respond to slicers and filters: totals, averages, ratios, percentages, year-over-year change.
- **Use a calculated column** when you need a value on each row that you will use to slice, group or filter, or to create a relationship.
- **Prefer a measure when both would work.** Calculated columns are stored in the model, so adding many of them increases the model size and the refresh time. This matters most on large tables.

A good habit is to ask: "Do I need this value on every row, or do I need a number for the current selection?" If it is the second, write a measure.

## Related reading

- [Append vs Merge in Power BI: What’s the Difference?](/posts/append-vs-merge-power-bi/)
- [Reference vs Duplicate in Power BI: What’s the Difference?](/posts/reference-vs-duplicate-power-bi/)
