---
title: "One Change, Forty Measures: Can DAX UDFs Really Replace Calculation Groups?"
layout: post.njk
date: 2026-11-02
description: "Calculation Groups promised one place to manage shared logic. DAX UDFs offer another. But when requirements change, does reusability actually mean less maintenance?"
featuredImage: /assets/images/calculation-groups-vs-dax-udfs-maintenance-test/cover.jpg
series: investigation
quickTake:
  - label: "The question"
    text: "When requirements change, do UDFs really mean less maintenance than calculation groups?"
  - label: "What matters"
    text: "How easily someone can come back and change the logic later."
  - label: "My take"
    text: "Both have a place. Choose for maintainability, not cleverness."
tags:
  - posts
  - DAX
  - Power BI
  - Architecture
  - Best Practices
---

Adding Rolling 12 Months to a Power BI model shouldn't be a big deal. But what if that model has forty KPIs, each with its own time comparisons? Suddenly, a small request can turn into a lot more work than expected.

So I wanted to put two approaches to the test: calculation groups and DAX UDFs. Not to see which one writes less DAX, but what happens when requirements change. I'll build both, introduce a few realistic changes, and see which one actually makes life easier for the developer maintaining it.

<div class="blog-toc">
  <h2>In this blog</h2>

  <ul>
    <li data-h="2">Same results, different DAX. Does the approach really matter?</li>
    <li data-h="3">One rule changes. How much of the model needs fixing?</li>
    <li data-h="5">What happens when reusable logic meets exceptions?</li>
    <li data-h="9">Forty measures later, which approach actually saves us work?</li>
  </ul>
</div>

---



### Two Ways to Build the Same Solution

We'll use a simple sales model with a Date table and four base measures: Revenue, Cost, Units Sold, and Margin %. Each needs to support Current Year, Previous Year, and YoY% comparisons.

We'll start with four KPIs to keep the implementation easy to follow, then consider what happens when the same approach needs to support forty. The goal is to build two versions that produce the same calculations but structure the reusable logic differently. We'll use a continuous Date table, an active relationship to the sales data, and the same date selection for both approaches.

<div class="aia-implementation-heading">
  <span class="aia-implementation-heading__number">01</span>
  <span class="aia-implementation-heading__separator"></span>

  <div class="aia-implementation-heading__content">
    <span class="aia-implementation-heading__eyebrow">
      IMPLEMENTATION APPROACH
    </span>
    <h3>Calculation Groups</h3>
  </div>
</div>

Let's create a calculation group called **Time Comparison** with three calculation items.

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Current Year</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Current Year DAX">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__comment">-- Keep the selected measure in its current filter context</span>
<span class="aia-code__fn">SELECTEDMEASURE</span>()</code></pre>
</div>

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Previous Year</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Previous Year DAX">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__comment">-- Evaluate the selected measure one year earlier</span>
<span class="aia-code__fn">CALCULATE</span>(
    <span class="aia-code__fn">SELECTEDMEASURE</span>(),
    <span class="aia-code__fn">DATEADD</span>(<span class="aia-code__str">'Date'</span>[Date], -1, <span class="aia-code__kw">YEAR</span>)
)</code></pre>
</div>


<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">YoY% — Calculation Group</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy YoY percentage DAX">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__comment">-- Evaluate the selected measure for the current period</span>
<span class="aia-code__kw">VAR</span> CY = <span class="aia-code__fn">SELECTEDMEASURE</span>()
<span class="aia-code__comment">-- Evaluate the same measure for the previous year</span>
<span class="aia-code__kw">VAR</span> PY =
    <span class="aia-code__fn">CALCULATE</span>(
        <span class="aia-code__fn">SELECTEDMEASURE</span>(),
        <span class="aia-code__fn">DATEADD</span>(<span class="aia-code__str">'Date'</span>[Date], -1, <span class="aia-code__kw">YEAR</span>)
    )
<span class="aia-code__comment">-- Calculate relative year-over-year growth</span>
<span class="aia-code__kw">RETURN</span>
    <span class="aia-code__fn">DIVIDE</span>(CY - PY, PY)</code></pre>
</div>


The important part is `SELECTEDMEASURE()`. It allows the calculation group to transform whichever measure is being evaluated, without referencing Revenue, Cost, or Units Sold individually.

In the report, we can place the calculation group in a slicer or use its items as matrix columns. With four base measures and three calculation items, we can expose all twelve combinations through the calculation group without defining twelve individual measures.

<div class="aia-assessment-strip">
  <div class="aia-assessment-strip__identity">
    <span class="aia-assessment-strip__icon" aria-hidden="true">◇</span>
    <span>ARCHITECTURAL<br>ASSESSMENT</span>
  </div>

  <div class="aia-assessment-strip__item aia-assessment-strip__item--advantage">
    <div class="aia-assessment-strip__label">
      <span aria-hidden="true">↗</span>
      <strong>Advantage</strong>
    </div>
    <p>We define transformations once and apply them across multiple KPIs. Adding another measure doesn't require additional time-intelligence measures.</p>
  </div>

  <div class="aia-assessment-strip__item aia-assessment-strip__item--tradeoff">
    <div class="aia-assessment-strip__label">
      <span aria-hidden="true">↘</span>
      <strong>Trade-off</strong>
    </div>
    <p>The active calculation item influences how a measure is evaluated. That keeps the model compact, but it also means we need to understand the calculation-group context when investigating results or handling exceptions.</p>
  </div>
</div>

<div class="aia-implementation-heading">
  <span class="aia-implementation-heading__number">02</span>
  <span class="aia-implementation-heading__separator"></span>

  <div class="aia-implementation-heading__content">
    <span class="aia-implementation-heading__eyebrow">
      IMPLEMENTATION APPROACH
    </span>
    <h3>DAX User-Defined Functions</h3>
  </div>
