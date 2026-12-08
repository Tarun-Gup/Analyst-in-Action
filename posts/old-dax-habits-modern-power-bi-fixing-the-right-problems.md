---
title: "One Model, Three Refactors: Did We Actually Simplify the DAX?"
layout: post.njk
date: 2026-11-13
description: "We've all tried to make our DAX cleaner. But what if the changes that look like improvements aren't actually making our models any easier to maintain?"
featuredImage: /assets/images/old-dax-habits-modern-power-bi-fixing-the-right-problems/cover.jpg
series: investigation
quickTake:
  - label: "The question"
    text: "Did three refactors of a working model actually make the DAX easier to maintain?"
  - label: "What matters"
    text: "Whether a change request becomes easier, not whether the code looks cleaner."
  - label: "My take"
    text: "The strongest refactor removes something the model never needed."
tags:
  - posts
  - DAX
  - Power BI
  - Data Modeling
  - Architecture
  - Best Practices
---


How often do we revisit a Power BI model when everything is already working? Probably not very often. The numbers are correct, the reports run, and something more urgent always comes up. But over time, small implementation decisions can add up. A few repeated calculations, unnecessary dependencies, or workarounds that made sense at the time can make even a relatively simple model difficult to maintain.

That got me thinking: **what actually makes a refactor successful?** Is it fewer lines of DAX, a cleaner semantic model, or something we only discover when the next change request arrives? For this week's experiment, I'm revisiting a working retail model and challenging three implementation decisions to see what deserves changing, what should stay, and whether we're genuinely reducing complexity or just moving it elsewhere.

<div class="blog-toc">
  <h2>In this blog</h2>

  <ul>
    <li data-h="2">Using AI to investigate a Power BI model before rewriting DAX</li>
    <li data-h="3">Deciding what belongs in SQL, what stays in DAX, and when to reuse logic</li>
    <li data-h="4">Why matching totals aren't enough to validate a refactor</li>
    <li data-h="5">Making future changes easier through ownership, dependencies, and testing</li>
    <li data-h="6">Which refactoring decisions are actually worth implementing?</li>
  </ul>
</div>

---

## The Setup: Everything Works, So What's the Problem?

Let's start with a fictional retail business selling electronics, furniture, and accessories. Our Power BI model has four tables: **Sales, Products, Customers, and Date**. It supports revenue reporting, product performance, and comparisons across different reporting periods.

Nothing is broken. The numbers reconcile, and the reports work as expected. But here's how some of the calculations are currently implemented:


<table class="aia-implementation-table">
  <thead>
    <tr>
      <th>Area</th>
      <th>Current implementation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Net Sales</td>
      <td>A <code>SUMX</code> measure calculates revenue after discounts and returns</td>
    </tr>
    <tr>
      <td>Time intelligence</td>
      <td>Separate DAX measures handle MTD, YTD, rolling 12 months, and previous-year comparisons</td>
    </tr>
    <tr>
      <td>Measure reuse</td>
      <td>Similar time-intelligence calculations are repeated across Sales, Quantity, and Orders</td>
    </tr>
  </tbody>
</table>


Now imagine the business is expanding its reporting. Another analytical product needs the same Net Revenue definition, a new dashboard requires additional time comparisons, and the team needs to maintain an increasing number of measures.

The existing approach still works, but three questions start to emerge:


<div class="aia-question-panel">
  <div class="aia-question-panel__label">
    Three questions to investigate
  </div>

  <div class="aia-question-panel__items">

    <div class="aia-question-panel__entry">
      <span class="aia-question-panel__index">01</span>
      <div class="aia-question-panel__rule"></div>
      <p>Should Net Revenue remain a calculation inside this semantic model?</p>
    </div>

    <div class="aia-question-panel__entry">
      <span class="aia-question-panel__index">02</span>
      <div class="aia-question-panel__rule"></div>
      <p>Which calculations genuinely need DAX's flexibility?</p>
    </div>

    <div class="aia-question-panel__entry">
      <span class="aia-question-panel__index">03</span>
      <div class="aia-question-panel__rule"></div>
      <p>Are separate measures still the easiest way to maintain repeated reporting logic?</p>
    </div>

  </div>
