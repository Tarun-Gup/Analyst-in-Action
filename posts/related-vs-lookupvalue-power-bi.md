---
title: "RELATED vs LOOKUPVALUE in Power BI: What’s the Difference?"
layout: post.njk
date: 2022-02-20
description: "A practical comparison of RELATED and LOOKUPVALUE in Power BI, explaining how each function works and when to use them in DAX calculations."
tags:
  - posts
  - dax
  - powerbi
  - data-modeling
  - best-practices
---



You must be aware of the purpose and significance of Vlookup in Excel. But when it comes to Microsoft Power BI there is no Vlookup in it. Power BI provides you Related and Lookupvalue which is quite similar to Vlookup in Excel.

## What each function does

Let's get started with the purpose of both functions. You will be shocked to know that both of them will give you the same result. Because it follows the same principle of Vlookup i.e. searching for a particular value in a column and returns a value from a different column (different table). In this blog, we will showcase how and when to use related and lookup values. We will be using Sample Superstore data.

The question that comes to my mind is when to use the related functions? So there are certain criteria to be met before creating a column with related. One of the conditions is that both the tables (one where we are creating a column and the other will be from where the value will come from) should have an active relationship between them. When we talk about relationships in Power BI you have to discuss the cardinality of every relationship. In this case, you will require many to one or one to one relationships to make this function work. We are considering the orders table and return table. The idea is to get the return status in the order table.

![Create relationship dialog linking Order ID in Orders to Order ID in Returns, with a many to one cardinality](/assets/images/related-vs-lookupvalue-power-bi/step-1.png)


## RELATED

As you can see we created many to one relationship between both tables and it is an active relationship. We met the basic criteria and now we will create a calculated column with the help of related.

```DAX

Return Status =
RELATED ( Returns[Returned] )

```

![Return Status calculated column using RELATED on the Returns table Returned column, with the new column highlighted in the table](/assets/images/related-vs-lookupvalue-power-bi/step-2.png)

![Formula bar showing RELATED( with the tooltip Returns a related value from another table](/assets/images/related-vs-lookupvalue-power-bi/step-3.png)

Currently, we are filtering the blank values in the return status column which is something I do not like about using related because it does not provide any options for giving an alternate result. This is my opinion but if you consider the performance of this function it is much better than the lookup value as it only uses one parameter. It's always a better option if you can establish relationships between different tables.

## LOOKUPVALUE

But what if we do not have any relationship? No problem!! we have Lookupvalue for that case. As I already mentioned it will give you the same result as the related. The syntax for the lookup value may seem to be difficult to grasp but it is very similar to vlookup. Let me walk through the syntax before its application.

- Result Column Name- Column that contains required value so in our example it will be the returned from returns table
- Search Column Name- Column that contains search value. It will be the Order ID available in the returns table
- Search Value- Value you are looking for in the search column.
- Alternate result- Value you can provide in case you have blanks in the data

```DAX

Return Status =
LOOKUPVALUE ( Returns[Returned], Returns[Order ID], Orders[Order ID] )

```

![Return Status calculated column using LOOKUPVALUE on the Returned column, matching Order ID in Returns to Order ID in Orders](/assets/images/related-vs-lookupvalue-power-bi/step-4.png)

We will provide "Not Available" to all the blank values in the return status. The only addition is the text to the alternate result. It is optional but I would prefer to provide it.

```DAX

Return Status =
LOOKUPVALUE (
    Returns[Returned],
    Returns[Order ID], Orders[Order ID],
    "Not Available"
)

```

![Return Status column using LOOKUPVALUE with Not Available as the alternate result, and the column filter listing Not Available and Yes](/assets/images/related-vs-lookupvalue-power-bi/step-5.png)

In many cases you will get a blank because there is no match for that particular row. When it comes to choosing between the two:

## Which one should you use?

- **Use `RELATED`** when a relationship already exists between the tables. It is simpler and generally the faster option, because it follows the relationship and does not need to search.
- **Use `LOOKUPVALUE`** when there is no relationship, or when you need to match on more than one column. It also lets you give an alternate result for blanks, as shown above.

One thing to watch with `LOOKUPVALUE`: if the search finds several rows that return different values, it returns an error (or the alternate result, if you provided one). Make sure the search column is unique for the value you want. In short, create the relationship and use `RELATED` whenever you can, and keep `LOOKUPVALUE` for the cases where you cannot.