</div>

Now let's build the same comparisons using DAX UDFs. Instead of applying transformations through a calculation group, we'll create reusable functions that accept a measure reference and evaluate it using our time-intelligence logic.

In Power BI Desktop, open **DAX Query View** and define the functions using `DEFINE FUNCTION`. After testing them, use **Update model with changes** to save them to the semantic model. Once saved, they can be called from regular measures.

We'll create two functions: `PreviousYear` and `YoYGrowth`.


<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX UDF</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">PreviousYear Function</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy PreviousYear DAX function">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">DEFINE</span>
    <span class="aia-code__comment">/// Calculate the selected measure for the previous year</span>
    <span class="aia-code__kw">FUNCTION</span> PreviousYear =
        (MeasureExpr : <span class="aia-code__kw">MEASUREREF</span>) =&gt;
            <span class="aia-code__comment">-- Shift the measure's date context back one year</span>
            <span class="aia-code__fn">CALCULATE</span>(
                MeasureExpr,
                <span class="aia-code__fn">DATEADD</span>(<span class="aia-code__str">'Date'</span>[Date], -1, <span class="aia-code__kw">YEAR</span>)
            )</code></pre>
</div>



<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX UDF</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">YoYGrowth Function</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy YoYGrowth DAX function">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">DEFINE</span>
    <span class="aia-code__comment">/// Calculate relative year-over-year growth</span>
    <span class="aia-code__kw">FUNCTION</span> YoYGrowth =
        (MeasureExpr : <span class="aia-code__kw">MEASUREREF</span>) =&gt;
            <span class="aia-code__comment">-- Evaluate the current period</span>
            <span class="aia-code__kw">VAR</span> CY = MeasureExpr
            <span class="aia-code__comment">-- Reuse the PreviousYear function</span>
            <span class="aia-code__kw">VAR</span> PY = <span class="aia-code__fn">PreviousYear</span>(MeasureExpr)
            <span class="aia-code__kw">RETURN</span>
                <span class="aia-code__fn">DIVIDE</span>(CY - PY, PY)</code></pre>
</div>


These are function definitions, not measures. When testing them in DAX Query View, the query also needs an `EVALUATE` statement. The two functions can be defined together and saved to the model. Once they're available, we can create regular measures that call them.


<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Calling the UDFs</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy DAX UDF measure examples">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__comment">-- Revenue comparisons</span>
Revenue PY = <span class="aia-code__fn">PreviousYear</span>([Revenue])
Revenue YoY% = <span class="aia-code__fn">YoYGrowth</span>([Revenue])
<span class="aia-code__comment">-- Cost comparisons</span>
Cost PY = <span class="aia-code__fn">PreviousYear</span>([Cost])
Cost YoY% = <span class="aia-code__fn">YoYGrowth</span>([Cost])
<span class="aia-code__comment">-- Repeat for Units Sold and Margin %</span></code></pre>
</div>


Notice the difference. The Previous Year logic exists in one function, and our YoY% function can reuse it. But we're still explicitly creating the measures that expose those calculations.

For four KPIs, that means four base measures and eight additional comparison measures. We can then use a field parameter or another selection mechanism to make the combinations available in the report.

<div class="aia-assessment-strip">
  <div class="aia-assessment-strip__identity">
    <span class="aia-assessment-strip__icon" aria-hidden="true">◇</span>
    <span>ARCHITECTURAL<br>ASSESSMENT</span>
  </div>

  <div class="aia-assessment-strip__item aia-assessment-strip__item--advantage">
    <div class="aia-assessment-strip__label">
      <span aria-hidden="true">↗</span>
      <strong>Advantage</strong>
    </div>
    <p>Shared calculations are defined centrally, can be composed from other functions, and are explicitly invoked wherever they're needed.</p>
  </div>

  <div class="aia-assessment-strip__item aia-assessment-strip__item--tradeoff">
    <div class="aia-assessment-strip__label">
      <span aria-hidden="true">↘</span>
      <strong>Trade-off</strong>
    </div>
    <p>A reusable function doesn't automatically create every KPI and comparison combination. In this implementation, we still maintain the calling measures and the reporting selection.</p>
  </div>
</div>





### Same Calculations, Different Structures

Before changing any requirements, we need to establish that both approaches are intended to produce the same results. Using Revenue as an example, the table below illustrates the expected output when both implementations are evaluated under identical date selections.

<div class="aia-comparison-table aia-comparison-table--validation">
  <div class="aia-comparison-table__intro">
    <div class="aia-comparison-table__intro-main">
      <span class="aia-comparison-table__eyebrow">01 / EXPECTED RESULTS</span>
      <span class="aia-comparison-table__intro-title">Same inputs. Same outputs.</span>
    </div>
    <span class="aia-comparison-table__context">Illustrative example</span>
  </div>

  <div class="aia-comparison-table__scroll">
    <table>
      <thead>
        <tr>
          <th scope="col">Comparison</th>
          <th scope="col">Calculation Group</th>
          <th scope="col">DAX UDF</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Revenue CY</th>
          <td>€1,200,000</td>
          <td>€1,200,000</td>
        </tr>
        <tr>
          <th scope="row">Revenue PY</th>
          <td>€1,000,000</td>
          <td>€1,000,000</td>
        </tr>
        <tr class="aia-comparison-table__highlight">
          <th scope="row">Revenue YoY%</th>
          <td>20.0%</td>
          <td>20.0%</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

In an actual model, we'd repeat this check for Cost, Units Sold, and Margin %, including different date selections and periods spanning multiple months. Only after confirming matching results should we compare the maintenance effort. For now, let's look at what each implementation requires us to maintain.