</div>


**We don't have a performance problem or incorrect numbers to fix. We have implementation decisions worth questioning before the model becomes harder to maintain. But how do we know which ones actually need changing?**

## Before Refactoring, Let's Investigate

The usual approach is familiar: copy a few DAX measures into AI and ask it to optimise them. We might get a shorter expression, but we've already assumed that rewriting DAX is the right solution.



<div class="aia-thinking-shift">
  <div class="aia-thinking-shift__header">
    A different starting point
  </div>

  <div class="aia-thinking-shift__content">
    <div class="aia-thinking-shift__column aia-thinking-shift__column--old">
      <span class="aia-thinking-shift__label">The assumption</span>
      <p>We've already assumed that rewriting DAX is the right solution.</p>
    </div>

    <div class="aia-thinking-shift__column aia-thinking-shift__column--new">
      <span class="aia-thinking-shift__label">The question</span>
      <p>What if we gave AI the model context first and asked it to investigate before recommending changes?</p>
    </div>
  </div>
</div>

We don't need to inspect the entire model. Let's focus on Net Sales, the existing time-intelligence calculations, and their dependencies.

**First, collect the model context in Power BI:**


<div class="aia-model-investigation">

  <!-- STEP 01: GET DEFINITIONS -->
  <div class="aia-model-investigation__step">

    <div class="aia-model-investigation__rail">
      <span class="aia-model-investigation__number">01</span>
    </div>

    <div class="aia-model-investigation__body">
      <p>
        <strong>Get the definitions.</strong>
        Open Power BI Desktop's TMDL View and drag the relevant
        tables into the editor to inspect their measures,
        calculated columns, and metadata. With a PBIP project
        saved in TMDL format, we can also inspect the files
        under <code>definition/tables</code>.
      </p>
    </div>

  </div>

  <!-- STEP 02: CHECK RELATIONSHIPS -->
  <div class="aia-model-investigation__step">

    <div class="aia-model-investigation__rail">
      <span class="aia-model-investigation__number">02</span>
    </div>

    <div class="aia-model-investigation__body">
      <p>
        <strong>Check the relationships.</strong>
        Open Model View and examine how Sales, Products,
        Customers, and Date are connected. Note the active
        relationships, cardinality, and filter directions.
      </p>
    </div>

  </div>

  <!-- STEP 03: TRACE DEPENDENCIES -->
  <div class="aia-model-investigation__step">

    <div class="aia-model-investigation__rail">
      <span class="aia-model-investigation__number">03</span>
    </div>

    <div class="aia-model-investigation__body">

      <p>
        <strong>Trace dependencies.</strong>
        In DAX Query View, run:
      </p>

      <!-- DAX CODE EDITOR -->
      <div class="aia-code">

        <div class="aia-code__header">

          <div class="aia-code__meta">
            <span class="aia-code__indicator"></span>
            <span class="aia-code__language">DAX QUERY</span>
            <span class="aia-code__separator"></span>
            <span class="aia-code__filename">Model dependencies</span>
          </div>

          <button
            type="button"
            class="aia-code__copy"
            onclick="copyAiaCode(this)">
            <span class="aia-code__copy-label">Copy</span>
          </button>

        </div>

        <pre class="aia-code__pre"><code>EVALUATE
INFO.CALCDEPENDENCY()</code></pre>

      </div>
      <!-- END DAX CODE EDITOR -->

    </div>

  </div>

</div>


This identifies dependencies within the semantic model, although it won't reveal every duplicated business rule or external consumer.

**Next, give AI access to that context. There are two practical ways to start:**


