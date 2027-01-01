---
title: "Implicit vs Explicit Measures in Power BI"
layout: post.njk
date: 2022-09-09
description: "A clear explanation of the difference between implicit and explicit measures in Power BI, and why explicit measures are recommended for better model control."
tags:
  - posts
  - dax
  - powerbi
  - data-modeling
  - best-practices
---



As a Power BI developer, whenever you connect a dataset, you often see a sigma in front of some fields in your table. What is the significance of this sigma, and why do many developers avoid relying on it? We will answer these questions in this article.

Let's dig deeper into all the fields with some symbols such as sigma called Implicit measures. Such measures are automatically created by Power BI which is a default setting so whenever you drag such a measure into a table or any visual it will provide a sum (if the sigma is in front of that field). Let's try it with a sample dataset.

I am using the SampleSuperstore dataset. We will be checking the profit associated with different categories. I am taking both category and profit in the table. In the below-mentioned image, you can see we are getting profit with every category.  

![Table of profit by sub-category with the Profit column highlighted, using the default Sum aggregation](/assets/images/implicit-vs-explicit-measures-power-bi/step-1.png)

Easy peasy!!!! in such a case default does the job but what if we don't want a sum. To obtain that go to the columns and select the dropdown menu and you can see a variety of options also there is an option that allows you to not summarize that particular field.

![Aggregation menu on the Profit field in the Build visual pane, with Sum ticked and options such as Average, Minimum and Don't summarize](/assets/images/implicit-vs-explicit-measures-power-bi/step-2.png)

## Where does the sigma come from?

The sigma is not a measure that someone wrote. It is a property of the column. When Power BI loads a column with numbers, it sets a default summarization on it, which is usually Sum. You can see it if you select the column in the Data view and look under Column tools at "Summarize by". If you change that to "Don't summarize", the sigma disappears.

This is also why the sigma sometimes shows up where you do not want it. A zip code or an order ID is a number too, so Power BI treats it like profit and puts a sigma in front of it. Summing zip codes makes no sense, but Power BI cannot know that, so the default needs a human to check.

When you drag such a column into a visual, Power BI builds the calculation for you in the background. You never see the DAX and you never name it. That is what makes it implicit.

## Why implicit measures cause trouble

It is quite easy to use implicit measures, but according to Power BI best practices you should try to avoid them. The reasons are practical, not about speed:

- **The aggregation is chosen per visual.** Every time you drag the field into a visual you must pick the right option (sum, average, count), and two visuals can end up showing different numbers for the same field.
- **They cannot be reused in other measures.** You cannot refer to an implicit measure in a DAX formula, whereas an explicit measure can be the building block for ratios, year-over-year change and so on.
- **They are easy to misuse.** Summing a field such as a discount percentage or a unit price gives a number that has no meaning.
- **They hide the logic.** An explicit measure has a name and a formula that anyone can read, document and check.

## Explicit measures

So what is considered good practice? Power BI developers usually hide the underlying columns (or set them to "Don't summarize") and create explicit measures with basic DAX instead. That gives you full control of the report, and you never have to remember to switch the aggregation.

Let's see the example of what an explicit measure looks like. We will consider the SampleSuperstore data and we will calculate the profit associated with different categories.

![Profit Explicit measure written as CALCULATE(SUM(Profit)), with a table showing the same values as the implicit Profit column](/assets/images/implicit-vs-explicit-measures-power-bi/step-3.png)

In the above-mentioned image, we are getting the same result as the implicit measure but by using a basic DAX expression:

```DAX
Total Profit = SUM ( SampleSuperstore[Profit] )
```

The same measure can now be reused in other measures, for example `Profit Margin = DIVIDE ( [Total Profit], [Total Sales] )`. [How to create DAX?](/posts/7-commonly-used-dax-expressions-power-bi/)

## One more reason, calculation groups

If you plan to use calculation groups, this matters even more. A calculation group works on explicit measures, so Power BI asks you to discourage implicit measures in the model before you can create one. In other words, if your model is full of sigma columns that people drag into visuals, it will be difficult to add a calculation group later.

## A simple habit to follow

When you build a new model, go through the numeric columns once. For every column that people should aggregate, create an explicit measure and hide the original column. For every column that should never be summed, like an ID or a zip code, set it to "Don't summarize". It takes a few minutes, and it saves a lot of confusion later when two people read the same field differently.

## Which should you use?

There are a lot of pros associated with explicit measures but it can be a tiresome task to create several explicit measures one by one. But what if I tell you can create explicit measures in a matter of few clicks!!! Yes, you can do it using tools such as Tabular Editor. To know more about [Tabular Editor](https://tabulareditor.com/).

## Related reading

- [Understanding SUMMARIZE in DAX (Power BI Guide)](/posts/understanding-summarize-dax-power-bi/)