<div class="aia-comparison-table aia-comparison-table--structure">
  <div class="aia-comparison-table__intro">
    <div class="aia-comparison-table__intro-main">
      <span class="aia-comparison-table__eyebrow">02 / MODEL BASELINE</span>
      <span class="aia-comparison-table__intro-title">What we're maintaining</span>
    </div>
    <span class="aia-comparison-table__context">Initial implementation</span>
  </div>

  <div class="aia-comparison-table__scroll">
    <table>
      <thead>
        <tr>
          <th scope="col">Component</th>
          <th scope="col">Calculation Groups</th>
          <th scope="col">DAX UDFs</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Base measures</th>
          <td>4</td>
          <td>4</td>
        </tr>
        <tr>
          <th scope="row">Reusable definitions</th>
          <td>3 calculation items</td>
          <td>2 functions</td>
        </tr>
        <tr>
          <th scope="row">Additional comparison measures</th>
          <td>0</td>
          <td>8</td>
        </tr>
        <tr>
          <th scope="row">Report selection</th>
          <td>Calculation group</td>
          <td>Field parameter or equivalent</td>
        </tr>
        <tr>
          <th scope="row">Calculation application</th>
          <td>Selected measure</td>
          <td>Explicit function calls</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

These counts reflect the specific implementations we've built, including our decision to expose UDF comparisons through individual measures. They aren't universal requirements of DAX UDFs.

The difference is visible before we've changed a single requirement. Calculation groups keep the reporting model compact, while our UDF implementation makes the reusable logic explicit but requires additional calling measures. Neither tells us which approach will be easier to maintain. That only becomes clear when we start changing the rules.

<div class="aia-next-challenge">
  <div class="aia-next-challenge__header">
    <div class="aia-next-challenge__identity">
      <span class="aia-next-challenge__icon">↗</span>
      <span class="aia-next-challenge__label">THE NEXT CHALLENGE</span>
    </div>
    <span class="aia-next-challenge__topic">CHANGING REQUIREMENTS</span>
  </div>

  <div class="aia-next-challenge__body">
    <p>
      But what happens when the business changes the rules?
      <strong>Will both approaches remain equally easy to maintain?</strong>
    </p>
  </div>

  <span class="aia-next-challenge__watermark" aria-hidden="true">?</span>
</div>



### The Maintenance Test: Change, Extend, Add

Both implementations are in place. Now let's see what happens when the business comes back with three requests. First, change an existing comparison rule. Then, introduce Rolling 12 Months across every KPI. Finally, add another KPI that needs to support all our comparisons.

None of these requests is particularly unusual. The interesting question is **how much of our existing implementation needs to change each time.**

<div class="aia-test-heading">
  <div class="aia-test-heading__number">01</div>
  <div class="aia-test-heading__content">
    <div class="aia-test-heading__eyebrow">
      <span class="aia-test-heading__dot"></span>
      <span>MAINTENANCE TEST</span>
    </div>
    <h3 class="aia-test-heading__title">Test 1: Change the Previous Year Logic</h3>
  </div>
</div>

The business wants comparisons to include only completed months. For example, if we're in October 2026, Current Year should cover January through September 2026, while Previous Year should cover January through September 2025.

This changes more than the Previous Year calculation. We also need to ensure that Current Year and YoY% use the same reporting window. Otherwise, we could end up comparing nine months of one year against ten months of another.

For this example, we'll use calendar-year-to-date periods and anchor the cutoff to `TODAY()`. That means the reporting window follows the current date rather than a date selected in a slicer.

<div class="aia-approach-heading aia-approach-heading--cg">
  <span class="aia-approach-heading__accent"></span>
  <div class="aia-approach-heading__content">
    <span class="aia-approach-heading__eyebrow">APPROACH 01</span>
    <h4 class="aia-approach-heading__title">With Calculation Groups</h4>
  </div>
  <span class="aia-approach-heading__rule"></span>
</div>

We need to update all three calculation items. The underlying KPI measures remain unchanged. First, Current Year needs to stop at the last completed month:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Current Year · Calculation Item</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Current Year calculation item">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">VAR</span> LastCompletedMonth = <span class="aia-code__fn">EOMONTH</span>(<span class="aia-code__fn">TODAY</span>(), -1)
<span class="aia-code__kw">RETURN</span>
    <span class="aia-code__fn">CALCULATE</span>(
        <span class="aia-code__fn">SELECTEDMEASURE</span>(),
        <span class="aia-code__fn">DATESBETWEEN</span>(
            <span class="aia-code__str">'Date'</span>[Date],
            <span class="aia-code__fn">DATE</span>(<span class="aia-code__fn">YEAR</span>(LastCompletedMonth), 1, 1),
            LastCompletedMonth
        )
    )</code></pre>
</div>

Next, Previous Year uses the equivalent completed-month period from the year before:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Previous Year · Calculation Item</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Previous Year calculation item">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">VAR</span> LastCompletedMonth = <span class="aia-code__fn">EOMONTH</span>(<span class="aia-code__fn">TODAY</span>(), -1)
<span class="aia-code__kw">VAR</span> PYCutoff = <span class="aia-code__fn">EDATE</span>(LastCompletedMonth, -12)
<span class="aia-code__kw">RETURN</span>
    <span class="aia-code__fn">CALCULATE</span>(
        <span class="aia-code__fn">SELECTEDMEASURE</span>(),
        <span class="aia-code__fn">DATESBETWEEN</span>(
            <span class="aia-code__str">'Date'</span>[Date],
            <span class="aia-code__fn">DATE</span>(<span class="aia-code__fn">YEAR</span>(PYCutoff), 1, 1),
            PYCutoff
        )
    )</code></pre>
</div>