<div class="aia-context-paths">
  <div class="aia-context-paths__layout">

    <!-- OPTION A: WITHOUT MCP -->
    <div class="aia-context-paths__option aia-context-paths__option--manual">

      <span class="aia-context-paths__eyebrow">
        Option A
      </span>

      <h3 class="aia-context-paths__heading">
        Without MCP
      </h3>

      <p>
        Create a small investigation package containing the
        relevant TMDL definitions, relationship details,
        and dependency query results.
      </p>

      <p>
        Attach the files or paste their contents into an AI
        conversation. The important difference is that we're
        supplying the definitions and dependencies together,
        rather than isolated DAX expressions.
      </p>

    </div>

    <!-- OPTION B: MODEL-AWARE ASSISTANT -->
    <div class="aia-context-paths__option aia-context-paths__option--connected">

      <span class="aia-context-paths__eyebrow">
        Option B
      </span>

      <h3 class="aia-context-paths__heading">
        With a model-aware assistant
      </h3>

      <p>
        For a more integrated approach, we can use Microsoft's
        <a href="https://github.com/microsoft/powerbi-modeling-mcp"
           target="_blank"
           rel="noopener noreferrer">Power BI Modeling MCP Server</a>
        with VS Code and GitHub Copilot.
      </p>

      <ol class="aia-context-paths__steps">
        <li>
          Install the Power BI Modeling MCP extension in VS Code
          and ensure GitHub Copilot Chat is available.
        </li>
        <li>
          Open the retail model in Power BI Desktop.
        </li>
        <li>
          In VS Code, open Copilot Chat in Agent mode and
          connect to the open Power BI Desktop model
          using the MCP tools.
        </li>
        <li>
          Verify the connection by asking the assistant
          to list the model's tables and measures.
        </li>
      </ol>

      <p>
        Once connected, the assistant can inspect model
        definitions, relationships, and dependencies through
        the available tools, rather than relying on manually
        copied snippets. For this investigation, keep the
        interaction read-only.
      </p>

    </div>

  </div>
</div>


**Now we can investigate before rewriting.** I'd start with this request:

<div class="aia-ai-prompt">

  <div class="aia-ai-prompt__top">
    <span class="aia-ai-prompt__identity">
      <span class="aia-ai-prompt__sparkle">✦</span>
      AI investigation prompt
    </span>

    <span class="aia-ai-prompt__status">
      Read-only
    </span>
  </div>

  <p class="aia-ai-prompt__text">
    Inspect Net Sales and the time-intelligence measures.
    Identify repeated calculations, existing reuse mechanisms,
    and dependencies. Show the supporting definitions and
    distinguish what the model proves from what requires
    business or upstream data context. Don't modify anything.
  </p>

  <div class="aia-ai-prompt__bottom">
    <span class="aia-ai-prompt__context">
      <span aria-hidden="true">⌁</span>
      Model context required
    </span>

    <div class="aia-ai-prompt__actions">
      <button
        type="button"
        class="aia-ai-prompt__copy"
        onclick="copyAiaPrompt(this)"
        aria-label="Copy AI investigation prompt">
        <span aria-hidden="true">⧉</span>
        <span class="aia-ai-prompt__copy-label">Copy prompt</span>
      </button>

      <span class="aia-ai-prompt__send" aria-hidden="true">↑</span>
    </div>
  </div>

</div>


For our retail model, this gives us three areas to examine: whether Net Revenue should become a shared definition, which time-intelligence calculations need to remain dynamic, and whether repeated measures justify another reuse mechanism.

**We've changed the starting point from “Can AI write better DAX?” to “Do we need to change this DAX at all?”**

## Three Refactors, Three Different Decisions

We've inspected the model and identified three areas worth questioning. But reducing DAX isn't the objective. We need to decide which calculations belong in the data platform, which depend on the semantic model, and where reusability actually helps.


<div class="aia-refactor-compact">
  <div class="aia-refactor-compact__label">
    <span class="aia-refactor-compact__marker">A</span>
    <span>REFACTOR TEST 01</span>
  </div>
  <h3 class="aia-refactor-compact__title">
    When Should a Calculation Move Upstream?
  </h3>
</div>


