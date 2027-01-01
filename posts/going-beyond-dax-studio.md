---
title: "Going Beyond with DAX Studio"
layout: post.njk
date: 2024-10-05
description: "How to move beyond basic usage of DAX Studio and use it effectively for performance analysis, query testing, and deeper model insights."
tags:
  - posts
  - tools
  - dax
  - performance
  - powerbi
---



DAX Studio has proved to be a great external tool for Power BI and we have prepared a [beginner's guide](/posts/ultimate-beginners-guide-dax-studio/) on the most common use cases that one can encounter while using it. This week we will focus on going a level beyond and discover a bit more advanced use cases that will help you to use DAX Studio in a better way. Ultimate goal for today's article is to surpass the beginner level and reach advanced level of DAX Studio.

We would recommend to first have a quick read on the beginner's guide before continuing here. In this article we will focus on running benchmark on your queries, formatting queries both short line and long line, defining dependent measures and lastly and one of my favourite importing performance data in DAX Studio.

## Getting set up

Before we start make sure you have the latest version of [DAX Studio](https://daxstudio.org/downloads/) installed. Let's get started, with the simplest of the use cases - writing and formatting queries in DAX Studio. Generally, this is more towards enhancing the readability of your queries and has nothing to do with the performance. If you like [DAX Formatter](https://www.daxformatter.com) then you will definitely like it. I got a basic query from one of the visuals in my PBIX and this is how it looks like. 

![DAX Studio query editor with an unformatted DAX query and the Format Query button on the ribbon](/assets/images/going-beyond-dax-studio/step-1.png)

If you are beginner in writing queries in DAX Studio then visit this [doc from DAX Studio](https://daxstudio.org/docs/tutorials/writing-dax-queries/) on writing basic DAX queries. Let me help you understand what this query is all about. I call it behind the scenes actions. This is the query running behind a table in my dashboard since we change the selection for year from 2012 to 2013 first line reflects that. Also, this query entails the measure that I am using (_Avoid3). Now, I want to format in long line format. Just select the query and press F6 also you can do it via Format query option on top.

![The same DAX query after Long Line Formatting, with each function and argument on its own line](/assets/images/going-beyond-dax-studio/step-2.png)

## Benchmark your queries

Isn't it easy to format the queries? Let's take them a level up by running a benchmark against them. What is benchmarking in this scenario? We will run the query in 2 scenarios simultaneously - one scenario being when we clear the cache before running the query (cold scenario) and other scenario will be when we run the query without clearing the cache. Why do you need these scenarios? It is mainly to see that if your query takes a bit longer or shorter in running with or without clearing the cache.

You can find the run benchmark option in the advanced section. We will run the benchmark on the same query mentioned above. We will be running 5 cold cache and warm cache executions. You can change the number of executions based on the results that you get.

![DAX Studio Benchmark dialog set to 5 cold cache and 5 warm cache executions, with the Run button](/assets/images/going-beyond-dax-studio/step-3.png)

We are mainly looking for the timing in both cold cache and warm cache executions. Once this benchmark is completed you will get the results where we follow the average duration.

![Benchmark results table with the cold and warm cache average durations highlighted](/assets/images/going-beyond-dax-studio/step-4.png)

Normally the warm cache executions should be faster than the cold cache ones, because the engine can reuse cached results. In my run the warm cache executions were not faster, which suggests that this query barely benefits from the cache, or that the variation between runs is bigger than the difference. Increase the number of executions to confirm before drawing a conclusion, and follow the detailed table to analyse the individual runs.

## Define measures inside a query

Easy peasy!! let's take a look on the most requested functionality now. Defining the dependent measures. Let's see how to do it. So, in this scenario I want to check all the dependent measures Total Sales LY. On the left pane just right click on the specific measure and select define dependent measure.

![DAX Studio with a measure defined inside the query using DEFINE MEASURE and the model measures listed on the left](/assets/images/going-beyond-dax-studio/step-5.png)

Since I am using the Total Sales measure to calculate my Total Sales LY it is reflected in this. What if I want to check where a particular table is taken as a reference? It is possible let's check on the fact table that is Sample Superstore just right click on it and select show objects that reference table.

![DAX Studio results listing measures, calculated columns and relationships with the objects they reference](/assets/images/going-beyond-dax-studio/step-6.png)

You can see all the measures, calculated columns, relationships based on the Sample Superstore. Isn't it amazing ?

## Visualise performance with Performance Analyzer data

Let's move towards the last topic for today and one of my favourites so hang tight. We will now import the performance data from the PBIX file. Wait whatttt!!😵‍💫, how to do it. It is actually very easy. Just open the PBIX file and enable the performance analyser. It is available under the optimisation. Run performance analyser and make some selections on the same page and record it. Stop the performance analyser and export the data for further analysis in DAX Studio.

![Power BI Performance analyzer pane with a recording, the table's DAX query and visual display times, and the Export button highlighted](/assets/images/going-beyond-dax-studio/step-7.png)

This export will be in JSON format. It's time to switch to DAX Studio and select the load the performance data

![DAX Studio ribbon with a tooltip for Load Power BI Performance Data](/assets/images/going-beyond-dax-studio/step-8.png)

Open the JSON file we have just created here but before that also enable the query plan and server timings. Let's run it to see exactly which visual is the slowest in this case.

![DAX Studio PBI Performance tab listing the slicer and table visuals with query and render times highlighted](/assets/images/going-beyond-dax-studio/step-9.png)

Generally, I go for the Query Ms and render ms columns and select the visual that takes the longest. If you double click on the second query it will open up the complete query. To analyse it in detail go to the Server timings and query plan. 

![DAX Studio showing the query behind the table visual, with its duration details in the comments above the query](/assets/images/going-beyond-dax-studio/step-10.png)

That's all for today. All the mentioned functionalities are most commonly used in my day to day practice. If you are interested in learning about all the DAX Studio functionalities, I would recommend to read the documentation available on [DAX Studio's website](https://daxstudio.org/docs/category/features/).

## Related reading

- [Optimizing Measures with DAX Studio in Power BI](/posts/optimizing-measures-dax-studio-power-bi/)
- [Introduction to TMDL in Power BI](/posts/introduction-to-tmdl-power-bi/)