Finally, YoY% must evaluate both periods using the revised boundaries:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">YoY% · Calculation Item</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy revised YoY calculation item">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">VAR</span> Cutoff = <span class="aia-code__fn">EOMONTH</span>(<span class="aia-code__fn">TODAY</span>(), -1)
<span class="aia-code__kw">VAR</span> PYCutoff = <span class="aia-code__fn">EDATE</span>(Cutoff, -12)
<span class="aia-code__kw">VAR</span> CY =
    <span class="aia-code__fn">CALCULATE</span>(
        <span class="aia-code__fn">SELECTEDMEASURE</span>(),
        <span class="aia-code__fn">DATESBETWEEN</span>(
            <span class="aia-code__str">'Date'</span>[Date],
            <span class="aia-code__fn">DATE</span>(<span class="aia-code__fn">YEAR</span>(Cutoff), 1, 1),
            Cutoff
        )
    )
<span class="aia-code__kw">VAR</span> PY =
    <span class="aia-code__fn">CALCULATE</span>(
        <span class="aia-code__fn">SELECTEDMEASURE</span>(),
        <span class="aia-code__fn">DATESBETWEEN</span>(
            <span class="aia-code__str">'Date'</span>[Date],
            <span class="aia-code__fn">DATE</span>(<span class="aia-code__fn">YEAR</span>(PYCutoff), 1, 1),
            PYCutoff
        )
    )
<span class="aia-code__kw">RETURN</span>
    <span class="aia-code__fn">DIVIDE</span>(CY - PY, PY)</code></pre>
</div>

Three calculation items have changed, but the revised rules apply to all four KPIs without creating or modifying individual KPI measures.

<div class="aia-approach-heading aia-approach-heading--udf">
  <span class="aia-approach-heading__accent"></span>
  <div class="aia-approach-heading__content">
    <span class="aia-approach-heading__eyebrow">APPROACH 02</span>
    <h4 class="aia-approach-heading__title">With DAX UDFs</h4>
  </div>
  <span class="aia-approach-heading__rule"></span>
</div>

The UDF implementation needs the same completed-month logic. We can keep that logic reusable by introducing a `CurrentYear` function and updating `PreviousYear` and `YoYGrowth`.

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX UDF</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">CurrentYear · DAX UDF</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy CurrentYear DAX function">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">DEFINE</span>
    <span class="aia-code__kw">FUNCTION</span> CurrentYear =
        (MeasureExpr : <span class="aia-code__kw">MEASUREREF</span>) =&gt;
            <span class="aia-code__kw">VAR</span> Cutoff = <span class="aia-code__fn">EOMONTH</span>(<span class="aia-code__fn">TODAY</span>(), -1)
            <span class="aia-code__kw">RETURN</span>
                <span class="aia-code__fn">CALCULATE</span>(
                    MeasureExpr,
                    <span class="aia-code__fn">DATESBETWEEN</span>(
                        <span class="aia-code__str">'Date'</span>[Date],
                        <span class="aia-code__fn">DATE</span>(<span class="aia-code__fn">YEAR</span>(Cutoff), 1, 1),
                        Cutoff
                    )
                )</code></pre>
</div>

We also revise `PreviousYear` to use the equivalent completed-month window:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX UDF</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">PreviousYear · DAX UDF</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy revised PreviousYear DAX function">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">DEFINE</span>
    <span class="aia-code__kw">FUNCTION</span> PreviousYear =
        (MeasureExpr : <span class="aia-code__kw">MEASUREREF</span>) =&gt;
            <span class="aia-code__kw">VAR</span> Cutoff = <span class="aia-code__fn">EOMONTH</span>(<span class="aia-code__fn">TODAY</span>(), -1)
            <span class="aia-code__kw">VAR</span> PYCutoff = <span class="aia-code__fn">EDATE</span>(Cutoff, -12)
            <span class="aia-code__kw">RETURN</span>
                <span class="aia-code__fn">CALCULATE</span>(
                    MeasureExpr,
                    <span class="aia-code__fn">DATESBETWEEN</span>(
                        <span class="aia-code__str">'Date'</span>[Date],
                        <span class="aia-code__fn">DATE</span>(<span class="aia-code__fn">YEAR</span>(PYCutoff), 1, 1),
                        PYCutoff
                    )
                )</code></pre>
</div>

Now `YoYGrowth` can reuse both functions rather than maintaining its own date-window expressions:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX UDF</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">YoYGrowth · DAX UDF</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy revised YoYGrowth DAX function">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">DEFINE</span>
    <span class="aia-code__kw">FUNCTION</span> YoYGrowth =
        (MeasureExpr : <span class="aia-code__kw">MEASUREREF</span>) =&gt;
            <span class="aia-code__kw">VAR</span> CY = <span class="aia-code__fn">CurrentYear</span>(MeasureExpr)
            <span class="aia-code__kw">VAR</span> PY = <span class="aia-code__fn">PreviousYear</span>(MeasureExpr)
            <span class="aia-code__kw">RETURN</span>
                <span class="aia-code__fn">DIVIDE</span>(CY - PY, PY)</code></pre>
</div>

The comparison measures that already call `PreviousYear` and `YoYGrowth` can remain unchanged. Their definitions now use the revised functions.

However, if we want Current Year to appear as a separate completed-month comparison in the report, we must also expose `CurrentYear` through calling measures and update the report selection. That adds four more measures in our implementation.

<div class="aia-test-finding">
  <div class="aia-test-finding__header">
    <span class="aia-test-finding__icon">✓</span>
    <span class="aia-test-finding__label">TEST 01 · THE FINDING</span>
    <span class="aia-test-finding__rule"></span>
  </div>
  <p>
    Both approaches can apply the revised comparison logic across all four KPIs without rewriting the underlying measures.
  </p>
  <p>
    In our calculation-group implementation, three existing calculation items change. In the UDF implementation, we add one function, revise two existing functions, and need additional calling measures if Current Year is exposed separately.
  </p>
  <p class="aia-test-finding__lesson">
    The important lesson is that <strong>centralizing calculations doesn't automatically centralize every rule that depends on them</strong>. How those calculations reference one another matters just as much.
  </p>