Let's start with Net Sales. Our retail model calculates revenue after discounts and returns:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Net Sales · Current implementation</span>
    </div>

    <button type="button"
            class="aia-code__copy"
            onclick="copyAiaCode(this)"
            aria-label="Copy DAX code">
      <svg width="14" height="14" viewBox="0 0 24 24"
           fill="none" stroke="currentColor"
           stroke-width="1.8" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="12" height="12" rx="2"></rect>
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>

  <pre class="aia-code__pre"><code>Net Sales =
<span class="aia-code__fn">SUMX</span>(
    Sales,
    Sales[Quantity] * Sales[UnitPrice]
        - Sales[DiscountAmount]
        - Sales[ReturnAmount]
)</code></pre>
</div>


This works. So why move it? Imagine another semantic model is being developed for financial reporting, while a separate analytical application also needs Net Revenue. If each consumer implements the calculation independently, a change to how discounts or returns are treated could produce inconsistent results.

**The problem isn't the DAX expression. It's that the business definition is being maintained in multiple places.**

If Net Revenue is an agreed, reusable business definition, I'd consider maintaining it in the shared data product:

**After — Prepare the transaction-level value in SQL**


<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">SQL</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Transaction-level Net Revenue</span>
    </div>

    <button type="button"
            class="aia-code__copy"
            onclick="copyAiaCode(this)"
            aria-label="Copy SQL code">
      <svg width="14" height="14" viewBox="0 0 24 24"
           fill="none" stroke="currentColor"
           stroke-width="1.8" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="12" height="12" rx="2"></rect>
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>

  <pre class="aia-code__pre"><code><span class="aia-code__fn">SELECT</span>
    TransactionID,
    ProductKey,
    CustomerKey,
    SalesDate,
    Quantity * UnitPrice
        - DiscountAmount
        - ReturnAmount <span class="aia-code__fn">AS</span> NetRevenue
<span class="aia-code__fn">FROM</span> sales_transactions;</code></pre>
</div>


The semantic model now needs only:


<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Net Sales · Simplified measure</span>
    </div>

    <button type="button"
            class="aia-code__copy"
            onclick="copyAiaCode(this)"
            aria-label="Copy DAX code">
      <svg width="14" height="14" viewBox="0 0 24 24"
           fill="none" stroke="currentColor"
           stroke-width="1.8" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="12" height="12" rx="2"></rect>
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>

  <pre class="aia-code__pre"><code>Net Sales =
<span class="aia-code__fn">SUM</span>(Sales[NetRevenue])</code></pre>
</div>

But I'd check two things before approving this change: whether other consumers genuinely need the same definition, and whether the upstream data product has clear ownership and change controls.

If neither is true, moving the calculation into SQL may simply create another dependency.

<div class="aia-test-decision">
  <div class="aia-test-decision__header">
    <span class="aia-test-decision__marker"></span>
    <span class="aia-test-decision__label">
      TEST 01 · MY DECISION
    </span>
  </div>

  <p class="aia-test-decision__statement">
    Move Net Revenue upstream when it is a shared business
    definition with a clear owner and multiple consumers.
  </p>

  <div class="aia-test-decision__qualification">
    <span class="aia-test-decision__arrow" aria-hidden="true">↳</span>
    <p>Otherwise, the existing DAX may be perfectly reasonable.</p>
  </div>
</div>



<div class="aia-refactor-compact">
  <div class="aia-refactor-compact__label">
    <span class="aia-refactor-compact__marker">B</span>
    <span>REFACTOR TEST 02</span>
  </div>

  <h3 class="aia-refactor-compact__title">
    What Actually Deserves to Stay in DAX?
  </h3>
</div>


Now consider calculations whose results depend on what users are analysing. Our Net Revenue definition remains unchanged, but the reporting requirements vary depending on the selected period, filters, and comparison mode.

<div class="aia-requirements-table">
  <table>
    <thead>
      <tr>
        <th>Requirement</th>
        <th>Why DAX makes sense</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>MTD, YTD, rolling 12 months</td>
        <td>Responds to reporting periods and date context</td>
      </tr>
      <tr>
        <td>Previous-year or previous-period comparisons</td>
        <td>Depends on comparison rules</td>
      </tr>
      <tr>
        <td>Revenue contribution %</td>
        <td>Depends on which filters define the total</td>
      </tr>
      <tr>
        <td>Dynamic rankings</td>
        <td>Changes with product, region, or customer selections</td>
      </tr>
      <tr>
        <td>Selected KPI or comparison mode</td>
        <td>Responds to report interactions</td>
      </tr>
    </tbody>
  </table>
