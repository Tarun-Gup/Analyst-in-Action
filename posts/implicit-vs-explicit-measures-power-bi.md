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

## Which should you use?

There are a lot of pros associated with explicit measures but it can be a tiresome task to create several explicit measures one by one. But what if I tell you can create explicit measures in a matter of few clicks!!! Yes, you can do it using tools such as Tabular Editor. To know more about [Tabular Editor](https://tabulareditor.com/).