</div>

<div class="aia-test-heading">
  <div class="aia-test-heading__number">02</div>
  <div class="aia-test-heading__content">
    <div class="aia-test-heading__eyebrow">
      <span class="aia-test-heading__dot"></span>
      <span>MAINTENANCE TEST</span>
    </div>
    <h3 class="aia-test-heading__title">Test 2: Add Rolling 12 Months</h3>
  </div>
</div>

Now the business wants another comparison: Rolling 12 Months. This time, we're introducing a new calculation rather than changing an existing one. It needs to become available across all four KPIs.

We'll anchor the rolling window to the latest date in the current filter context, so this comparison remains independent of the completed-month cutoff introduced in Test 1.

<div class="aia-approach-heading aia-approach-heading--cg">
  <span class="aia-approach-heading__accent"></span>
  <div class="aia-approach-heading__content">
    <span class="aia-approach-heading__eyebrow">APPROACH 01</span>
    <h4 class="aia-approach-heading__title">With Calculation Groups</h4>
  </div>
  <span class="aia-approach-heading__rule"></span>
</div>

We add one calculation item to our existing Time Comparison group:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Rolling 12 Months · Calculation Item</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Rolling 12 Months calculation item">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__fn">CALCULATE</span>(
    <span class="aia-code__fn">SELECTEDMEASURE</span>(),
    <span class="aia-code__fn">DATESINPERIOD</span>(
        <span class="aia-code__str">'Date'</span>[Date],
        <span class="aia-code__fn">MAX</span>(<span class="aia-code__str">'Date'</span>[Date]),
        -12,
        <span class="aia-code__kw">MONTH</span>
    )
)</code></pre>
</div>

Once added, Rolling 12 Months becomes available alongside Current Year, Previous Year, and YoY% in our calculation-group selection. No separate Rolling 12 Months measures are needed for Revenue, Cost, Units Sold, or Margin %.

<div class="aia-approach-heading aia-approach-heading--udf">
  <span class="aia-approach-heading__accent"></span>
  <div class="aia-approach-heading__content">
    <span class="aia-approach-heading__eyebrow">APPROACH 02</span>
    <h4 class="aia-approach-heading__title">With DAX UDFs</h4>
  </div>
  <span class="aia-approach-heading__rule"></span>
</div>

We create a reusable function with the same calculation:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX UDF</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Rolling12Months · DAX UDF</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Rolling 12 Months DAX UDF">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">DEFINE</span>
    <span class="aia-code__kw">FUNCTION</span> Rolling12Months =
        (MeasureExpr : <span class="aia-code__kw">MEASUREREF</span>) =&gt;
            <span class="aia-code__fn">CALCULATE</span>(
                MeasureExpr,
                <span class="aia-code__fn">DATESINPERIOD</span>(
                    <span class="aia-code__str">'Date'</span>[Date],
                    <span class="aia-code__fn">MAX</span>(<span class="aia-code__str">'Date'</span>[Date]),
                    -12,
                    <span class="aia-code__kw">MONTH</span>
                )
            )</code></pre>
</div>

The calculation itself is still defined once. But in our explicit-measure implementation, we also need calling measures to expose Rolling 12 Months for each KPI:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Calling Rolling12Months · KPI Measures</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Rolling 12 Months KPI measures">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Revenue R12M = <span class="aia-code__fn">Rolling12Months</span>([Revenue])
Cost R12M = <span class="aia-code__fn">Rolling12Months</span>([Cost])
Units Sold R12M = <span class="aia-code__fn">Rolling12Months</span>([Units Sold])
Margin % R12M = <span class="aia-code__fn">Rolling12Months</span>([Margin %])</code></pre>
</div>

We then add these measures to the report's selection mechanism.

One detail matters for Margin %. The rolling calculation should evaluate the underlying margin measure over the full period, rather than adding or averaging monthly percentages. This works when the base measure calculates Margin % from the relevant aggregated values.

<div class="aia-test-finding">
  <div class="aia-test-finding__header">
    <span class="aia-test-finding__icon">✓</span>
    <span class="aia-test-finding__label">TEST 02 · THE FINDING</span>
    <span class="aia-test-finding__rule"></span>
  </div>
  <p>
    Calculation groups make this extension straightforward: one new calculation item works across the existing KPIs.
  </p>
  <p>
    UDFs also centralize the calculation, but our implementation needs one function, four calling measures, and an update to the reporting selection.
  </p>
  <p>
    Scale that to forty KPIs. The Rolling 12 Months logic is still written once in either approach, but the UDF version would require forty additional calling measures under this design.
  </p>
  <p class="aia-test-finding__lesson">
    That's the difference between <strong>reusing a calculation</strong> and <strong>making it available across an entire reporting model</strong>.
  </p>
</div>

<div class="aia-test-heading">
  <div class="aia-test-heading__number">03</div>
  <div class="aia-test-heading__content">
    <div class="aia-test-heading__eyebrow">
      <span class="aia-test-heading__dot"></span>
      <span>MAINTENANCE TEST</span>
    </div>
    <h3 class="aia-test-heading__title">Test 3: Add Another KPI</h3>
  </div>
</div>

Let's reverse the situation. Instead of introducing another comparison, the business adds a fifth KPI: Gross Profit.

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Gross Profit · Base Measure</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Gross Profit base measure">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Gross Profit = [Revenue] - [Cost]</code></pre>
</div>

Gross Profit needs to support Current Year, Previous Year, YoY%, and Rolling 12 Months.

<div class="aia-approach-heading aia-approach-heading--cg">
  <span class="aia-approach-heading__accent"></span>
  <div class="aia-approach-heading__content">
    <span class="aia-approach-heading__eyebrow">APPROACH 01</span>
    <h4 class="aia-approach-heading__title">With Calculation Groups</h4>
  </div>
  <span class="aia-approach-heading__rule"></span>