</div>


For example, our rolling 12-month calculation can reuse the existing Net Sales measure:

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Sales Rolling 12M</span>
    </div>

    <button type="button"
            class="aia-code__copy"
            onclick="copyAiaCode(this)"
            aria-label="Copy DAX code">
      <svg width="14" height="14" viewBox="0 0 24 24"
           fill="none" stroke="currentColor"
           stroke-width="1.8" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="12" height="12" rx="2"></rect>
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>

  <pre class="aia-code__pre"><code>Sales Rolling 12M =
<span class="aia-code__fn">VAR</span> LastDate = <span class="aia-code__fn">MAX</span>('Date'[Date])
<span class="aia-code__fn">RETURN</span>
    <span class="aia-code__fn">CALCULATE</span>(
        [Net Sales],
        <span class="aia-code__fn">DATESINPERIOD</span>(
            'Date'[Date],
            LastDate,
            -12,
            <span class="aia-code__fn">MONTH</span>
        )
    )</code></pre>
</div>


This becomes more interesting when a report needs to support incomplete months, fiscal calendars, or multiple comparison modes.

We could precalculate specific periods upstream, but that would introduce assumptions about how users should analyse the data. Every new comparison requirement might then need another upstream change.


<div class="aia-test-decision">
  <div class="aia-test-decision__header">
    <span class="aia-test-decision__marker"></span>
    <span class="aia-test-decision__label">
      TEST 02 · MY DECISION
    </span>
  </div>

  <p class="aia-test-decision__statement">
    Keep time intelligence and other context-dependent analytics in DAX.
  </p>

  <div class="aia-test-decision__qualification">
    <span class="aia-test-decision__arrow" aria-hidden="true">↳</span>
    <p>
      Standardise the underlying business definitions, but don't
      sacrifice reporting flexibility just to reduce DAX.
    </p>
  </div>
</div>


<div class="aia-refactor-compact">
  <div class="aia-refactor-compact__label">
    <span class="aia-refactor-compact__marker">C</span>
    <span>REFACTOR TEST 03</span>
  </div>

  <h3 class="aia-refactor-compact__title">
    Do We Really Need Another Measure?
  </h3>
</div>


Even when DAX is the right place for a calculation, we still need to decide how to maintain it. Our retail model has three base measures: **Net Sales, Quantity, and Orders**. Each needs MTD, YTD, and rolling 12-month calculations.

That's nine explicit measures. Add previous-year comparisons, and the number could double. We have three options:


<div class="aia-reuse-matrix">
  <div class="aia-reuse-matrix__header">
    THREE WAYS TO MANAGE REUSE
  </div>

  <div class="aia-reuse-matrix__grid">

    <div class="aia-reuse-matrix__option">
      <div class="aia-reuse-matrix__title">
        <span class="aia-reuse-matrix__icon">▤</span>
        <strong>Explicit measures</strong>
      </div>
      <p>A small number of calculations with distinct requirements</p>
    </div>

    <div class="aia-reuse-matrix__option">
      <div class="aia-reuse-matrix__title">
        <span class="aia-reuse-matrix__icon aia-reuse-matrix__icon--green">↻</span>
        <strong>Calculation groups</strong>
      </div>
      <p>The same time transformation applies consistently across several measures</p>
    </div>

    <div class="aia-reuse-matrix__option">
      <div class="aia-reuse-matrix__title">
        <span class="aia-reuse-matrix__icon aia-reuse-matrix__icon--blue">{ }</span>
        <strong>DAX UDFs</strong>
      </div>
      <p>Repeated logic benefits from a reusable function with parameters</p>
    </div>

  </div>
</div>


For example, a calculation group can apply the same YTD transformation to multiple selected measures:


<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Calculation Group · YTD</span>
    </div>

    <button type="button"
            class="aia-code__copy"
            onclick="copyAiaCode(this)"
            aria-label="Copy DAX code">
      <svg width="14" height="14" viewBox="0 0 24 24"
           fill="none" stroke="currentColor"
           stroke-width="1.8" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="12" height="12" rx="2"></rect>
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>

  <pre class="aia-code__pre"><code><span class="aia-code__fn">CALCULATE</span>(
    <span class="aia-code__fn">SELECTEDMEASURE</span>(),
    <span class="aia-code__fn">DATESYTD</span>('Date'[Date])
)</code></pre>
</div>

That gives us one shared YTD definition instead of maintaining separate implementations for Net Sales, Quantity, and Orders. But I'd be cautious about introducing it just to eliminate nine measures.

The real question is whether the team repeatedly changes these definitions. If the calculations are stable and easy to understand, explicit measures may require less maintenance than a new abstraction.

I explored the maintenance differences between calculation groups and DAX UDFs in an earlier [Analyst in Action experiment](https://analystinaction.com/posts/calculation-groups-vs-dax-udfs-maintenance-test/). Here, the decision is less about which feature is more capable and more about whether reuse solves an actual maintenance problem.


<div class="aia-test-decision">
  <div class="aia-test-decision__header">
    <span class="aia-test-decision__marker"></span>
    <span class="aia-test-decision__label">
      TEST 03 · MY DECISION
    </span>
  </div>

  <p class="aia-test-decision__statement">
    Keep explicit measures until repetition creates a meaningful
    maintenance cost.
  </p>

  <div class="aia-test-decision__qualification">
    <span class="aia-test-decision__arrow" aria-hidden="true">↳</span>
    <p>
      Introduce calculation groups or UDFs when there's a clear,
      recurring pattern worth centralising.
    </p>
  </div>
</div>


### What Have We Actually Changed?


<div class="aia-refactor-register">
  <table>
    <thead>
      <tr>
        <th>Test</th>
        <th>Decision</th>
        <th>What we're trying to improve</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>A</td>
        <td>Move a shared revenue definition upstream, conditionally</td>
        <td>Consistency across consumers</td>
      </tr>
      <tr>
        <td>B</td>
        <td>Retain context-dependent calculations in DAX</td>
        <td>Reporting flexibility</td>
      </tr>
      <tr>
        <td>C</td>
        <td>Introduce reuse only where justified</td>
        <td>Maintenance effort</td>
      </tr>
    </tbody>
  </table>
</div>


Notice that we haven't necessarily rewritten everything. One decision moves logic, another deliberately retains it, and the third depends on whether the additional abstraction is worthwhile. But architectural reasoning alone doesn't prove that we've improved the model.

**What happens when we validate the original and revised implementations against the same reporting requirements?**

## The Numbers Match. Are We Done?

Let's say our original DAX and revised SQL calculation both return €10,000 in Net Sales. Does that mean the refactor passed? Not necessarily.

Consider two transactions. Both have a quantity of one, a unit price of €100, and no returns. But one transaction has a missing discount value.


<div class="aia-validation-table">
  <div class="aia-validation-table__header">
    <span class="aia-validation-table__dot"></span>
    TRANSACTION-LEVEL COMPARISON
  </div>

  <table>
    <thead>
      <tr>
        <th>Transaction</th>
        <th>Discount</th>
        <th>Original DAX</th>
        <th>SQL without NULL handling</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>A</td>
        <td>€10</td>
        <td>€90</td>
        <td>€90</td>
      </tr>
      <tr>
        <td>B</td>
        <td>Missing</td>
        <td>€100</td>
        <td class="aia-validation-table__null">NULL</td>
      </tr>
      <tr class="aia-validation-table__total">
        <td><strong>Total</strong></td>
        <td></td>
        <td><strong>€190</strong></td>
        <td>
          <strong class="aia-validation-table__mismatch">€90</strong>
        </td>
      </tr>
    </tbody>
  </table>
</div>


In DAX, a blank numeric value is treated as zero in this subtraction. In SQL, subtracting `NULL` produces `NULL`, and `SUM` ignores that result.

**The business calculation hasn't changed, but the two implementations no longer behave the same way.**

We can address this in SQL using `COALESCE(DiscountAmount, 0)` and applying the same treatment to other nullable amounts where the business rules require it.

But correcting the expression isn't enough. We still need to verify the results. In DAX Query View, we can compare the original and revised measures by reporting month:


<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX QUERY</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Net Sales · Validation</span>
    </div>

    <button type="button"
            class="aia-code__copy"
            onclick="copyAiaCode(this)"
            aria-label="Copy DAX query">
      <svg width="14" height="14" viewBox="0 0 24 24"
           fill="none" stroke="currentColor"
           stroke-width="1.8" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <rect x="8" y="8" width="12" height="12" rx="2"></rect>
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
      </svg>
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>

  <pre class="aia-code__pre"><code><span class="aia-code__fn">EVALUATE</span>
<span class="aia-code__fn">SUMMARIZECOLUMNS</span>(
    'Date'[YearMonth],
    "Original", [Net Sales Original],
    "Revised", [Net Sales],
    "Difference", [Net Sales Original] - [Net Sales]
)</code></pre>
</div>


I'd also compare results by product group and test transactions with missing values, discounts, and returns. These checks help catch differences that a grand total might hide.

For Test C, the equivalent risk is filter context. A reusable YTD calculation might match an explicit measure for Net Sales but behave differently for percentages or other non-additive KPIs.


<div class="aia-validation-verdict">
  <div class="aia-validation-verdict__rail">
    <span class="aia-validation-verdict__symbol" aria-hidden="true">✓</span>
    <span>VALIDATION</span>
  </div>

  <div class="aia-validation-verdict__content">
    <span class="aia-validation-verdict__label">
      WHAT ACTUALLY COUNTS
    </span>
    <p>
      The principle is simple: a refactor must preserve the intended
      calculation behavior, not just produce a familiar-looking total.
    </p>
  </div>
</div>


But even when the numbers reconcile, we still haven't answered the maintenance question. **What happens when the business asks us to change the logic again?**

## The Change Request: Did We Actually Make Maintenance Easier?

A refactor often feels like an improvement when you're the one who built it. You know where the logic lives and why certain decisions were made. But what happens when another developer inherits the solution six months later?

Let's introduce two new requirements: **a promotional discount must now be excluded from Net Revenue**, and **YTD reporting must follow a fiscal year instead of the calendar year**. Here's what I'd want in place before the next developer starts changing anything:

<div class="aia-maintenance-readiness">
  <div class="aia-maintenance-readiness__header">
    <span>MAINTENANCE READINESS</span>
    <span>4 AREAS</span>
  </div>

  <div class="aia-maintenance-readiness__row">
    <span class="aia-maintenance-readiness__number">01</span>
    <strong>Discoverability</strong>
    <p>Document shared calculations, their location, and ownership in a searchable data product or semantic model catalogue</p>
  </div>

  <div class="aia-maintenance-readiness__row">
    <span class="aia-maintenance-readiness__number">02</span>
    <strong>Change impact</strong>
    <p>Identify affected measures, reports, and downstream consumers before editing</p>
  </div>

  <div class="aia-maintenance-readiness__row">
    <span class="aia-maintenance-readiness__number">03</span>
    <strong>Safe changes</strong>
    <p>Keep baseline validation queries and expected results alongside the implementation</p>
  </div>

  <div class="aia-maintenance-readiness__row">
    <span class="aia-maintenance-readiness__number">04</span>
    <strong>Team accessibility</strong>
    <p>Use consistent naming and explain non-obvious business rules and design decisions</p>
  </div>
</div>

For the revenue change, the developer should be able to locate the shared SQL definition, identify its consumers, and confirm whether the promotional discount exclusion applies to all of them. If it doesn't, changing the shared definition would be the wrong approach.

For fiscal YTD, they should be able to locate the existing time-intelligence implementation, update the relevant calculation, and validate the result against the fiscal calendar. A shared calculation item may reduce repeated edits, but only if the same fiscal rule applies across those KPIs.

<div class="aia-maintenance-point">
  <div class="aia-maintenance-point__label">
    THE REAL MAINTENANCE BENEFIT
  </div>

  <p class="aia-maintenance-point__statement">
    That's where the real maintenance benefit becomes visible:
    <span class="aia-maintenance-point__contrast">
      not simply having fewer definitions,
    </span>
    but knowing exactly what to change, what not to change,
    and how to verify the result.
  </p>
</div>


We haven't measured developer effort in this fictional exercise. But these are the conditions I'd want to establish before claiming that the refactor made maintenance easier. **So, looking back at our three decisions, which changes would I actually approve?**

## The Verdict: What Actually Became Simpler?

If I were reviewing this model for release, I wouldn't approve three refactors. I'd approve only the changes that solve a problem we've actually established.


<div class="aia-release-verdict">
  <div class="aia-release-verdict__header">
    <span>REFACTOR RELEASE REVIEW</span>
    <span>3 DECISIONS</span>
  </div>

  <table>
    <thead>
      <tr>
        <th>Decision</th>
        <th>My verdict</th>
        <th>What I'd do</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Move Net Revenue upstream</td>
        <td>
          <span class="aia-release-verdict__status aia-release-verdict__status--conditional">
            <span class="aia-release-verdict__symbol">◐</span>
            Conditional approval
          </span>
        </td>
        <td>
          Move it only after confirming shared ownership,
          consistent business rules, and downstream consumers.
          Otherwise, retain the DAX measure.
        </td>
      </tr>

      <tr>
        <td>Move time intelligence out of DAX</td>
        <td>
          <span class="aia-release-verdict__status aia-release-verdict__status--reject">
            <span class="aia-release-verdict__symbol">×</span>
            Reject
          </span>
        </td>
        <td>
          Keep context-dependent calculations in the semantic
          model and reuse the existing Net Sales measure.
        </td>
      </tr>

      <tr>
        <td>Replace explicit measures with reusable logic</td>
        <td>
          <span class="aia-release-verdict__status aia-release-verdict__status--pending">
            <span class="aia-release-verdict__symbol">◷</span>
            Not yet
          </span>
        </td>
        <td>
          Keep the nine measures until repeated changes or
          growing complexity justify a calculation group or UDF.
        </td>
      </tr>
    </tbody>
  </table>
</div>


There's a distinction here that I think gets overlooked: **identifying an opportunity to refactor isn't the same as establishing a reason to do it.**

For Net Revenue, the missing evidence is whether the definition genuinely belongs to a shared data product. For time intelligence, we've established why DAX remains useful. And for the nine explicit measures, we haven't demonstrated a maintenance problem significant enough to justify another abstraction.

That means our most immediate improvements may be less exciting than a rewrite: preserve the existing calculations, make their dependencies visible, establish ownership, and retain validation checks for future changes.


<div class="aia-final-thought">
  <div class="aia-final-thought__label">
    <span class="aia-final-thought__rule"></span>
    THE FINAL THOUGHT
  </div>

  <p>
    I'd rather release a model with nine understandable measures
    and reliable tests than a more sophisticated implementation
    whose maintenance benefits we've only assumed
  </p>
</div>



---

## Closing Thoughts

One thing I've become increasingly sceptical about is refactoring a Power BI model simply because we can implement something more elegantly.

I've worked with models where a small change meant tracing measures, relationships, and dependencies before touching a single line of DAX. In those situations, the problem was rarely that the original developer hadn't used enough advanced features. It was that too many decisions had accumulated without anyone questioning whether they still made sense.

That's why I'd rather spend time removing unnecessary logic than introducing another layer of reuse. And I wouldn't replace ten understandable measures with a clever abstraction unless there was a recurring maintenance problem worth solving.

**For me, the strongest refactor isn't the one that demonstrates what Power BI can do. It's the one that removes something the model never needed in the first place.**