---
title: "Ultimate Beginner’s Guide to DAX Studio"
layout: post.njk
date: 2024-02-09
description: "A complete beginner-friendly guide to using DAX Studio for analyzing queries, improving performance, and understanding your Power BI data model."
tags:
  - posts
  - tools
  - dax
  - performance
  - powerbi
  - best-practices
---



There are zillions of external tools available with Power BI but DAX Studio is one of the most commonly used tools to work with DAX queries. It is a perfect tool to optimize the DAX and the data model. In this blog let's shed some light on the basic functionalities that can take your report to the next level. ARE YOU READY? 

To start you will need the latest version of the DAX Studio. You can download it from their [website](https://daxstudio.org/). Don't worry you don't have to pay for the license. Fortunately, DAX Studio is a free tool.

As a BI Developer, I am using DAX Studio regularly. Based on my experience I use it for several purposes but in this blog, I will highlight the most common ones.

## What is DAX Studio actually talking to?

When you open a Power BI file, the model runs on a local engine, the same engine that powers Analysis Services. DAX Studio connects to that engine directly and sends it queries, just like a visual does. The difference is that a visual builds the query for you, and in DAX Studio you write it yourself and see the result and the time it took. That is what makes it so useful for checking performance.

A DAX query always starts with the word EVALUATE. The DMV queries we use in the next step are a different kind. They are queries about the model itself, like its list of measures and tables, and not about your data.

## Extract all your measures

Extracting a dump of all the measures used in your PBIX. Why do we need to do this? It can be used for documentation purposes also sometimes we try to reuse the DAX and such a dump comes in handy in this scenario. How to achieve it?

Open the DAX Studio it is located under the external tools once you open that it will open up a dialog box to connect to the right Power BI model. Once you are connected you can see on the left pane all the tables and on top of it there are different options- metadata, functions, and DMV.

![DAX Studio connected to the Rolling average model, with the DMV tab highlighted in the metadata pane](/assets/images/ultimate-beginners-guide-dax-studio/step-1.png)

For creating extract we will select DMV and under that MDSCHEMA_MEASURES. Double click on it and it will generate a basic query. Run it and you can see the list of all measures. To get it as an XLSX file just change the output to static and rerun the same query.

![DAX Studio query selecting from SYSTEM.MDSCHEMA_MEASURES with the list of measures returned in the results grid](/assets/images/ultimate-beginners-guide-dax-studio/step-2.png)

## Write your first query

Let's try a small one. This query returns the sales for each category, which is what a table visual would ask for.

```DAX

EVALUATE
SUMMARIZECOLUMNS (
    SampleSuperstore[Category],
    "Sales", [Total Sales]
)

```

Run it and the result shows in the output pane, along with how long it took. From here you can change the query, test a new measure inside it, or compare two versions of the same measure without touching the report.

## Analyse the data model with View Metrics

SIMPLE!! Isn't it? Let's go level ahead how to optimize the data model? You can do it via DAX Studio. With the inclusion of Vertipaq analyzer in DAX Studio you can optimize your data model. How to do it?
Under the advanced section select the view metrics option.

![DAX Studio Advanced ribbon with a tooltip for View Metrics, which shows information and metrics about the model](/assets/images/ultimate-beginners-guide-dax-studio/step-3.png)

In your output section, you can see the option for Vertipaq analyzer. This will provide you with a detailed view of each and every field. So much information in a view 😕😕. What exactly do we need to check? The main column will be the cardinality of each column specifically the ones where cardinality is too high. Try to reduce the cardinality. We will be releasing a detailed blog on how to reduce the cardinality.

![VertiPaq Analyzer table of columns in SampleSuperstore with the Cardinality column highlighted](/assets/images/ultimate-beginners-guide-dax-studio/step-4.png)

If you are working with DAX Studio you should definitely check commonly used DAX queries. It is available on the DAX Studio [official website](https://daxstudio.org/docs/tutorials/writing-dax-queries/).

> **Pro tip:** It is always recommended to clear the cache before running a query in DAX Studio. You can do it via a single click.

![DAX Studio Home ribbon with a tooltip for Clear Cache before every Run, which clears the cache for the current database](/assets/images/ultimate-beginners-guide-dax-studio/step-5.png)

## Check query performance

Can we see how your DAX is performing? We can see the server timings for your measure. You can use the below-mentioned query to see the performance of the DAX.

![DAX Studio server timings for an evaluate row query, showing the storage engine queries it generated](/assets/images/ultimate-beginners-guide-dax-studio/step-6.png)

SE refers to storage engine and FE refers to formula engine. The basic rule is that your DAX should use the storage engine as it is much faster than the formula engine. To learn more about SE and FE you can read a great [article](https://www.sqlbi.com/articles/formula-engine-and-storage-engine-in-dax/#:~:text=Differences%20between%20the%20formula%20engine,made%20by%20the%20formula%20engine.) from SQL BI.

## How to read the server timings

When you switch on Server Timings and run a query, DAX Studio splits the time into a few parts. Total is the full duration of the query. SE is the time spent in the storage engine, and FE is the time in the formula engine. Next to it you will see the list of storage engine queries that were sent.

What are we looking for? If the biggest part of the total time is in FE, the formula is doing a lot of work that the storage engine could not handle. That is usually a sign that the measure can be written in a simpler way. A long list of storage engine queries for a small visual is another sign. Run the query twice, the first time with a clear cache and the second time without, so that you can see the difference between a cold and a warm run.

If the numbers point to a column with too many unique values, our post on [high cardinality columns](/posts/handle-high-cardinality-columns-power-bi/) covers what to do next.

## Related reading

- [Optimizing Measures with DAX Studio in Power BI](/posts/optimizing-measures-dax-studio-power-bi/)