</div>

Once we create the base measure, all four existing calculation items can apply to it. We don't need additional time-intelligence DAX. We only need to make Gross Profit available in the relevant report visuals or KPI selection.

<div class="aia-approach-heading aia-approach-heading--udf">
  <span class="aia-approach-heading__accent"></span>
  <div class="aia-approach-heading__content">
    <span class="aia-approach-heading__eyebrow">APPROACH 02</span>
    <h4 class="aia-approach-heading__title">With DAX UDFs</h4>
  </div>
  <span class="aia-approach-heading__rule"></span>
</div>

Our functions are already available, so there's no reason to change them. We create the comparison measures that call those functions:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Gross Profit · Comparison Measures</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Gross Profit comparison measures">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Gross Profit CY = <span class="aia-code__fn">CurrentYear</span>([Gross Profit])
Gross Profit PY = <span class="aia-code__fn">PreviousYear</span>([Gross Profit])
Gross Profit YoY% = <span class="aia-code__fn">YoYGrowth</span>([Gross Profit])
Gross Profit R12M = <span class="aia-code__fn">Rolling12Months</span>([Gross Profit])</code></pre>
</div>

We also expose the new measures through the report's selection mechanism.

<div class="aia-test-finding">
  <div class="aia-test-finding__header">
    <span class="aia-test-finding__icon">✓</span>
    <span class="aia-test-finding__label">TEST 03 · THE FINDING</span>
    <span class="aia-test-finding__rule"></span>
  </div>
  <p>
    Adding another KPI is manageable in both approaches. The calculation-group version needs only the new base measure and its inclusion in the report selection.
  </p>
  <p>
    The UDF version reuses the existing functions, but our explicit-measure design requires four additional comparison measures for Gross Profit.
  </p>
  <p class="aia-test-finding__lesson">
    The more KPIs and comparisons we introduce, the more noticeable the difference becomes. <strong>Reusable logic doesn't necessarily mean fewer model objects to maintain.</strong>
  </p>
</div>



### What Changed Across the Three Tests?

Three requests, two implementations. Here's what we actually had to change.

<div class="aia-comparison-table aia-comparison-table--structure aia-comparison-table--maintenance">
  <div class="aia-comparison-table__scroll">
    <table>
      <thead>
        <tr>
          <th>Maintenance test</th>
          <th>Calculation Groups</th>
          <th>DAX UDFs</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Revise completed-month comparison</td>
          <td>Update 3 calculation items (CY, PY, YoY%)</td>
          <td>Add 1 function, update 2 functions + add 4 CY measures</td>
        </tr>
        <tr>
          <td>Add Rolling 12 Months</td>
          <td>Add 1 calculation item</td>
          <td>Add 1 function + 4 calling measures</td>
        </tr>
        <tr>
          <td>Add Gross Profit</td>
          <td>Add 1 base measure</td>
          <td>Add 1 base measure + 4 calling measures</td>
        </tr>
        <tr>
          <td>Reporting updates</td>
          <td>Expose new KPI where needed</td>
          <td>Extend KPI/comparison selection</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

These counts reflect our chosen implementations, not fixed limitations of either feature. We could structure the functions differently, automate measure creation, or combine both approaches.

But the three tests reveal something worth paying attention to: **reusing calculation logic and reducing the number of objects we maintain are two different things.**

Calculation groups make it easier to apply the same transformation across many measures. Adding another comparison or KPI doesn't necessarily mean adding more measures.

UDFs give us a different kind of flexibility. We can define reusable calculations, compose functions, and control exactly where that logic is applied. The trade-off in our implementation is the additional measures needed to expose those calculations. And that distinction becomes more important as the model grows from four KPIs to forty.

<div class="aia-next-challenge">
  <div class="aia-next-challenge__header">
    <div class="aia-next-challenge__identity">
      <span class="aia-next-challenge__icon">↗</span>
      <span class="aia-next-challenge__label">THE NEXT CHALLENGE</span>
    </div>
    <span class="aia-next-challenge__topic">KPI EXCEPTIONS</span>
  </div>
  <div class="aia-next-challenge__body">
    <p>
      But so far, we've assumed every KPI follows the same rules.
      <strong>What happens when one of those forty KPIs needs a different calculation from the rest?</strong>
    </p>
  </div>
  <span class="aia-next-challenge__watermark" aria-hidden="true">?</span>
</div>




### When One Rule Doesn't Fit Every Measure

So far, we've assumed every KPI can use the same comparison logic. But that's not always how business reporting works.

Take Margin % from our model. For Revenue and Cost, YoY% tells us how much the value has grown or declined relative to the previous year. For Margin %, however, the business might want to see the change in **percentage points** instead.

<div class="aia-margin-strip">
  <div class="aia-margin-strip__cell aia-margin-strip__source">
    <span class="aia-margin-strip__label">MARGIN CHANGE</span>
    <strong class="aia-margin-strip__value">30% → 35%</strong>
    <span class="aia-margin-strip__detail">Same starting values</span>
  </div>
  <div class="aia-margin-strip__cell">
    <span class="aia-margin-strip__label">RELATIVE GROWTH</span>
    <strong class="aia-margin-strip__value">16.7%</strong>
    <span class="aia-margin-strip__detail">(35% − 30%) / 30%</span>
  </div>
  <div class="aia-margin-strip__cell aia-margin-strip__highlight">
    <span class="aia-margin-strip__label">PERCENTAGE-POINT CHANGE</span>
    <strong class="aia-margin-strip__value">+5 pp</strong>
    <span class="aia-margin-strip__detail">35% − 30%</span>
  </div>
</div>

Both are mathematically correct, but they tell different stories. Our existing YoY% calculation returns the first. The business expects the second.

### How Do We Handle the Exception?

<div class="aia-approach-heading aia-approach-heading--cg">
  <span class="aia-approach-heading__accent"></span>
  <div class="aia-approach-heading__content">
    <span class="aia-approach-heading__eyebrow">APPROACH 01</span>
    <h4 class="aia-approach-heading__title">With Calculation Groups</h4>
  </div>
  <span class="aia-approach-heading__rule"></span>
</div>

We can modify the existing YoY% calculation item to recognize Margin % and apply a different calculation. The completed-month comparison logic from Test 1 stays the same; only the way we calculate the difference changes.

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">YoY% · Margin % Exception</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy YoY calculation item with Margin exception">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__comment">-- Use the completed-month comparison window</span>
<span class="aia-code__kw">VAR</span> Cutoff = <span class="aia-code__fn">EOMONTH</span>(<span class="aia-code__fn">TODAY</span>(), -1)
<span class="aia-code__kw">VAR</span> PYCutoff = <span class="aia-code__fn">EDATE</span>(Cutoff, -12)
<span class="aia-code__kw">VAR</span> CY =
    <span class="aia-code__fn">CALCULATE</span>(
        <span class="aia-code__fn">SELECTEDMEASURE</span>(),
        <span class="aia-code__fn">DATESBETWEEN</span>(
            <span class="aia-code__str">'Date'</span>[Date],
            <span class="aia-code__fn">DATE</span>(<span class="aia-code__fn">YEAR</span>(Cutoff), 1, 1),
            Cutoff
        )
    )
<span class="aia-code__kw">VAR</span> PY =
    <span class="aia-code__fn">CALCULATE</span>(
        <span class="aia-code__fn">SELECTEDMEASURE</span>(),
        <span class="aia-code__fn">DATESBETWEEN</span>(
            <span class="aia-code__str">'Date'</span>[Date],
            <span class="aia-code__fn">DATE</span>(<span class="aia-code__fn">YEAR</span>(PYCutoff), 1, 1),
            PYCutoff
        )
    )
<span class="aia-code__kw">RETURN</span>
    <span class="aia-code__fn">IF</span>(
        <span class="aia-code__fn">ISSELECTEDMEASURE</span>([Margin %]),
        CY - PY,
        <span class="aia-code__fn">DIVIDE</span>(CY - PY, PY)
    )</code></pre>
</div>

The exception stays within the calculation group, so our existing report selection continues to work. When Margin % is selected, the YoY% item returns a percentage-point difference. For other KPIs, it returns relative growth.

But we've introduced something new: our shared YoY% calculation now needs to know which measure it's evaluating.

One exception is manageable. With forty KPIs, several exceptions could turn a reusable calculation item into a growing collection of measure-specific conditions.

<div class="aia-approach-heading aia-approach-heading--udf">
  <span class="aia-approach-heading__accent"></span>
  <div class="aia-approach-heading__content">
    <span class="aia-approach-heading__eyebrow">APPROACH 02</span>
    <h4 class="aia-approach-heading__title">With DAX UDFs</h4>
  </div>
  <span class="aia-approach-heading__rule"></span>
</div>

Instead of changing our existing `YoYGrowth` function, we can introduce a separate function for percentage-point differences.

And because we already created `CurrentYear` and `PreviousYear` in Test 1, we don't need to write the completed-month logic again.

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX UDF</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">PercentagePointChange · DAX UDF</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy PercentagePointChange DAX UDF">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">DEFINE</span>
    <span class="aia-code__kw">FUNCTION</span> PercentagePointChange =
        (MeasureExpr : <span class="aia-code__kw">MEASUREREF</span>) =&gt;
            <span class="aia-code__comment">-- Reuse the completed-month period functions</span>
            <span class="aia-code__kw">VAR</span> CY = <span class="aia-code__fn">CurrentYear</span>(MeasureExpr)
            <span class="aia-code__kw">VAR</span> PY = <span class="aia-code__fn">PreviousYear</span>(MeasureExpr)
            <span class="aia-code__kw">RETURN</span>
                CY - PY</code></pre>
</div>

Then we create a calling measure specifically for Margin %:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Margin PP Change · Calling Measure</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)" aria-label="Copy Margin PP Change measure">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="13" height="13" rx="2"></rect>
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0 2 2h3"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Margin PP Change =
    <span class="aia-code__fn">PercentagePointChange</span>([Margin %])</code></pre>
</div>

Our existing `YoYGrowth` function remains unchanged and can continue supporting Revenue, Cost, and Units Sold. But there's one additional step: **the report needs to use `Margin PP Change` instead of `Margin YoY%` wherever the business expects percentage-point movement.**

If we're using a field parameter, we'd replace the relevant measure reference and update its label. Otherwise, users could end up seeing two different interpretations of Margin % growth without knowing which one they're looking at.

This is where explicit function calls can be useful. We decide which calculation belongs to which KPI, rather than placing every exception inside a shared transformation. Neither approach eliminates the exception. The difference is where we maintain it.

### What About Formatting?

There's another practical detail we shouldn't overlook: the calculation might be correct while its presentation is misleading.

Revenue should normally display as currency, Units Sold as a whole number, and Margin % as a percentage. But comparison results introduce another layer of formatting.

For example, when Margin % moves from 30% to 35%, the DAX calculation returns `0.05`. That's a **+5 percentage-point change**, not 5% relative growth.

With calculation groups, we can use a conditional format string expression to handle the Margin % exception. With UDF-based measures, we can apply the appropriate format to the calling measure.

A format such as `+0.0 "pp";-0.0 "pp";0.0 "pp"` needs the decimal result multiplied by 100 before display, so the stored value `0.05` appears as `+5.0 pp`. If we want to keep the calculation result as `0.05`, we can instead use a percentage-scaled format such as `+0.0% "pp";-0.0% "pp";0.0% "pp"`, which displays `+5.0% pp` and is less natural. A dedicated display measure or a carefully designed dynamic format is preferable when we need the exact `+5.0 pp` label.

I'd also make the distinction visible in the report itself. **Margin Change (pp)** communicates the business meaning much more clearly than another generic YoY% heading.

The bigger question isn't whether either feature can handle exceptions. Both can. It's how much complexity we're willing to introduce into shared logic before a different design becomes easier to maintain.



### What Does This Tell Us?

Both approaches handled the Margin % exception without rewriting the underlying time-intelligence logic. But they handled it in different places.

With calculation groups, we introduced measure-specific behavior inside an existing calculation item. The reporting structure stayed intact, but the shared logic became more conditional.

With UDFs, we created a separate function using our existing period calculations. The shared YoY% function stayed unchanged, but we needed another calling measure and a reporting update.

The question isn't simply which approach handles exceptions better. It's **where we want that complexity to live**. A few exceptions may be easy to manage within a calculation group. As exceptions grow, explicitly defined functions and measures might become easier to follow.

<div class="aia-next-challenge">
  <div class="aia-next-challenge__header">
    <div class="aia-next-challenge__identity">
      <span class="aia-next-challenge__icon">↗</span>
      <span class="aia-next-challenge__label">THE NEXT QUESTION</span>
    </div>
    <span class="aia-next-challenge__topic">MAINTENANCE EFFORT</span>
  </div>
  <div class="aia-next-challenge__body">
    <p>
      We've changed the rules, extended the model, added another KPI, and handled an exception.
      <strong>So what have we actually saved in maintenance effort?</strong>
    </p>
  </div>
  <span class="aia-next-challenge__watermark" aria-hidden="true">?</span>
</div>

### What Did We Actually Save?

We started with four KPIs and three comparisons. Since then, we've changed the reporting period, introduced Rolling 12 Months, added Gross Profit, and handled a Margin % exception.

Here's what those changes required in our two implementations.

<div class="aia-comparison-table aia-comparison-table--structure aia-comparison-table--maintenance">
  <div class="aia-comparison-table__scroll">
    <table>
      <thead>
        <tr>
          <th>What changed</th>
          <th>Calculation Groups</th>
          <th>DAX UDFs</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Completed-month comparison</td>
          <td>3 calculation items modified (CY, PY, YoY%)</td>
          <td>1 function added, 2 modified + 4 CY measures added</td>
        </tr>
        <tr>
          <td>Rolling 12 Months</td>
          <td>1 calculation item added</td>
          <td>1 function + 4 calling measures added</td>
        </tr>
        <tr>
          <td>Gross Profit KPI</td>
          <td>1 base measure added</td>
          <td>1 base measure + 4 comparison measures added</td>
        </tr>
        <tr>
          <td>Margin % exception</td>
          <td>Existing YoY% item modified + conditional formatting</td>
          <td>1 specialized function + 1 calling measure added</td>
        </tr>
        <tr>
          <td>Reporting setup</td>
          <td>Expose Gross Profit; clarify Margin % label</td>
          <td>Extend measure selection; replace Margin YoY% where needed</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

These counts are specific to the implementations we've chosen. They aren't a measure of execution performance, and they don't tell us how long each change would take in a real project. What they do show is **where the maintenance effort accumulates**.

When we changed the completed-month rule, neither approach was a single-line fix. The calculation group needed changes to three items, while the UDF version needed changes to its reusable functions and additional measures to expose Current Year.

When we added Rolling 12 Months, the difference became clearer. One calculation item made the new comparison available across all existing KPIs. The UDF version reused one function but still needed a calling measure for each KPI.

The Margin % exception revealed another trade-off. Calculation groups preserved the existing selection structure but introduced a measure-specific condition. UDFs kept the exception separate, at the cost of another function and measure.

For me, the most useful distinction is this: **reducing duplicated DAX and reducing the number of objects we maintain are two different achievements.**

UDFs can help us centralize and compose reusable business logic. Calculation groups can help us apply shared transformations across many measures without creating individual comparison measures for every combination. Neither automatically guarantees a simpler model.

And that's where the forty-KPI scenario becomes interesting. The number of calculations isn't the only thing that grows. So do the exceptions, dependencies, reporting selections, and decisions about where each rule belongs.

Rather than asking which feature replaces the other, I'd look at three things: **what needs to be reused, what changes most often, and how many exceptions the model is likely to accumulate.**

<div class="aia-next-challenge">
  <div class="aia-next-challenge__header">
    <div class="aia-next-challenge__identity">
      <span class="aia-next-challenge__icon">↗</span>
      <span class="aia-next-challenge__label">THE NEXT QUESTION</span>
    </div>
    <span class="aia-next-challenge__topic">COMBINING APPROACHES</span>
  </div>
  <div class="aia-next-challenge__body">
    <p>
      If calculation groups and UDFs solve different maintenance problems,
      <strong>why would we need to choose only one?</strong>
    </p>
  </div>
  <span class="aia-next-challenge__watermark" aria-hidden="true">?</span>
</div>

---

### Closing Thoughts

Nothing, really. And that's probably what I find most interesting about this experiment.

Over the years, I've become a lot more careful about introducing reusable logic into a Power BI model. Earlier, I would have considered removing duplicated DAX a clear improvement. These days, I find myself asking a different question: will someone, including me six months later, actually find this easier to understand and change?

That's why I wouldn't rush to replace calculation groups with UDFs, or use calculation groups everywhere simply because they're convenient. I can see a place for both. Calculation groups make sense when I want consistent transformations across many measures, while UDFs give me another way to reuse logic more deliberately.

If there's one thing experience has changed about how I approach DAX, it's that **I care less about how clever the implementation looks and more about how easily I can come back and change it.**
