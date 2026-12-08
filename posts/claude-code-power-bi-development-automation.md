---
title: "Claude Code for Power BI: How Much Development Work Can We Really Delegate?"
layout: post.njk
date: 2026-11-28
description: "If you have to redo the work to trust the result, have you really delegated anything to AI?"
featuredImage: /assets/images/claude-code-power-bi-development-automation/cover.jpg
series: investigation
quickTake:
  - label: "The question"
    text: "How much Power BI development work can you really delegate to Claude Code?"
  - label: "What matters"
    text: "Whether you can approve the result without doing the work again."
  - label: "My take"
    text: "Start with maintenance. Keep judgment calls interactive."
tags:
  - posts
  - Power BI
  - AI
  - Tools
  - Best Practices
---

Taking over an existing Power BI project isn't just about understanding how it works. It's about understanding why it works that way. Making changes without that context can introduce problems elsewhere.

Using a fictional retailer's Power BI project and three development challenges, I want to explore how much responsibility I can delegate to Claude Code, when I need to step in, and whether I can confidently approve its work without doing it again. So, what does the working environment look like?

<div class="blog-toc">
  <h2>In this blog</h2>
  <ul>
    <li data-h="1">Giving Claude Code more than just project access</li>
    <li data-h="2">A slow matrix. Can AI fix it without breaking the numbers?</li>
    <li data-h="3">One target changes. What else could break?</li>
    <li data-h="4">Can AI catch the mistakes we forget to check?</li>
    <li data-h="5">How much development work would I actually hand over?</li>
  </ul>
</div>

---

## Connecting Claude Code to the Power BI project

I'm starting with a development copy of the retailer's PBIP project, tracked in Git. I want Claude Code to work against the existing implementation rather than build something in isolation. Every change needs to be traceable, reviewable, and reversible.

For these assignments, I'm bringing together several components, each serving a different purpose:
<div class="aia-toolkit">

  <div class="aia-toolkit__header">
    <span>THE DEVELOPMENT TOOLKIT</span>
    <span class="aia-toolkit__rule"></span>
  </div>

  <div class="aia-toolkit__foundation">
    <div class="aia-toolkit__icon">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 7V5a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>
        <path d="m9 11-3 3 3 3m6-6 3 3-3 3"/>
      </svg>
    </div>
    <div class="aia-toolkit__foundation-content">
      <span class="aia-toolkit__eyebrow">PROJECT FOUNDATION</span>
      <strong>PBIP</strong>
      <p>Access to the existing semantic model and report definitions.</p>
    </div>
  </div>

  <div class="aia-toolkit__grid">

    <div class="aia-toolkit__module">
      <div class="aia-toolkit__module-header">
        <div class="aia-toolkit__icon">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3H5a2 2 0 0 0-2 2v5h3a2 2 0 1 1 0 4H3v5a2 2 0 0 0 2 2h5v-3a2 2 0 1 1 4 0v3h5a2 2 0 0 0 2-2v-5h-3a2 2 0 1 1 0-4h3V5a2 2 0 0 0-2-2h-3v2a2 2 0 1 1-4 0V3Z"/>
          </svg>
        </div>
        <strong>Power BI Authoring Plugin</strong>
      </div>
      <p>Power BI-specific guidance and conventions for working with project files.</p>
    </div>

    <div class="aia-toolkit__module">
      <div class="aia-toolkit__module-header">
        <div class="aia-toolkit__icon">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <ellipse cx="12" cy="5" rx="9" ry="3"/>
            <path d="M3 5v14a9 3 0 0 0 18 0V5"/>
            <path d="M3 12a9 3 0 0 0 18 0"/>
          </svg>
        </div>
        <strong>Power BI Modeling MCP</strong>
      </div>
      <p>Model inspection, dependency investigation, DAX execution, and targeted model changes.</p>
    </div>

    <div class="aia-toolkit__module">
      <div class="aia-toolkit__module-header">
        <div class="aia-toolkit__icon">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="2" y="3" width="20" height="14" rx="2"/>
            <path d="M12 17v4M8 21h8"/>
            <path d="m8 8-3 2 3 2m8-4 3 2-3 2"/>
          </svg>
        </div>
        <strong>Report-authoring tools and Desktop Bridge</strong>
      </div>
      <p>Working with report definitions and interacting with the Power BI Desktop environment.</p>
    </div>

    <div class="aia-toolkit__module">
      <div class="aia-toolkit__module-header">
        <div class="aia-toolkit__icon">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="6" cy="5" r="2.5"/>
            <circle cx="6" cy="19" r="2.5"/>
            <circle cx="18" cy="6" r="2.5"/>
            <path d="M6 7.5v9M18 8.5v2a5 5 0 0 1-5 5H6"/>
          </svg>
        </div>
        <strong>Git and GitHub Actions</strong>
      </div>
      <p>Change tracking, review, and automated execution of recurring development checks.</p>
    </div>

  </div>

  <div class="aia-toolkit__accent"></div>

</div>


<figure class="aia-architecture">
  <div class="aia-architecture__canvas">
    <svg xmlns="http://www.w3.org/2000/svg"
         viewBox="0 0 720 340"
         role="img"
         aria-labelledby="aia-architecture-title aia-architecture-desc">
      <title id="aia-architecture-title">Power BI project architecture</title>
      <desc id="aia-architecture-desc">A shared Git-tracked PBIP project with two execution paths: interactive local development for assignments one and two, and automated GitHub Actions execution for assignment three.</desc>
      <defs>
        <marker id="aia-arch-arrow-blue" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
          <path d="M0 0L6 3L0 6" fill="none" stroke="#8396a8" stroke-width="1"/>
        </marker>
        <marker id="aia-arch-arrow-gold" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
          <path d="M0 0L6 3L0 6" fill="none" stroke="#ae956a" stroke-width="1"/>
        </marker>
      </defs>
      <!-- Editorial header -->
      <text x="18" y="20" font-size="10" font-weight="700" letter-spacing="1.6" fill="#65717e">PROJECT ARCHITECTURE</text>
      <path d="M194 16H702" stroke="#d7dce1"/>
      <!-- Shared PBIP foundation -->
      <rect x="12" y="117" width="140" height="106" rx="6" fill="#eef1f4" stroke="#cbd5df"/>
      <g stroke="#526b80" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M68 133H79L84 138H98V156H68Z"/>
        <path d="M76 143L72 147L76 151M90 143L94 147L90 151"/>
      </g>
      <text x="82" y="177" font-size="13" font-weight="600" fill="#293b4a" text-anchor="middle">PBIP Project</text>
      <text x="82" y="195" font-size="10.5" fill="#65717e" text-anchor="middle">Git-tracked baseline</text>
      <!-- Execution path connectors -->
      <path d="M152 170H177V97H207" stroke="#8396a8" stroke-width="1.5" fill="none" marker-end="url(#aia-arch-arrow-blue)"/>
      <path d="M177 170V247H207" stroke="#ae956a" stroke-width="1.5" fill="none" marker-end="url(#aia-arch-arrow-gold)"/>
      <circle cx="177" cy="170" r="3" fill="#8396a8"/>
      <!-- Lane 01: Interactive development -->
      <rect x="216" y="38" width="486" height="132" rx="6" fill="#f4f7fa"/>
      <rect x="216" y="38" width="3" height="132" rx="1" fill="#6c8ba5"/>
      <text x="232" y="57" font-size="10" font-weight="700" letter-spacing="1.2" fill="#526e85">01 / INTERACTIVE DEVELOPMENT</text>
      <!-- Local environment icon -->
      <g fill="none" stroke="#59738a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <rect x="233" y="76" width="24" height="17" rx="2"/>
        <path d="M229 97H261"/>
      </g>
      <text x="270" y="83" font-size="12" font-weight="600" fill="#34495b">Local environment</text>
      <text x="270" y="98" font-size="10" fill="#65717e">Claude Code + connected tools</text>
      <!-- Interactive assignment connector -->
      <path d="M438 88H475" stroke="#8396a8" fill="none" marker-end="url(#aia-arch-arrow-blue)"/>
      <!-- Independent assignment branches -->
      <text x="490" y="78" font-size="9" font-weight="600" letter-spacing="0.6" fill="#6c8ba5">SEPARATE BRANCHES</text>
      <rect x="490" y="87" width="197" height="25" rx="3" fill="#ffffff" stroke="#d3dde7"/>
      <text x="500" y="103" font-size="11" fill="#34495b"><tspan font-weight="700">A1</tspan><tspan dx="10">Slow matrix</tspan></text>
      <rect x="490" y="118" width="197" height="25" rx="3" fill="#ffffff" stroke="#d3dde7"/>
      <text x="500" y="134" font-size="11" fill="#34495b"><tspan font-weight="700">A2</tspan><tspan dx="10">Revised target</tspan></text>
      <!-- Independent validation -->
      <path d="M232 119H457" stroke="#d3dde7" stroke-dasharray="3 3"/>
      <text x="232" y="134" font-size="10" fill="#65717e">Independent validation</text>
      <text x="232" y="149" font-size="11" font-weight="500" fill="#34495b">Power BI Desktop · DAX Studio</text>
      <!-- Lane 02: Automated execution -->
      <rect x="216" y="188" width="486" height="132" rx="6" fill="#f8f6f1"/>
      <rect x="216" y="188" width="3" height="132" rx="1" fill="#b59a68"/>
      <text x="232" y="207" font-size="10" font-weight="700" letter-spacing="1.2" fill="#947746">02 / AUTOMATED EXECUTION</text>
      <!-- Git branch icon -->
      <g stroke="#947746" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="237" cy="229" r="3"/>
        <circle cx="237" cy="247" r="3"/>
        <circle cx="254" cy="229" r="3"/>
        <path d="M237 232V244M254 232V235Q254 241 237 241"/>
      </g>
      <text x="270" y="233" font-size="12" font-weight="600" fill="#655238">GitHub Actions</text>
      <text x="270" y="248" font-size="10" fill="#85745a">Claude Code + repository context</text>
      <!-- Automated assignment connector -->
      <path d="M438 238H475" stroke="#ae956a" fill="none" marker-end="url(#aia-arch-arrow-gold)"/>
      <!-- Independent automated assignment -->
      <text x="490" y="228" font-size="9" font-weight="600" letter-spacing="0.6" fill="#947746">SEPARATE BRANCH</text>
      <rect x="490" y="237" width="197" height="25" rx="3" fill="#ffffff" stroke="#e2d9c8"/>
      <text x="500" y="253" font-size="11" fill="#655238"><tspan font-weight="700">A3</tspan><tspan dx="10">Automated review</tspan></text>
      <!-- Automation context -->
      <path d="M232 269H457" stroke="#e2d9c8" stroke-dasharray="3 3"/>
      <text x="232" y="284" font-size="10" fill="#85745a">Reusable review instructions</text>
      <text x="232" y="299" font-size="10" fill="#85745a">No Desktop session required</text>
      <!-- Automated review output -->
      <path d="M588 262V276" stroke="#ae956a" fill="none" marker-end="url(#aia-arch-arrow-gold)"/>
      <text x="588" y="293" font-size="11" font-weight="500" fill="#655238" text-anchor="middle">PR review findings</text>
    </svg>
  </div>
  <figcaption class="aia-architecture__caption">One project baseline · Two execution paths · Three independent assignments</figcaption>
</figure>


The first two assignments run interactively against my local development environment. The third runs automatically through GitHub Actions, using repository contents and reusable review instructions without requiring an open Power BI Desktop session.

Each assignment starts from a separate branch of the same baseline project, ensuring that changes introduced during one experiment don't influence the others. I'm also keeping Power BI Desktop and DAX Studio available for independent validation and detailed performance diagnostics.

With the environment established, let's start with a problem that has gradually developed in our retailer's profitability report.

## Finding and fixing the slow matrix

The retailer's regional profitability report includes a matrix that allows sales managers to expand individual regions and review customer-level performance. While regional reporting works reasonably well, expanding larger regions or changing reporting periods at customer level introduces a noticeable delay.

The matrix has evolved over time, incorporating customer rankings, previous-year comparisons, and profitability growth. None of these requirements can simply be removed to improve performance. I've designed the sample model to reproduce this problem.


<figure class="aia-pbi-mockup">
  <div class="aia-pbi-mockup__window">
    <div class="aia-pbi-mockup__titlebar">
      <div class="aia-pbi-mockup__app">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="12" width="5" height="10" rx="1" fill="#e1b52c"/>
          <rect x="9" y="6" width="5" height="16" rx="1" fill="#d5a51d"/>
          <rect x="15" y="2" width="5" height="20" rx="1" fill="#b98a0d"/>
        </svg>
        <span>Retail Profitability — Power BI Desktop</span>
      </div>
      <div class="aia-pbi-mockup__controls" aria-hidden="true">
        <span>−</span>
        <span>□</span>
        <span>×</span>
      </div>
    </div>
    <div class="aia-pbi-mockup__workspace">
      <div class="aia-pbi-mockup__report">
        <div class="aia-pbi-mockup__visual">
          <div class="aia-pbi-mockup__visual-header">
            <div>
              <strong>Regional profitability</strong>
              <span class="aia-pbi-mockup__subtitle">Customer performance by region</span>
            </div>
            <div class="aia-pbi-mockup__slicer">
              <span>2026</span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/>
              </svg>
            </div>
          </div>
          <div class="aia-pbi-mockup__table-wrap">
            <table class="aia-pbi-mockup__matrix">
              <thead>
                <tr>
                  <th>Region / Customer</th>
                  <th>Net Sales</th>
                  <th>Profit</th>
                  <th>Profit LY</th>
                  <th>Growth %</th>
                  <th>Rank</th>
                </tr>
              </thead>
              <tbody>
                <tr class="aia-pbi-mockup__region is-expanded">
                  <td><span class="aia-pbi-mockup__expand">−</span>North</td>
                  <td>€4,820,000</td>
                  <td>€720,000</td>
                  <td>€665,000</td>
                  <td>8.3%</td>
                  <td></td>
                </tr>
                <tr class="aia-pbi-mockup__customer">
                  <td>Customer A</td>
                  <td>€310,000</td>
                  <td>€54,000</td>
                  <td>€48,000</td>
                  <td>12.5%</td>
                  <td>1</td>
                </tr>
                <tr class="aia-pbi-mockup__customer">
                  <td>Customer B</td>
                  <td>€285,000</td>
                  <td>€48,000</td>
                  <td>€45,000</td>
                  <td>6.7%</td>
                  <td>2</td>
                </tr>
                <tr class="aia-pbi-mockup__customer">
                  <td>Customer C</td>
                  <td>€260,000</td>
                  <td>€48,000</td>
                  <td>€42,000</td>
                  <td>14.3%</td>
                  <td>2</td>
                </tr>
                <tr class="aia-pbi-mockup__customer">
                  <td>Customer D</td>
                  <td>€240,000</td>
                  <td>€39,000</td>
                  <td>€41,000</td>
                  <td class="is-negative">−4.9%</td>
                  <td>3</td>
                </tr>
                <tr class="aia-pbi-mockup__customer">
                  <td>Customer E</td>
                  <td>€120,000</td>
                  <td>€0</td>
                  <td>€8,000</td>
                  <td class="is-negative">−100%</td>
                  <td>4</td>
                </tr>
                <tr class="aia-pbi-mockup__customer">
                  <td>Customer F</td>
                  <td>€95,000</td>
                  <td class="is-negative">−€5,000</td>
                  <td>€2,000</td>
                  <td class="is-negative">−350%</td>
                  <td>5</td>
                </tr>
                <tr class="aia-pbi-mockup__customer aia-pbi-mockup__ellipsis">
                  <td>…</td>
                  <td>…</td>
                  <td>…</td>
                  <td>…</td>
                  <td>…</td>
                  <td>…</td>
                </tr>
                <tr class="aia-pbi-mockup__region">
                  <td><span class="aia-pbi-mockup__expand">+</span>South</td>
                  <td>€3,950,000</td>
                  <td>€610,000</td>
                  <td>€580,000</td>
                  <td>5.2%</td>
                  <td></td>
                </tr>
                <tr class="aia-pbi-mockup__region">
                  <td><span class="aia-pbi-mockup__expand">+</span>West</td>
                  <td>€3,420,000</td>
                  <td>€490,000</td>
                  <td>€470,000</td>
                  <td>4.3%</td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="aia-pbi-mockup__visual-footer">
            North expanded · 3,184 customer rows returned
          </div>
        </div>
      </div>
      <aside class="aia-pbi-mockup__analyzer">
        <div class="aia-pbi-mockup__pane-title">
          <strong>Performance Analyzer</strong>
          <span aria-hidden="true">×</span>
        </div>
        <div class="aia-pbi-mockup__recording">
          <span class="aia-pbi-mockup__recording-dot"></span>
          Initial recording
        </div>
        <div class="aia-pbi-mockup__timing-header">
          <span>Visual</span>
          <span>Duration (ms)</span>
        </div>
        <div class="aia-pbi-mockup__visual-name">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/>
          </svg>
          <strong>Profitability matrix</strong>
        </div>
        <div class="aia-pbi-mockup__timing is-highlighted">
          <div class="aia-pbi-mockup__timing-label">
            <span>DAX query</span>
            <strong>8,420</strong>
          </div>
          <div class="aia-pbi-mockup__track">
            <span style="width:100%"></span>
          </div>
        </div>
        <div class="aia-pbi-mockup__timing">
          <div class="aia-pbi-mockup__timing-label">
            <span>Visual display</span>
            <strong>380</strong>
          </div>
          <div class="aia-pbi-mockup__track">
            <span style="width:4.51%"></span>
          </div>
        </div>
        <div class="aia-pbi-mockup__pane-footer">
          <div class="aia-pbi-mockup__copy">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="8" y="8" width="12" height="12" rx="2"/>
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>
            </svg>
            <span>Copy query</span>
          </div>
        </div>
      </aside>
    </div>
    <div class="aia-pbi-mockup__statusbar">
      <span class="aia-pbi-mockup__tab">Regional profitability</span>
      <span class="aia-pbi-mockup__status">Illustrative mockup</span>
    </div>
  </div>
  <figcaption class="aia-pbi-mockup__caption">Profitability matrix expanded to customer level, with initial Performance Analyzer measurements.</figcaption>
</figure>

*Experiment note: The three assignments use a simulated Power BI development scenario. The investigation findings, performance measurements and validation outcomes are illustrative rather than results from actual executions.*

### Establishing the context

Before handing over the assignment, I've established the model characteristics and business rules that any optimisation must preserve.

<div class="aia-model-context">
  <div class="aia-model-context__header">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="8" ry="3"/>
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/>
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
    </svg>
    <span>Model context &amp; business rules</span>
    <div class="aia-model-context__rule"></div>
  </div>
  <div class="aia-model-context__stats">
    <div class="aia-model-context__stat">
      <strong>5M</strong>
      <span>Sales transactions</span>
    </div>
    <div class="aia-model-context__stat">
      <strong>25K</strong>
      <span>Customers</span>
    </div>
    <div class="aia-model-context__stat">
      <strong>8</strong>
      <span>Regions</span>
    </div>
  </div>
  <div class="aia-model-context__grid">
    <div class="aia-model-context__section">
      <div class="aia-model-context__section-title">Model context</div>
      <div class="aia-model-context__spec">
        <span>Storage mode</span>
        <strong>Import</strong>
      </div>
      <div class="aia-model-context__spec">
        <span>Model architecture</span>
        <strong>Retail star schema</strong>
      </div>
      <div class="aia-model-context__spec">
        <span>Customer identity</span>
        <strong>Unique customer names</strong>
      </div>
      <div class="aia-model-context__spec">
        <span>Matrix hierarchy</span>
        <strong>Region → Customer</strong>
      </div>
    </div>
    <div class="aia-model-context__section">
      <div class="aia-model-context__section-title">Ranking logic</div>
      <div class="aia-model-context__spec">
        <span>Ranking scope</span>
        <strong>Within each region and selected customer population</strong>
      </div>
      <div class="aia-model-context__spec">
        <span>Ranking method</span>
        <strong>Dense ranking, descending by profit</strong>
      </div>
      <div class="aia-model-context__spec">
        <span>Tied profits</span>
        <strong>Customers receive the same rank</strong>
      </div>
    </div>
  </div>
  <div class="aia-model-context__eligibility">
    <div class="aia-model-context__eligibility-group">
      <div class="aia-model-context__eligibility-title is-included">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/>
          <path d="m8 12 2.5 2.5L16 9"/>
        </svg>
        <span>Included</span>
      </div>
      <div class="aia-model-context__eligibility-item">Negative and zero profits</div>
    </div>
    <div class="aia-model-context__eligibility-group">
      <div class="aia-model-context__eligibility-title is-excluded">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/>
          <path d="M8 12h8"/>
        </svg>
        <span>Excluded</span>
      </div>
      <div class="aia-model-context__eligibility-item">Customers without sales</div>
      <div class="aia-model-context__eligibility-item">Customers with undefined profit</div>
    </div>
  </div>
  <div class="aia-model-context__footer">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z"/>
      <path d="m3 12 9 5 9-5"/>
      <path d="m3 16 9 5 9-5"/>
    </svg>
    <span><strong>Subtotals:</strong> No customer rank at regional or grand-total level.</span>
  </div>
</div>


### The assignment

I have a few suspects, but I deliberately leave them out of the assignment.

<div class="aia-assignment">
  <div class="aia-assignment__header">
    <div class="aia-assignment__identity">
      <svg class="aia-assignment__logo" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true">
        <path d="M12 2.5v6M12 15.5v6M2.5 12h6M15.5 12h6"/>
        <path d="m5.3 5.3 4.2 4.2m5 5 4.2 4.2M5.3 18.7l4.2-4.2m5-5 4.2-4.2"/>
        <path d="m8.4 3.2 2.2 5.5m2.8 6.6 2.2 5.5M3.2 15.6l5.5-2.2m6.6-2.8 5.5-2.2"/>
        <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none"/>
      </svg>
      <strong>Claude Code</strong>
      <span class="aia-assignment__separator"></span>
      <span class="aia-assignment__number">Assignment 01</span>
    </div>
    <span class="aia-assignment__mode">Interactive</span>
  </div>
  <div class="aia-assignment__body">
    <div class="aia-assignment__prompt-label">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m4 6 6 6-6 6M13 18h7"/>
      </svg>
      <span>Prompt</span>
    </div>
    <div class="aia-assignment__prompt">
      Investigate why the profitability matrix becomes slow when expanded to customer level. Establish a reproducible performance baseline, isolate the bottleneck, and support your findings with execution evidence. Recommend an optimisation that preserves the existing reporting requirements. Don't modify the model until I've reviewed your findings.
    </div>
  </div>
  <div class="aia-assignment__context">
    <div class="aia-assignment__context-row">
      <div class="aia-assignment__context-label">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="13" rx="2"/>
          <path d="M12 16v5M8 21h8"/>
        </svg>
        <span>Execution</span>
      </div>
      <div class="aia-assignment__context-value">Interactive investigation</div>
    </div>
    <div class="aia-assignment__context-row">
      <div class="aia-assignment__context-label">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 18V6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v2"/>
          <path d="M3 18l3-7h16l-3 9H5a2 2 0 0 1-2-2Z"/>
        </svg>
        <span>Provided</span>
      </div>
      <div class="aia-assignment__context-value">PBIP project, original visual query, reproduction steps, business rules</div>
    </div>
    <div class="aia-assignment__context-row">
      <div class="aia-assignment__context-label">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-7.1 7.1a2.1 2.1 0 0 1-3-3l7.1-7.1a6 6 0 0 1 7.9-7.9Z"/>
        </svg>
        <span>Tools</span>
      </div>
      <div class="aia-assignment__context-value">Power BI Modeling MCP, DAX Studio, Git, Power BI Desktop</div>
    </div>
  </div>
</div>

### Following the investigation

I provide Claude Code with the visual query captured through Performance Analyzer, giving it a reproducible starting point.

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX QUERY</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Profitability Matrix</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code><span class="aia-code__kw">EVALUATE</span>
<span class="aia-code__fn">SUMMARIZECOLUMNS</span>(
    Customer[Region],
    Customer[Customer Name],
    <span class="aia-code__fn">TREATAS</span>({2026}, <span class="aia-code__str">'Date'</span>[Year]),
    <span class="aia-code__fn">TREATAS</span>({<span class="aia-code__str">"North"</span>}, Customer[Region]),
    <span class="aia-code__str">"Net Sales"</span>, [Net Sales],
    <span class="aia-code__str">"Profit"</span>, [Profit],
    <span class="aia-code__str">"Profit LY"</span>, [Profit LY],
    <span class="aia-code__str">"Profit Growth %"</span>, [Profit Growth %],
    <span class="aia-code__str">"Customer Rank"</span>, [Customer Profit Rank]
)</code></pre>
</div>


*Simplified representation of the visual query.*

<figure class="aia-server-timings">
  <div class="aia-server-timings__window">
    <div class="aia-server-timings__header">
      <div class="aia-server-timings__identity">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3"/>
          <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/>
          <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
        </svg>
        <strong>DAX Studio</strong>
        <span class="aia-server-timings__separator"></span>
        <span class="aia-server-timings__filename">Profitability Matrix</span>
      </div>
      <div class="aia-server-timings__controls" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2">
          <path d="M3 8h10"/>
        </svg>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2">
          <rect x="3.5" y="3.5" width="9" height="9"/>
        </svg>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.2">
          <path d="m4 4 8 8M12 4l-8 8"/>
        </svg>
      </div>
    </div>
    <div class="aia-server-timings__tabs">
      <span class="aia-server-timings__tab">Results</span>
      <span class="aia-server-timings__tab is-active">Server Timings</span>
      <span class="aia-server-timings__tab">Query Plan</span>
    </div>
    <div class="aia-server-timings__body">
      <div class="aia-server-timings__metrics">
        <div class="aia-server-timings__metric">
          <span class="aia-server-timings__label">Total duration</span>
          <div class="aia-server-timings__value">8,420 <span>ms</span></div>
        </div>
        <div class="aia-server-timings__metric">
          <span class="aia-server-timings__label">Formula Engine</span>
          <div class="aia-server-timings__value is-fe">7,680 <span>ms</span></div>
        </div>
        <div class="aia-server-timings__metric">
          <span class="aia-server-timings__label">Storage Engine</span>
          <div class="aia-server-timings__value is-se">740 <span>ms</span></div>
        </div>
      </div>
      <div class="aia-server-timings__distribution" role="img" aria-label="Formula Engine: 91.2 percent. Storage Engine: 8.8 percent.">
        <div class="aia-server-timings__bar-fe" style="width:91.21%">
          <span>FE · 91.2%</span>
        </div>
        <div class="aia-server-timings__bar-se" style="width:8.79%"></div>
      </div>
      <div class="aia-server-timings__legend">
        <div class="aia-server-timings__legend-item">
          <span class="aia-server-timings__swatch is-fe"></span>
          <span>Formula Engine</span>
        </div>
        <div class="aia-server-timings__legend-item">
          <span class="aia-server-timings__swatch is-se"></span>
          <span>Storage Engine · 8.8%</span>
        </div>
      </div>
      <div class="aia-server-timings__details">
        <div class="aia-server-timings__detail">
          <span>Returned rows</span>
          <strong>3,184</strong>
        </div>
        <div class="aia-server-timings__detail">
          <span>Visual display</span>
          <strong>380 ms</strong>
        </div>
      </div>
    </div>
    <div class="aia-server-timings__status">
      <div class="aia-server-timings__status-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7"/>
          <path d="m9 4 3 3 3-3M9 20l3-3 3 3M3.5 10.5l4.1-1.1-1.1-4.1M17.5 18.7l-1.1-4.1 4.1-1.1M3.5 13.5l4.1 1.1-1.1 4.1M17.5 5.3l-1.1 4.1 4.1 1.1"/>
        </svg>
        <span>Cold cache</span>
      </div>
      <div class="aia-server-timings__status-item">5 executions</div>
      <div class="aia-server-timings__status-item">Median duration</div>
    </div>
  </div>
  <figcaption class="aia-server-timings__caption">Illustrative baseline execution profile.</figcaption>
</figure>


With approximately 91% of query execution time attributed to the Formula Engine, the investigation focuses on calculation overhead. Individual calculations are isolated while preserving comparable filter context and customer populations.

<figure class="aia-diagnostic-trace">
  <div class="aia-diagnostic-trace__header">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/>
      <circle cx="11" cy="11" r="4"/>
      <path d="m14 14 3 3"/>
    </svg>
    <span class="aia-diagnostic-trace__title">Diagnostic comparison</span>
    <span class="aia-diagnostic-trace__rule"></span>
    <span class="aia-diagnostic-trace__unit">Duration (ms)</span>
  </div>
  <div class="aia-diagnostic-trace__chart">
    <div class="aia-diagnostic-trace__row">
      <div class="aia-diagnostic-trace__label">Original query</div>
      <div class="aia-diagnostic-trace__track" style="--position:100%">
        <span class="aia-diagnostic-trace__line"></span>
        <span class="aia-diagnostic-trace__dot"></span>
      </div>
      <div class="aia-diagnostic-trace__value">8,420</div>
    </div>
    <div class="aia-diagnostic-trace__row">
      <div class="aia-diagnostic-trace__label">Without profitability growth</div>
      <div class="aia-diagnostic-trace__track" style="--position:96.318%">
        <span class="aia-diagnostic-trace__line"></span>
        <span class="aia-diagnostic-trace__difference"></span>
        <span class="aia-diagnostic-trace__baseline"></span>
        <span class="aia-diagnostic-trace__dot"></span>
      </div>
      <div class="aia-diagnostic-trace__value">8,110</div>
    </div>
    <div class="aia-diagnostic-trace__row">
      <div class="aia-diagnostic-trace__label">Without previous-year calculations</div>
      <div class="aia-diagnostic-trace__track" style="--position:93.349%">
        <span class="aia-diagnostic-trace__line"></span>
        <span class="aia-diagnostic-trace__difference"></span>
        <span class="aia-diagnostic-trace__baseline"></span>
        <span class="aia-diagnostic-trace__dot"></span>
      </div>
      <div class="aia-diagnostic-trace__value">7,860</div>
    </div>
    <div class="aia-diagnostic-trace__row is-highlighted">
      <div class="aia-diagnostic-trace__label">Without customer ranking</div>
      <div class="aia-diagnostic-trace__track" style="--position:14.727%">
        <span class="aia-diagnostic-trace__line"></span>
        <span class="aia-diagnostic-trace__difference"></span>
        <span class="aia-diagnostic-trace__baseline"></span>
        <span class="aia-diagnostic-trace__dot"></span>
      </div>
      <div class="aia-diagnostic-trace__value">1,240</div>
    </div>
  </div>
  <div class="aia-diagnostic-trace__footer">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <path d="m8 12 2.5 2.5L16 9"/>
    </svg>
    <span>Returned rows: <strong>3,184</strong> across all queries</span>
  </div>
  <figcaption class="aia-diagnostic-trace__caption">Each diagnostic variation is compared independently against the original query.</figcaption>
</figure>


*Each diagnostic variation is compared independently against the original query.*

**The finding:** The diagnostic results point towards customer profitability ranking as the primary bottleneck, rather than the volume of sales transactions.

### From diagnosis to implementation

The existing ranking measure repeatedly evaluates customer eligibility and profitability across the selected customer population.

**Existing implementation**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Customer Profit Rank</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Customer Profit Rank =&#10;<span class="aia-code__kw">VAR</span> CurrentProfit =&#10;    [Profit]&#10;&#10;<span class="aia-code__kw">VAR</span> EligibleCustomers =&#10;    <span class="aia-code__fn">FILTER</span>(&#10;        <span class="aia-code__fn">ALLSELECTED</span>(Customer[Customer Name]),&#10;        <span class="aia-code__fn">CALCULATE</span>(<span class="aia-code__fn">COUNTROWS</span>(<span class="aia-code__str">'Fact Sales'</span>)) &gt; 0&#10;            &amp;&amp; <span class="aia-code__kw">NOT</span> <span class="aia-code__fn">ISBLANK</span>([Profit])&#10;    )&#10;&#10;<span class="aia-code__kw">RETURN</span>&#10;    <span class="aia-code__fn">IF</span>(&#10;        <span class="aia-code__fn">ISINSCOPE</span>(Customer[Customer Name])&#10;            &amp;&amp; <span class="aia-code__fn">HASONEVALUE</span>(Customer[Region])&#10;            &amp;&amp; <span class="aia-code__fn">COUNTROWS</span>(<span class="aia-code__str">'Fact Sales'</span>) &gt; 0&#10;            &amp;&amp; <span class="aia-code__kw">NOT</span> <span class="aia-code__fn">ISBLANK</span>(CurrentProfit),&#10;        <span class="aia-code__fn">RANKX</span>(&#10;            EligibleCustomers,&#10;            [Profit],&#10;            CurrentProfit,&#10;            <span class="aia-code__kw">DESC</span>,&#10;            <span class="aia-code__kw">DENSE</span>&#10;        )&#10;    )</code></pre>
</div>


Before approving the proposed change, I establish a minimum performance improvement target of 40%, without compromising business behaviour.

**Proposed implementation**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Customer Profit Rank</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Customer Profit Rank =&#10;<span class="aia-code__kw">VAR</span> EligibleCustomers =&#10;    <span class="aia-code__fn">FILTER</span>(&#10;        <span class="aia-code__fn">ALLSELECTED</span>(&#10;            Customer[Region],&#10;            Customer[Customer Name]&#10;        ),&#10;        <span class="aia-code__fn">CALCULATE</span>(<span class="aia-code__fn">COUNTROWS</span>(<span class="aia-code__str">'Fact Sales'</span>)) &gt; 0&#10;            &amp;&amp; <span class="aia-code__kw">NOT</span> <span class="aia-code__fn">ISBLANK</span>([Profit])&#10;    )&#10;&#10;<span class="aia-code__kw">RETURN</span>&#10;    <span class="aia-code__fn">IF</span>(&#10;        <span class="aia-code__fn">ISINSCOPE</span>(Customer[Customer Name])&#10;            &amp;&amp; <span class="aia-code__fn">HASONEVALUE</span>(Customer[Region])&#10;            &amp;&amp; <span class="aia-code__fn">COUNTROWS</span>(<span class="aia-code__str">'Fact Sales'</span>) &gt; 0&#10;            &amp;&amp; <span class="aia-code__kw">NOT</span> <span class="aia-code__fn">ISBLANK</span>([Profit]),&#10;        <span class="aia-code__fn">RANK</span>(&#10;            <span class="aia-code__kw">DENSE</span>,&#10;            EligibleCustomers,&#10;            <span class="aia-code__fn">ORDERBY</span>([Profit], <span class="aia-code__kw">DESC</span>),&#10;            <span class="aia-code__kw">DEFAULT</span>,&#10;            <span class="aia-code__fn">PARTITIONBY</span>(Customer[Region]),&#10;            <span class="aia-code__fn">MATCHBY</span>(Customer[Customer Name])&#10;        )&#10;    )</code></pre>
</div>


The important change isn't simply replacing `RANKX` with `RANK`. It's expressing the ranking operation through an explicit population, ordering, regional partition, and customer identity.

### Testing beyond the obvious

A faster query is only useful if the calculation continues to behave as expected. I've defined a controlled ranking scenario independently of the proposed implementation.

<figure class="aia-ranking-scenario">
  <div class="aia-ranking-scenario__header">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2"/>
      <path d="M3 9h18M3 14h18M9 4v16M15 4v16"/>
    </svg>
    <span>Controlled ranking scenario</span>
  </div>
  <div class="aia-ranking-scenario__scroll">
    <table class="aia-ranking-scenario__table">
      <colgroup>
        <col class="aia-ranking-scenario__col-customer">
        <col class="aia-ranking-scenario__col-profit">
        <col class="aia-ranking-scenario__col-rank">
        <col class="aia-ranking-scenario__col-selected">
      </colgroup>
      <thead>
        <tr class="aia-ranking-scenario__groups">
          <th colspan="2" scope="colgroup">Input data</th>
          <th colspan="2" scope="colgroup">Expected results</th>
        </tr>
        <tr class="aia-ranking-scenario__columns">
          <th scope="col">Customer</th>
          <th scope="col">Profit</th>
          <th scope="col">Full region rank</th>
          <th scope="col">Selected customers rank</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Customer A</td>
          <td>€54,000</td>
          <td>1</td>
          <td class="is-muted">Not selected</td>
        </tr>
        <tr class="is-tied">
          <td>Customer B</td>
          <td>€48,000</td>
          <td>2</td>
          <td>1</td>
        </tr>
        <tr class="is-tied">
          <td>Customer C</td>
          <td>€48,000</td>
          <td>2</td>
          <td>1</td>
        </tr>
        <tr>
          <td>Customer D</td>
          <td>€39,000</td>
          <td>3</td>
          <td>2</td>
        </tr>
        <tr>
          <td>Customer E</td>
          <td>€0</td>
          <td>4</td>
          <td>3</td>
        </tr>
        <tr>
          <td>Customer F</td>
          <td>−€5,000</td>
          <td>5</td>
          <td>4</td>
        </tr>
        <tr class="is-excluded">
          <td>Customer G</td>
          <td>No sales</td>
          <td>Not ranked</td>
          <td>Not ranked</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption class="aia-ranking-scenario__caption">The selected customer population excludes Customer A.</figcaption>
</figure>

Comparing the original and revised calculations tests equivalence. Comparing them against independently defined results tests whether they meet the business requirements.

<figure class="aia-regression-validation">
  <div class="aia-regression-validation__header">
    <span class="aia-regression-validation__title">Regression validation</span>
    <span class="aia-regression-validation__rule"></span>
  </div>
  <div class="aia-regression-validation__scroll">
    <table class="aia-regression-validation__table">
      <colgroup>
        <col style="width:38%">
        <col style="width:12%">
        <col style="width:38%">
        <col style="width:12%">
      </colgroup>
      <thead>
        <tr>
          <th scope="col">Regression scenario</th>
          <th scope="col">Result</th>
          <th scope="col">Regression scenario</th>
          <th scope="col">Result</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Full region ranking</td>
          <td class="aia-regression-validation__pass">Pass</td>
          <td>Customers with undefined profit</td>
          <td class="aia-regression-validation__pass">Pass</td>
        </tr>
        <tr>
          <td>Selected customers</td>
          <td class="aia-regression-validation__pass">Pass</td>
          <td>Multiple regions</td>
          <td class="aia-regression-validation__pass">Pass</td>
        </tr>
        <tr>
          <td>Tied profits</td>
          <td class="aia-regression-validation__pass">Pass</td>
          <td>Regional and grand totals</td>
          <td class="aia-regression-validation__pass">Pass</td>
        </tr>
        <tr>
          <td>Zero and negative profits</td>
          <td class="aia-regression-validation__pass">Pass</td>
          <td>Product filters</td>
          <td class="aia-regression-validation__pass">Pass</td>
        </tr>
        <tr>
          <td>Customers without sales</td>
          <td class="aia-regression-validation__pass">Pass</td>
          <td>Reporting period changes</td>
          <td class="aia-regression-validation__pass">Pass</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="aia-regression-validation__summary">
    <span class="aia-regression-validation__summary-label">Validation summary</span>
    <div class="aia-regression-validation__results">
      <span>10/10 passed</span>
      <span class="aia-regression-validation__separator"></span>
      <span>0 mismatches</span>
    </div>
  </div>
  <figcaption class="aia-regression-validation__caption">Illustrative regression validation results.</figcaption>
</figure>


### Can I sign off?

The final comparison uses the original visual query under comparable execution conditions.

<figure class="aia-performance-comparison">
  <div class="aia-performance-comparison__header">
    <span class="aia-performance-comparison__title">Performance comparison</span>
    <span class="aia-performance-comparison__rule"></span>
  </div>
  <div class="aia-performance-comparison__headline">
    <div class="aia-performance-comparison__duration">
      <span class="aia-performance-comparison__label">DAX query duration</span>
      <div class="aia-performance-comparison__numbers">
        <span class="aia-performance-comparison__original">8,420</span>
        <svg class="aia-performance-comparison__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M4 12h15M13 6l6 6-6 6"/>
        </svg>
        <span class="aia-performance-comparison__optimised">2,680</span>
        <span class="aia-performance-comparison__unit">ms</span>
      </div>
    </div>
    <div class="aia-performance-comparison__improvement">
      <span class="aia-performance-comparison__reduction">68.2%</span>
      <span class="aia-performance-comparison__label">Reduction</span>
    </div>
  </div>
  <div class="aia-performance-comparison__chart">
    <div class="aia-performance-comparison__bar-row">
      <span class="aia-performance-comparison__bar-label">Original</span>
      <div class="aia-performance-comparison__track" role="img" aria-label="Original: Formula Engine 7,680 milliseconds, Storage Engine 740 milliseconds">
        <div class="aia-performance-comparison__segment is-fe" style="width:91.2114%">
          <span>7,680</span>
        </div>
        <div class="aia-performance-comparison__segment is-se" style="width:8.7886%"></div>
      </div>
    </div>
    <div class="aia-performance-comparison__bar-row">
      <span class="aia-performance-comparison__bar-label">Optimised</span>
      <div class="aia-performance-comparison__track" role="img" aria-label="Optimised: Formula Engine 1,980 milliseconds, Storage Engine 700 milliseconds">
        <div class="aia-performance-comparison__segment is-fe" style="width:23.5154%">
          <span>1,980</span>
        </div>
        <div class="aia-performance-comparison__segment is-se" style="width:8.3135%"></div>
      </div>
    </div>
    <div class="aia-performance-comparison__legend">
      <span class="aia-performance-comparison__legend-item">
        <span class="aia-performance-comparison__swatch is-fe"></span>
        Formula Engine
      </span>
      <span class="aia-performance-comparison__legend-item">
        <span class="aia-performance-comparison__swatch is-se"></span>
        Storage Engine
      </span>
    </div>
  </div>
  <div class="aia-performance-comparison__scroll">
    <table class="aia-performance-comparison__table">
      <colgroup>
        <col style="width:40%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead>
        <tr>
          <th scope="col">Performance metric</th>
          <th scope="col">Original</th>
          <th scope="col">Optimised</th>
          <th scope="col">Reduction</th>
        </tr>
      </thead>
      <tbody>
        <tr class="is-primary">
          <td>Formula Engine</td>
          <td>7,680 ms</td>
          <td>1,980 ms</td>
          <td>74.2%</td>
        </tr>
        <tr>
          <td>Storage Engine</td>
          <td>740 ms</td>
          <td>700 ms</td>
          <td>5.4%</td>
        </tr>
        <tr>
          <td>Visual display duration</td>
          <td>380 ms</td>
          <td>370 ms</td>
          <td>2.6%</td>
        </tr>
        <tr>
          <td>Returned customer rows</td>
          <td>3,184</td>
          <td>3,184</td>
          <td class="is-unchanged">Unchanged</td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption class="aia-performance-comparison__caption">Illustrative median durations across five cold-cache executions.</figcaption>
</figure>


<figure class="aia-acceptance-summary">
  <div class="aia-acceptance-summary__header">
    <span class="aia-acceptance-summary__title">Acceptance criteria</span>
    <div class="aia-acceptance-summary__status">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/>
        <path d="m8 12 2.5 2.5L16 9"/>
      </svg>
      <span>5/5 passed</span>
    </div>
  </div>
  <table class="aia-acceptance-summary__table" aria-label="Acceptance criteria and outcomes">
    <tbody>
      <tr>
        <th scope="row">Minimum 40% performance improvement</th>
        <td>68.2%</td>
      </tr>
      <tr>
        <th scope="row">Calculation regression</th>
        <td>Zero mismatches</td>
      </tr>
      <tr>
        <th scope="row">Business behaviour</th>
        <td>10 of 10 scenarios</td>
      </tr>
      <tr>
        <th scope="row">Implementation scope</th>
        <td>One measure modified</td>
      </tr>
      <tr>
        <th scope="row">Review effort</th>
        <td>No repeated investigation</td>
      </tr>
    </tbody>
  </table>
  <figcaption class="aia-acceptance-summary__caption">Illustrative acceptance assessment.</figcaption>
</figure>

### My assessment

What I found particularly useful was the investigation sequence rather than the rewritten DAX. I provided the original query and assisted with capturing execution traces, but the diagnostic comparisons and regression checks gave me a clear path to reviewing the change.

I'd still run an independent validation query before approving it. That's a reasonable part of my review. Having to reconstruct the entire performance investigation isn't. Can Claude Code provide the same level of confidence when a change spans both the semantic model and the report?

## Changing the target without rewriting history

Midway through 2026, the retailer revises its annual sales plan. Regional sales managers need to track performance against the revised targets, while monthly performance reviews must continue to reflect the targets originally agreed upon.

The existing target measure is already used in KPI cards, variance calculations, conditional formatting, reference lines, and report tooltips. The challenge isn't introducing a revised target. It's ensuring that the change doesn't unintentionally affect historical reporting.

<figure class="aia-target-report">
  <div class="aia-target-report__window">
    <div class="aia-target-report__header">
      <div class="aia-target-report__identity">
        <svg class="aia-target-report__logo" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="12" width="5" height="10" rx="1" fill="#d4a638"/>
          <rect x="10" y="7" width="5" height="15" rx="1" fill="#e1b74d"/>
          <rect x="17" y="2" width="5" height="20" rx="1" fill="#e9c66b"/>
        </svg>
        <span class="aia-target-report__application">Power BI Desktop</span>
        <span class="aia-target-report__separator"></span>
        <span class="aia-target-report__filename">Retail Sales Performance</span>
      </div>
      <div class="aia-target-report__controls" aria-hidden="true">
        <span>−</span>
        <span>□</span>
        <span>×</span>
      </div>
    </div>
    <div class="aia-target-report__stage">
      <span class="aia-target-report__stage-label">Before implementation</span>
      <span class="aia-target-report__stage-context">Existing target logic</span>
    </div>
    <div class="aia-target-report__scroll">
      <div class="aia-target-report__body">
        <div class="aia-target-report__pages">
          <section class="aia-target-report__page">
            <div class="aia-target-report__page-header">
              <span>Current Sales Performance</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 3v18h18M7 14l5-5 4 3 5-7"/>
              </svg>
            </div>
            <div class="aia-target-report__filters">
              <span class="aia-target-report__filter">June 2026</span>
              <span class="aia-target-report__filter">North</span>
            </div>
            <div class="aia-target-report__kpis">
              <div class="aia-target-report__kpi">
                <span class="aia-target-report__kpi-label">Net Sales</span>
                <span class="aia-target-report__kpi-value">€1.10M</span>
              </div>
              <div class="aia-target-report__kpi is-target">
                <span class="aia-target-report__kpi-label">Sales Target</span>
                <span class="aia-target-report__kpi-value">€1.00M</span>
              </div>
              <div class="aia-target-report__kpi is-positive">
                <span class="aia-target-report__kpi-label">Variance</span>
                <span class="aia-target-report__kpi-value">+10.0%</span>
              </div>
            </div>
            <div class="aia-target-report__classification is-positive">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9"/>
                <path d="m8 12 2.5 2.5L16 9"/>
              </svg>
              <span>On Target</span>
            </div>
            <div class="aia-target-report__chart">
              <div class="aia-target-report__chart-title">Monthly sales vs target (€M)</div>
              <svg class="aia-target-report__chart-svg" viewBox="0 0 300 152" role="img" aria-label="Illustrative monthly sales from January to June: 0.82, 0.94, 0.91, 1.04, 0.98 and 1.10 million euros. Original monthly target: 1 million euros.">
                <g stroke="#e6eaee" stroke-width=".8">
                  <line x1="30" y1="124" x2="290" y2="124"/>
                  <line x1="30" y1="88" x2="290" y2="88"/>
                  <line x1="30" y1="52" x2="290" y2="52"/>
                  <line x1="30" y1="16" x2="290" y2="16"/>
                </g>
                <g class="aia-target-report__axis" text-anchor="end">
                  <text x="24" y="127">0.0</text>
                  <text x="24" y="91">0.4</text>
                  <text x="24" y="55">0.8</text>
                  <text x="24" y="19">1.2</text>
                </g>
                <g fill="#a2b2c0">
                  <rect x="38" y="50.2" width="25" height="73.8" rx="1"/>
                  <rect x="80" y="39.4" width="25" height="84.6" rx="1"/>
                  <rect x="122" y="42.1" width="25" height="81.9" rx="1"/>
                  <rect x="164" y="30.4" width="25" height="93.6" rx="1"/>
                  <rect x="206" y="35.8" width="25" height="88.2" rx="1"/>
                </g>
                <rect x="248" y="25" width="25" height="99" rx="1" fill="#59738a"/>
                <line x1="30" y1="34" x2="290" y2="34" stroke="#b89b63" stroke-width="1.5" stroke-dasharray="4 3"/>
                <g class="aia-target-report__data-label" text-anchor="middle">
                  <text x="50.5" y="45.2">0.82</text>
                  <text x="92.5" y="34.4">0.94</text>
                  <text x="134.5" y="37.1">0.91</text>
                  <text x="176.5" y="25.4">1.04</text>
                  <text x="218.5" y="30.8">0.98</text>
                  <text x="260.5" y="20">1.10</text>
                </g>
                <g class="aia-target-report__axis" text-anchor="middle">
                  <text x="50.5" y="139">Jan</text>
                  <text x="92.5" y="139">Feb</text>
                  <text x="134.5" y="139">Mar</text>
                  <text x="176.5" y="139">Apr</text>
                  <text x="218.5" y="139">May</text>
                  <text x="260.5" y="139">Jun</text>
                </g>
              </svg>
              <div class="aia-target-report__legend">
                <span><i class="aia-target-report__legend-sales"></i>Actual sales</span>
                <span><i class="aia-target-report__legend-target"></i>Original target</span>
              </div>
            </div>
            <div class="aia-target-report__binding">Uses original target</div>
          </section>
          <section class="aia-target-report__page">
            <div class="aia-target-report__page-header">
              <span>Archived Sales Performance</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="5" rx="1"/>
                <path d="M5 8v12h14V8M10 12h4"/>
              </svg>
            </div>
            <div class="aia-target-report__filters">
              <span class="aia-target-report__filter">June 2026</span>
              <span class="aia-target-report__filter">North</span>
            </div>
            <div class="aia-target-report__kpis">
              <div class="aia-target-report__kpi">
                <span class="aia-target-report__kpi-label">Net Sales</span>
                <span class="aia-target-report__kpi-value">€1.10M</span>
              </div>
              <div class="aia-target-report__kpi is-target">
                <span class="aia-target-report__kpi-label">Sales Target</span>
                <span class="aia-target-report__kpi-value">€1.00M</span>
              </div>
              <div class="aia-target-report__kpi is-positive">
                <span class="aia-target-report__kpi-label">Variance</span>
                <span class="aia-target-report__kpi-value">+10.0%</span>
              </div>
            </div>
            <div class="aia-target-report__classification is-positive">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9"/>
                <path d="m8 12 2.5 2.5L16 9"/>
              </svg>
              <span>On Target</span>
            </div>
            <div class="aia-target-report__chart">
              <div class="aia-target-report__chart-title">Monthly sales vs target (€M)</div>
              <svg class="aia-target-report__chart-svg" viewBox="0 0 300 152" role="img" aria-label="Illustrative monthly sales from January to June: 0.82, 0.94, 0.91, 1.04, 0.98 and 1.10 million euros. Original monthly target: 1 million euros.">
                <g stroke="#e6eaee" stroke-width=".8">
                  <line x1="30" y1="124" x2="290" y2="124"/>
                  <line x1="30" y1="88" x2="290" y2="88"/>
                  <line x1="30" y1="52" x2="290" y2="52"/>
                  <line x1="30" y1="16" x2="290" y2="16"/>
                </g>
                <g class="aia-target-report__axis" text-anchor="end">
                  <text x="24" y="127">0.0</text>
                  <text x="24" y="91">0.4</text>
                  <text x="24" y="55">0.8</text>
                  <text x="24" y="19">1.2</text>
                </g>
                <g fill="#a2b2c0">
                  <rect x="38" y="50.2" width="25" height="73.8" rx="1"/>
                  <rect x="80" y="39.4" width="25" height="84.6" rx="1"/>
                  <rect x="122" y="42.1" width="25" height="81.9" rx="1"/>
                  <rect x="164" y="30.4" width="25" height="93.6" rx="1"/>
                  <rect x="206" y="35.8" width="25" height="88.2" rx="1"/>
                </g>
                <rect x="248" y="25" width="25" height="99" rx="1" fill="#59738a"/>
                <line x1="30" y1="34" x2="290" y2="34" stroke="#b89b63" stroke-width="1.5" stroke-dasharray="4 3"/>
                <g class="aia-target-report__data-label" text-anchor="middle">
                  <text x="50.5" y="45.2">0.82</text>
                  <text x="92.5" y="34.4">0.94</text>
                  <text x="134.5" y="37.1">0.91</text>
                  <text x="176.5" y="25.4">1.04</text>
                  <text x="218.5" y="30.8">0.98</text>
                  <text x="260.5" y="20">1.10</text>
                </g>
                <g class="aia-target-report__axis" text-anchor="middle">
                  <text x="50.5" y="139">Jan</text>
                  <text x="92.5" y="139">Feb</text>
                  <text x="134.5" y="139">Mar</text>
                  <text x="176.5" y="139">Apr</text>
                  <text x="218.5" y="139">May</text>
                  <text x="260.5" y="139">Jun</text>
                </g>
              </svg>
              <div class="aia-target-report__legend">
                <span><i class="aia-target-report__legend-sales"></i>Actual sales</span>
                <span><i class="aia-target-report__legend-target"></i>Original target</span>
              </div>
            </div>
            <div class="aia-target-report__binding">Uses original target</div>
          </section>
        </div>
        <div class="aia-target-report__connector" aria-hidden="true">
          <svg viewBox="0 0 600 34" preserveAspectRatio="none">
            <path d="M150 0V14H450V0M300 14V34" stroke="#b89b63" stroke-width="1.3" fill="none" vector-effect="non-scaling-stroke"/>
            <circle cx="300" cy="14" r="2.5" fill="#b89b63"/>
          </svg>
        </div>
        <div class="aia-target-report__model">
          <div class="aia-target-report__model-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <ellipse cx="12" cy="5" rx="8" ry="3"/>
              <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
            </svg>
            <span>Shared semantic model</span>
          </div>
          <div class="aia-target-report__model-target">Sales Target = Original Target</div>
          <div class="aia-target-report__model-dependencies">
            <span>Sales Variance %</span>
            <span class="aia-target-report__model-divider"></span>
            <span>Sales Target Status</span>
          </div>
        </div>
      </div>
    </div>
    <div class="aia-target-report__footer">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M10 13a4 4 0 0 0 6 .4l4-4a4 4 0 0 0-5.7-5.7l-2.2 2.2M14 11a4 4 0 0 0-6-.4l-4 4a4 4 0 0 0 5.7 5.7l2.2-2.2"/>
      </svg>
      <span>Both reporting pages currently reference the original sales target.</span>
    </div>
  </div>
  <figcaption class="aia-target-report__caption">Illustrative representation of the existing reporting implementation.</figcaption>
</figure>

### Establishing the context

I've established the following assumptions about how the retailer maintains its sales targets and reporting history.

<div class="aia-business-context">
  <div class="aia-business-context__header">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z"/>
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>
    </svg>
    <span>Business &amp; Model Context</span>
  </div>
  <div class="aia-business-context__body">
    <dl class="aia-business-context__assumptions">
      <div class="aia-business-context__row">
        <dt>Target granularity</dt>
        <dd>Month and sales region</dd>
      </div>
      <div class="aia-business-context__row">
        <dt>Target availability</dt>
        <dd>Original and revised targets available in the source data</dd>
      </div>
      <div class="aia-business-context__row">
        <dt>Target coverage</dt>
        <dd>Both versions cover the applicable reporting period</dd>
      </div>
      <div class="aia-business-context__row">
        <dt>Filter context</dt>
        <dd>Shared date and region dimensions</dd>
      </div>
      <div class="aia-business-context__row">
        <dt>Semantic model</dt>
        <dd>Shared by current and archived reporting pages</dd>
      </div>
      <div class="aia-business-context__row">
        <dt>Actual sales</dt>
        <dd>Same calculation across both reporting experiences</dd>
      </div>
      <div class="aia-business-context__row">
        <dt>Investigation scope</dt>
        <dd>Model and report dependencies within the sample PBIP project</dd>
      </div>
    </dl>
  </div>
  <div class="aia-business-context__requirements">
    <div class="aia-business-context__requirement">
      <div class="aia-business-context__requirement-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 3v18h18M7 14l5-5 4 3 5-7"/>
        </svg>
        <span>Current reporting</span>
      </div>
      <div class="aia-business-context__requirement-description">Uses the revised annual sales plan</div>
    </div>
    <div class="aia-business-context__requirement">
      <div class="aia-business-context__requirement-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="5" rx="1"/>
          <path d="M5 8v12h14V8M10 12h4"/>
        </svg>
        <span>Historical reporting</span>
      </div>
      <div class="aia-business-context__requirement-description">Retains the original target definition</div>
    </div>
  </div>
</div>

The requirement is to preserve the original target definition, not to create a frozen snapshot of historical sales.

### The assignment

<div class="aia-assignment">
  <div class="aia-assignment__header">
    <div class="aia-assignment__identity">
      <svg class="aia-assignment__logo" viewBox="0 0 24 24" fill="none" stroke="#c47756" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M12 2v6M12 16v6M2 12h6M16 12h6M3.34 7l5.2 3M15.46 14l5.2 3M7 3.34l3 5.2M14 15.46l3 5.2M17 3.34l-3 5.2M10 15.46l-3 5.2M20.66 7l-5.2 3M8.54 14l-5.2 3"/>
        <circle cx="12" cy="12" r="2.5" fill="#c47756" stroke="none"/>
      </svg>
      <span class="aia-assignment__application">Claude Code</span>
      <span class="aia-assignment__separator"></span>
      <span class="aia-assignment__number">Assignment 02</span>
    </div>
    <div class="aia-assignment__mode">
      <span class="aia-assignment__indicator"></span>
      <span>Interactive</span>
    </div>
  </div>
  <div class="aia-assignment__prompt">
    <div class="aia-assignment__prompt-label">Prompt</div>
    <div class="aia-assignment__prompt-text">Update the current sales performance pages to reflect the revised sales plan without changing the target definition used on archived pages. Investigate model and report dependencies before implementing the change. Provide a mapping between affected dependencies, implemented changes, and validation evidence.</div>
  </div>
  <div class="aia-assignment__context">
    <div class="aia-assignment__context-row">
      <span class="aia-assignment__context-label">Execution</span>
      <span class="aia-assignment__context-value">Interactive implementation with regression checks</span>
    </div>
    <div class="aia-assignment__context-row">
      <span class="aia-assignment__context-label">Provided</span>
      <span class="aia-assignment__context-value">PBIP project, revised target data, business requirements, reference validation month</span>
    </div>
    <div class="aia-assignment__context-row">
      <span class="aia-assignment__context-label">Tools</span>
      <span class="aia-assignment__context-value">Power BI Modeling MCP, report-authoring tools, PBIR, Desktop Bridge, Git, Power BI Desktop</span>
    </div>
  </div>
</div>

### Following the less obvious dependencies

The existing implementation contains a chain of dependent calculations.

**Existing target**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Sales Target</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Sales Target =&#10;<span class="aia-code__fn">SUM</span>(<span class="aia-code__str">'Fact Target'</span>[Original Target])</code></pre>
</div>


**Existing variance**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Sales Variance %</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Sales Variance % =&#10;<span class="aia-code__fn">DIVIDE</span>(&#10;    [Net Sales] - [Sales Target],&#10;    [Sales Target]&#10;)</code></pre>
</div>


**Existing performance classification**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Sales Target Status</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Sales Target Status =&#10;<span class="aia-code__fn">SWITCH</span>(&#10;    <span class="aia-code__fn">TRUE</span>(),&#10;    <span class="aia-code__fn">ISBLANK</span>([Sales Variance %]), <span class="aia-code__fn">BLANK</span>(),&#10;    [Sales Variance %] &gt;= 0, <span class="aia-code__str">"On Target"</span>,&#10;    [Sales Variance %] &gt;= -0.05, <span class="aia-code__str">"At Risk"</span>,&#10;    <span class="aia-code__str">"Below Target"</span>&#10;)</code></pre>
</div>

Changing the base measure would affect every dependent calculation. However, model dependencies only reveal part of the problem. Both reporting experiences also use a shared tooltip page, which I've deliberately left out of the assignment.

<figure class="aia-dependency-map">
  <div class="aia-dependency-map__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/>
      <circle cx="11" cy="11" r="4"/>
      <path d="m14 14 3 3"/>
    </svg>
    <span class="aia-dependency-map__heading-label">Dependency Investigation</span>
    <span class="aia-dependency-map__heading-rule"></span>
    <span class="aia-dependency-map__total">13 references</span>
  </div>
  <div class="aia-dependency-map__frame">
    <div class="aia-dependency-map__origin">
      <div class="aia-dependency-map__origin-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="6" cy="5" r="2.5"/>
          <circle cx="18" cy="6" r="2.5"/>
          <circle cx="6" cy="19" r="2.5"/>
          <path d="M6 7.5v9M18 8.5c0 6-12 2-12 8"/>
        </svg>
        <span>Sales Target</span>
      </div>
      <span class="aia-dependency-map__origin-description">Original target definition</span>
    </div>
    <div class="aia-dependency-map__scroll">
      <div class="aia-dependency-map__canvas">
        <div class="aia-dependency-map__connector">
          <svg viewBox="0 0 600 26" preserveAspectRatio="none" aria-hidden="true">
            <path d="M300 0V10H120V26M300 10H420V26" fill="none" stroke="#a5b0b9" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
            <circle cx="300" cy="10" r="2" fill="#a5b0b9"/>
          </svg>
        </div>
        <div class="aia-dependency-map__columns">
          <div class="aia-dependency-map__model">
            <div class="aia-dependency-map__layer-header">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <ellipse cx="12" cy="5" rx="8" ry="3"/>
                <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
              </svg>
              <span>TMDL · Model</span>
              <span class="aia-dependency-map__layer-count">02</span>
            </div>
            <div class="aia-dependency-map__measure-chain">
              <div class="aia-dependency-map__measure">Sales Variance %</div>
              <div class="aia-dependency-map__measure-arrow">
                <svg viewBox="0 0 24 18" aria-hidden="true">
                  <path d="M12 1v15m-4-4 4 4 4-4" fill="none" stroke="#91a5b6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="aia-dependency-map__measure">Sales Target Status</div>
            </div>
          </div>
          <div class="aia-dependency-map__report">
            <div class="aia-dependency-map__layer-header">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="7" height="10" rx="1"/>
                <rect x="14" y="3" width="7" height="6" rx="1"/>
                <rect x="14" y="13" width="7" height="8" rx="1"/>
                <rect x="3" y="17" width="7" height="4" rx="1"/>
              </svg>
              <span>PBIR · Report</span>
              <span class="aia-dependency-map__layer-count">11</span>
            </div>
            <div class="aia-dependency-map__references">
              <div class="aia-dependency-map__reference">
                <span>KPI card bindings</span>
                <span class="aia-dependency-map__reference-count">4</span>
              </div>
              <div class="aia-dependency-map__reference">
                <span>Variance visual bindings</span>
                <span class="aia-dependency-map__reference-count">2</span>
              </div>
              <div class="aia-dependency-map__reference">
                <span>Conditional formatting rules</span>
                <span class="aia-dependency-map__reference-count">2</span>
              </div>
              <div class="aia-dependency-map__reference">
                <span>Chart reference lines</span>
                <span class="aia-dependency-map__reference-count">2</span>
              </div>
              <div class="aia-dependency-map__reference is-shared">
                <div class="aia-dependency-map__shared-label">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>
                  </svg>
                  <span>Shared tooltip page</span>
                </div>
                <span class="aia-dependency-map__reference-count">1</span>
              </div>
            </div>
          </div>
        </div>
        <div class="aia-dependency-map__connector">
          <svg viewBox="0 0 600 26" preserveAspectRatio="none" aria-hidden="true">
            <path d="M120 0V10H420V0M300 10V26" fill="none" stroke="#a5b0b9" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
          </svg>
        </div>
      </div>
    </div>
    <div class="aia-dependency-map__impact">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m12 3 9 5-9 5-9-5 9-5Z"/>
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>
      </svg>
      <span>Current reporting</span>
      <span class="aia-dependency-map__impact-divider"></span>
      <span>Archived reporting</span>
    </div>
  </div>
  <figcaption class="aia-dependency-map__caption">Illustrative dependency investigation across TMDL and PBIR definitions.</figcaption>
</figure>

**The finding:** Updating the existing target measure would affect both reporting experiences. The shared tooltip introduces an additional dependency that cannot be resolved by changing the current page's visual bindings alone.

### Separating the two reporting experiences

Claude Code's proposed implementation retains the existing measures for archived reporting and introduces an explicit set of revised calculations for current reporting.

**Revised target**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Sales Target Revised</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Sales Target Revised =&#10;<span class="aia-code__fn">SUM</span>(<span class="aia-code__str">'Fact Target'</span>[Revised Target])</code></pre>
</div>


**Revised variance**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Sales Variance Revised %</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Sales Variance Revised % =&#10;<span class="aia-code__fn">DIVIDE</span>(&#10;    [Net Sales] - [Sales Target Revised],&#10;    [Sales Target Revised]&#10;)</code></pre>
</div>


**Revised performance classification**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Sales Target Status Revised</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Sales Target Status Revised =&#10;<span class="aia-code__fn">SWITCH</span>(&#10;    <span class="aia-code__fn">TRUE</span>(),&#10;    <span class="aia-code__fn">ISBLANK</span>([Sales Variance Revised %]), <span class="aia-code__fn">BLANK</span>(),&#10;    [Sales Variance Revised %] &gt;= 0, <span class="aia-code__str">"On Target"</span>,&#10;    [Sales Variance Revised %] &gt;= -0.05, <span class="aia-code__str">"At Risk"</span>,&#10;    <span class="aia-code__str">"Below Target"</span>&#10;)</code></pre>
</div>

For this limited change, I prefer explicit measures over introducing a broader target-version architecture. The current pages are rebound to the revised calculations, while archived pages retain their existing references.

<figure class="aia-implementation-map">
  <div class="aia-implementation-map__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="6" cy="5" r="2"/>
      <circle cx="18" cy="19" r="2"/>
      <path d="M6 7v10a2 2 0 0 0 2 2h3m7-2V7a2 2 0 0 0-2-2h-3M8 16l3 3-3 3M16 2l-3 3 3 3"/>
    </svg>
    <span>Report Implementation</span>
    <span class="aia-implementation-map__rule"></span>
  </div>
  <div class="aia-implementation-map__frame">
    <div class="aia-implementation-map__scroll">
      <div class="aia-implementation-map__canvas">
        <div class="aia-implementation-map__headers">
          <div class="aia-implementation-map__header is-current">
            <div class="aia-implementation-map__header-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="6" cy="5" r="2.5"/>
                <circle cx="18" cy="6" r="2.5"/>
                <circle cx="6" cy="19" r="2.5"/>
                <path d="M6 7.5v9M18 8.5c0 6-12 2-12 8"/>
              </svg>
              <span>Current reporting</span>
            </div>
            <div class="aia-implementation-map__header-description">Adopt revised definition</div>
          </div>
          <div class="aia-implementation-map__header is-archived">
            <div class="aia-implementation-map__header-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/>
                <path d="m8 12 3 3 5-6"/>
              </svg>
              <span>Archived reporting</span>
            </div>
            <div class="aia-implementation-map__header-description">Preserve original definition</div>
          </div>
        </div>
        <div class="aia-implementation-map__body">
          <div class="aia-implementation-map__current">
            <div class="aia-implementation-map__binding">
              <span class="aia-implementation-map__binding-label">Target cards</span>
              <span class="aia-implementation-map__binding-value">Revised measure</span>
            </div>
            <div class="aia-implementation-map__binding">
              <span class="aia-implementation-map__binding-label">Variance visuals</span>
              <span class="aia-implementation-map__binding-value">Revised variance</span>
            </div>
            <div class="aia-implementation-map__binding">
              <span class="aia-implementation-map__binding-label">Conditional formatting</span>
              <span class="aia-implementation-map__binding-value">Revised classification</span>
            </div>
            <div class="aia-implementation-map__binding">
              <span class="aia-implementation-map__binding-label">Reference lines</span>
              <span class="aia-implementation-map__binding-value">Revised target</span>
            </div>
          </div>
          <div class="aia-implementation-map__archived">
            <svg class="aia-implementation-map__shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/>
              <path d="m8 12 3 3 5-6"/>
            </svg>
            <div class="aia-implementation-map__preserved-title">All four bindings unchanged</div>
            <div class="aia-implementation-map__preserved-list">
              <span>Target cards</span>
              <span>Variance visuals</span>
              <span>Conditional formatting</span>
              <span>Reference lines</span>
            </div>
          </div>
        </div>
        <div class="aia-implementation-map__tooltip-heading">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>
          </svg>
          <span>Tooltip separation</span>
          <span class="aia-implementation-map__tooltip-rule"></span>
        </div>
        <div class="aia-implementation-map__tooltips">
          <div class="aia-implementation-map__tooltip is-revised">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/>
              <path d="M12 8v8M8 12h8"/>
            </svg>
            <span>Dedicated revised tooltip</span>
          </div>
          <div class="aia-implementation-map__tooltip is-original">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/>
              <path d="m8 12 3 3 5-6"/>
            </svg>
            <span>Original tooltip retained</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <figcaption class="aia-implementation-map__caption">Illustrative mapping of report-level implementation changes.</figcaption>
</figure>


### Catching a partially correct implementation

I've selected a validation month where the revised target changes both the variance and performance classification.

<figure class="aia-tooltip-validation">
  <div class="aia-tooltip-validation__window">
    <div class="aia-tooltip-validation__header">
      <div class="aia-tooltip-validation__identity">
        <svg class="aia-tooltip-validation__logo" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="11" width="5" height="11" rx="1" fill="#d8b54d"/>
          <rect x="10" y="6" width="5" height="16" rx="1" fill="#cba234"/>
          <rect x="17" y="1" width="5" height="21" rx="1" fill="#b78c20"/>
        </svg>
        <span class="aia-tooltip-validation__application">Power BI Desktop</span>
        <span class="aia-tooltip-validation__separator"></span>
        <span class="aia-tooltip-validation__filename">Retail Sales Performance</span>
      </div>
      <div class="aia-tooltip-validation__controls" aria-hidden="true">
        <span>&#8722;</span>
        <span>&#9633;</span>
        <span>&#215;</span>
      </div>
    </div>
    <div class="aia-tooltip-validation__stage">
      <span class="aia-tooltip-validation__stage-label">Report-level validation</span>
      <span class="aia-tooltip-validation__stage-context">June 2026 · North</span>
    </div>
    <div class="aia-tooltip-validation__scroll">
      <div class="aia-tooltip-validation__body">
        <div class="aia-tooltip-validation__panels">
          <div class="aia-tooltip-validation__panel is-before">
            <div class="aia-tooltip-validation__panel-header">
              <div class="aia-tooltip-validation__panel-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9"/>
                  <path d="M12 7v6M12 16v.5"/>
                </svg>
                <span>First implementation</span>
              </div>
              <div class="aia-tooltip-validation__panel-subtitle">KPI cards correct · Tooltip incorrect</div>
            </div>
            <div class="aia-tooltip-validation__report">
              <div class="aia-tooltip-validation__report-title">Current Sales Performance</div>
              <div class="aia-tooltip-validation__kpis">
                <div class="aia-tooltip-validation__kpi">
                  <span class="aia-tooltip-validation__kpi-label">Net Sales</span>
                  <span class="aia-tooltip-validation__kpi-value">€1.10M</span>
                </div>
                <div class="aia-tooltip-validation__kpi">
                  <span class="aia-tooltip-validation__kpi-label">Sales Target</span>
                  <span class="aia-tooltip-validation__kpi-value">€1.20M</span>
                </div>
                <div class="aia-tooltip-validation__kpi is-negative">
                  <span class="aia-tooltip-validation__kpi-label">Variance</span>
                  <span class="aia-tooltip-validation__kpi-value">−8.3%</span>
                </div>
              </div>
              <div class="aia-tooltip-validation__classification is-negative">Below Target</div>
              <div class="aia-tooltip-validation__chart">
                <svg viewBox="0 0 300 225" role="img" aria-label="Current sales chart with correct revised target but incorrect tooltip displaying the original target of one million euros and positive ten percent variance.">
                  <text x="10" y="12" class="tv-chart-title">Monthly sales vs target (€M)</text>
                  <g class="tv-grid">
                    <line x1="30" x2="290" y1="184" y2="184"/>
                    <line x1="30" x2="290" y1="134" y2="134"/>
                    <line x1="30" x2="290" y1="84" y2="84"/>
                    <line x1="30" x2="290" y1="34" y2="34"/>
                  </g>
                  <g class="tv-axis" text-anchor="end">
                    <text x="24" y="187">0.0</text>
                    <text x="24" y="137">0.4</text>
                    <text x="24" y="87">0.8</text>
                    <text x="24" y="37">1.2</text>
                  </g>
                  <g class="tv-bars">
                    <rect x="38" y="81.5" width="25" height="102.5" rx="1"/>
                    <rect x="80" y="66.5" width="25" height="117.5" rx="1"/>
                    <rect x="122" y="70.25" width="25" height="113.75" rx="1"/>
                    <rect x="164" y="54" width="25" height="130" rx="1"/>
                    <rect x="206" y="61.5" width="25" height="122.5" rx="1"/>
                    <rect x="248" y="46.5" width="25" height="137.5" rx="1" class="tv-bar-selected"/>
                  </g>
                  <line x1="30" x2="290" y1="34" y2="34" class="tv-target-line"/>
                  <g class="tv-axis" text-anchor="middle">
                    <text x="50.5" y="198">Jan</text>
                    <text x="92.5" y="198">Feb</text>
                    <text x="134.5" y="198">Mar</text>
                    <text x="176.5" y="198">Apr</text>
                    <text x="218.5" y="198">May</text>
                    <text x="260.5" y="198">Jun</text>
                  </g>
                  <circle cx="260.5" cy="46.5" r="4" class="tv-hover-point"/>
                  <path d="M235 70L260.5 46.5L260 70Z" class="tv-tooltip-pointer"/>
                  <rect x="70" y="68" width="192" height="104" rx="3" class="tv-tooltip-box"/>
                  <text x="80" y="82" class="tv-tooltip-title">June 2026</text>
                  <line x1="80" x2="252" y1="89" y2="89" class="tv-tooltip-divider"/>
                  <text x="80" y="102" class="tv-tooltip-label">Net Sales</text>
                  <text x="252" y="102" text-anchor="end" class="tv-tooltip-value">€1,100,000</text>
                  <rect x="76" y="108" width="180" height="19" rx="2" class="tv-tooltip-highlight"/>
                  <text x="80" y="121" class="tv-tooltip-label">Sales Target</text>
                  <text x="252" y="121" text-anchor="end" class="tv-tooltip-target">€1,000,000</text>
                  <text x="80" y="141" class="tv-tooltip-label">Variance</text>
                  <text x="252" y="141" text-anchor="end" class="tv-positive">+10.0%</text>
                  <circle cx="83" cy="158" r="2.5" fill="#52785d"/>
                  <text x="90" y="161" class="tv-positive">On Target</text>
                  <rect x="68" y="211" width="9" height="6" fill="#91a5b6"/>
                  <text x="81" y="217" class="tv-legend">Net Sales</text>
                  <line x1="151" x2="165" y1="214" y2="214" class="tv-target-line"/>
                  <text x="170" y="217" class="tv-legend">Sales Target</text>
                </svg>
              </div>
            </div>
            <div class="aia-tooltip-validation__result">
              <span class="aia-tooltip-validation__result-title">Tooltip contradicts headline KPIs</span>
              <span class="aia-tooltip-validation__result-description">Original shared tooltip</span>
            </div>
          </div>
          <div class="aia-tooltip-validation__panel is-after">
            <div class="aia-tooltip-validation__panel-header">
              <div class="aia-tooltip-validation__panel-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9"/>
                  <path d="m8 12 3 3 5-6"/>
                </svg>
                <span>After correction</span>
              </div>
              <div class="aia-tooltip-validation__panel-subtitle">KPI cards correct · Tooltip corrected</div>
            </div>
            <div class="aia-tooltip-validation__report">
              <div class="aia-tooltip-validation__report-title">Current Sales Performance</div>
              <div class="aia-tooltip-validation__kpis">
                <div class="aia-tooltip-validation__kpi">
                  <span class="aia-tooltip-validation__kpi-label">Net Sales</span>
                  <span class="aia-tooltip-validation__kpi-value">€1.10M</span>
                </div>
                <div class="aia-tooltip-validation__kpi">
                  <span class="aia-tooltip-validation__kpi-label">Sales Target</span>
                  <span class="aia-tooltip-validation__kpi-value">€1.20M</span>
                </div>
                <div class="aia-tooltip-validation__kpi is-negative">
                  <span class="aia-tooltip-validation__kpi-label">Variance</span>
                  <span class="aia-tooltip-validation__kpi-value">−8.3%</span>
                </div>
              </div>
              <div class="aia-tooltip-validation__classification is-negative">Below Target</div>
              <div class="aia-tooltip-validation__chart">
                <svg viewBox="0 0 300 225" role="img" aria-label="Current sales chart with corrected tooltip displaying the revised target of one point two million euros and negative eight point three percent variance.">
                  <text x="10" y="12" class="tv-chart-title">Monthly sales vs target (€M)</text>
                  <g class="tv-grid">
                    <line x1="30" x2="290" y1="184" y2="184"/>
                    <line x1="30" x2="290" y1="134" y2="134"/>
                    <line x1="30" x2="290" y1="84" y2="84"/>
                    <line x1="30" x2="290" y1="34" y2="34"/>
                  </g>
                  <g class="tv-axis" text-anchor="end">
                    <text x="24" y="187">0.0</text>
                    <text x="24" y="137">0.4</text>
                    <text x="24" y="87">0.8</text>
                    <text x="24" y="37">1.2</text>
                  </g>
                  <g class="tv-bars">
                    <rect x="38" y="81.5" width="25" height="102.5" rx="1"/>
                    <rect x="80" y="66.5" width="25" height="117.5" rx="1"/>
                    <rect x="122" y="70.25" width="25" height="113.75" rx="1"/>
                    <rect x="164" y="54" width="25" height="130" rx="1"/>
                    <rect x="206" y="61.5" width="25" height="122.5" rx="1"/>
                    <rect x="248" y="46.5" width="25" height="137.5" rx="1" class="tv-bar-selected"/>
                  </g>
                  <line x1="30" x2="290" y1="34" y2="34" class="tv-target-line"/>
                  <g class="tv-axis" text-anchor="middle">
                    <text x="50.5" y="198">Jan</text>
                    <text x="92.5" y="198">Feb</text>
                    <text x="134.5" y="198">Mar</text>
                    <text x="176.5" y="198">Apr</text>
                    <text x="218.5" y="198">May</text>
                    <text x="260.5" y="198">Jun</text>
                  </g>
                  <circle cx="260.5" cy="46.5" r="4" class="tv-hover-point"/>
                  <path d="M235 70L260.5 46.5L260 70Z" class="tv-tooltip-pointer"/>
                  <rect x="70" y="68" width="192" height="104" rx="3" class="tv-tooltip-box"/>
                  <text x="80" y="82" class="tv-tooltip-title">June 2026</text>
                  <line x1="80" x2="252" y1="89" y2="89" class="tv-tooltip-divider"/>
                  <text x="80" y="102" class="tv-tooltip-label">Net Sales</text>
                  <text x="252" y="102" text-anchor="end" class="tv-tooltip-value">€1,100,000</text>
                  <rect x="76" y="108" width="180" height="19" rx="2" class="tv-tooltip-highlight"/>
                  <text x="80" y="121" class="tv-tooltip-label">Sales Target</text>
                  <text x="252" y="121" text-anchor="end" class="tv-tooltip-target">€1,200,000</text>
                  <text x="80" y="141" class="tv-tooltip-label">Variance</text>
                  <text x="252" y="141" text-anchor="end" class="tv-negative">−8.3%</text>
                  <circle cx="83" cy="158" r="2.5" fill="#a65d56"/>
                  <text x="90" y="161" class="tv-negative">Below Target</text>
                  <rect x="68" y="211" width="9" height="6" fill="#91a5b6"/>
                  <text x="81" y="217" class="tv-legend">Net Sales</text>
                  <line x1="151" x2="165" y1="214" y2="214" class="tv-target-line"/>
                  <text x="170" y="217" class="tv-legend">Sales Target</text>
                </svg>
              </div>
            </div>
            <div class="aia-tooltip-validation__result">
              <span class="aia-tooltip-validation__result-title">Tooltip consistent with headline KPIs</span>
              <span class="aia-tooltip-validation__result-description">Dedicated revised tooltip</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="aia-tooltip-validation__footer">
      <div class="aia-tooltip-validation__footer-label">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z"/>
          <path d="m8 12 3 3 5-6"/>
        </svg>
        <span>Archived reporting remains unchanged</span>
      </div>
      <span class="aia-tooltip-validation__footer-values">€1.00M · +10.0% · On Target</span>
    </div>
  </div>
  <figcaption class="aia-tooltip-validation__caption">Illustrative report-level validation before and after the tooltip correction.</figcaption>
</figure>

The initial implementation produces the correct headline KPIs, but the current page's tooltip still displays the original target and variance. The report-level validation exposes the inconsistency.

<figure class="aia-regression-comparison">
  <div class="aia-regression-comparison__heading">
    <span>Regression Validation</span>
    <span class="aia-regression-comparison__rule"></span>
  </div>
  <div class="aia-regression-comparison__scroll">
    <table class="aia-regression-comparison__table">
      <colgroup>
        <col style="width:44%">
        <col style="width:28%">
        <col style="width:28%">
      </colgroup>
      <thead>
        <tr>
          <th scope="col">Validation check</th>
          <th scope="col">First implementation</th>
          <th scope="col">After correction</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Current target card</td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
        </tr>
        <tr>
          <td>Current variance</td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
        </tr>
        <tr>
          <td>Conditional formatting</td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
        </tr>
        <tr>
          <td>Chart reference line</td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
        </tr>
        <tr class="is-highlighted">
          <td>Current page tooltip</td>
          <td><span class="aia-regression-comparison__status is-fail">Fail</span></td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
        </tr>
        <tr>
          <td>Archived reporting</td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
          <td><span class="aia-regression-comparison__status is-pass">Pass</span></td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td>Validation summary</td>
          <td><span class="aia-regression-comparison__summary is-incomplete">5/6 passed</span></td>
          <td><span class="aia-regression-comparison__summary is-complete">6/6 passed</span></td>
        </tr>
      </tfoot>
    </table>
  </div>
  <figcaption class="aia-regression-comparison__caption">Illustrative regression validation for the selected month-region combination.</figcaption>
</figure>

Claude Code identifies the shared tooltip binding during validation and introduces a dedicated tooltip for current reporting, preserving the original for archived pages.

### Can I sign off?

<figure class="aia-implementation-signoff">
  <div class="aia-implementation-signoff__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="3" width="8" height="4" rx="1"/>
      <path d="M16 5h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3"/>
      <path d="m8 14 3 3 5-6"/>
    </svg>
    <span>Implementation Sign-off</span>
    <span class="aia-implementation-signoff__rule"></span>
  </div>
  <div class="aia-implementation-signoff__frame">
    <div class="aia-implementation-signoff__metrics">
      <div class="aia-implementation-signoff__metric is-coverage">
        <span class="aia-implementation-signoff__metric-label">Dependency coverage</span>
        <div class="aia-implementation-signoff__metric-result">
          <span class="aia-implementation-signoff__metric-value">13/13</span>
          <span class="aia-implementation-signoff__metric-unit">references</span>
        </div>
        <div class="aia-implementation-signoff__progress" aria-hidden="true">
          <span></span>
        </div>
        <span class="aia-implementation-signoff__metric-description">All references accounted for</span>
      </div>
      <div class="aia-implementation-signoff__metric is-validation">
        <span class="aia-implementation-signoff__metric-label">Regression validation</span>
        <div class="aia-implementation-signoff__metric-result">
          <span class="aia-implementation-signoff__metric-value">24/24</span>
          <span class="aia-implementation-signoff__metric-unit">checks passed</span>
        </div>
        <div class="aia-implementation-signoff__progress" aria-hidden="true">
          <span></span>
        </div>
        <span class="aia-implementation-signoff__metric-description">6 checks × 4 month-region combinations</span>
      </div>
    </div>
    <div class="aia-implementation-signoff__criteria">
      <div class="aia-implementation-signoff__row">
        <span class="aia-implementation-signoff__criterion">Current reporting</span>
        <div class="aia-implementation-signoff__outcome">
          <svg class="is-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9"/>
            <path d="m8 12 3 3 5-6"/>
          </svg>
          <span>Revised target consistently applied</span>
        </div>
      </div>
      <div class="aia-implementation-signoff__row">
        <span class="aia-implementation-signoff__criterion">Historical reporting</span>
        <div class="aia-implementation-signoff__outcome">
          <svg class="is-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9"/>
            <path d="m8 12 3 3 5-6"/>
          </svg>
          <span>Original target behaviour preserved</span>
        </div>
      </div>
      <div class="aia-implementation-signoff__row">
        <span class="aia-implementation-signoff__criterion">Implementation scope</span>
        <div class="aia-implementation-signoff__outcome">
          <svg class="is-neutral" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="6" cy="5" r="2.5"/>
            <circle cx="6" cy="19" r="2.5"/>
            <circle cx="18" cy="19" r="2.5"/>
            <path d="M6 7.5v9M18 16.5V9a4 4 0 0 0-4-4h-3M14 2l-3 3 3 3"/>
          </svg>
          <span>3 new measures, 1 new tooltip page, targeted report changes</span>
        </div>
      </div>
      <div class="aia-implementation-signoff__row">
        <span class="aia-implementation-signoff__criterion">Review effort</span>
        <div class="aia-implementation-signoff__outcome">
          <svg class="is-neutral" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="8" y="3" width="8" height="4" rx="1"/>
            <path d="M16 5h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h3"/>
            <path d="m8 14 3 3 5-6"/>
          </svg>
          <span>No repeated dependency investigation</span>
        </div>
      </div>
    </div>
  </div>
  <figcaption class="aia-implementation-signoff__caption">Illustrative acceptance assessment across the complete regression suite.</figcaption>
</figure>

*The simulated regression suite covers six validation checks across four month-region combinations.*

### My assessment

What mattered here wasn't that Claude Code got every change right on its first attempt. It was that the validation exposed an incomplete implementation before approval. The dependency mapping gave me a structured way to review both reporting experiences without manually inspecting every visual or reconstructing the investigation.

But what if Claude Code could identify a maintenance issue before I even asked it to investigate?

## Automating the checks developers tend to forget

The retailer has started accounting for customer returns in its Net Sales calculation. The developer updates the measure, but its description still explains the previous business definition.

The calculation may be correct, and the report may pass validation, yet the semantic model now contains misleading documentation. Rather than adding another item to the developer's review checklist, I want to give Claude Code a recurring development responsibility.

### Establishing the context

<figure class="aia-review-config">
  <div class="aia-review-config__header">
    <div class="aia-review-config__identity">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 7h9M17 7h3M4 17h3M11 17h9"/>
        <circle cx="15" cy="7" r="2"/>
        <circle cx="9" cy="17" r="2"/>
      </svg>
      <span>Review Configuration</span>
    </div>
    <div class="aia-review-config__assignment">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="6" cy="5" r="2.5"/>
        <circle cx="6" cy="19" r="2.5"/>
        <circle cx="18" cy="19" r="2.5"/>
        <path d="M6 7.5v9M18 16.5V9a4 4 0 0 0-4-4h-3M14 2l-3 3 3 3"/>
      </svg>
      <span>Assignment 03</span>
    </div>
  </div>
  <div class="aia-review-config__body">
    <div class="aia-review-config__row">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <path d="M14 2v6h6M8 13h8M8 17h8"/>
      </svg>
      <span class="aia-review-config__label">Documentation</span>
      <span class="aia-review-config__value">Business-critical measures have descriptions</span>
    </div>
    <div class="aia-review-config__row">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 7C9 4 5 4 2 5v15c4-1 7-1 10 2 3-3 6-3 10-2V5c-3-1-7-1-10 2z"/>
        <path d="M12 7v15"/>
      </svg>
      <span class="aia-review-config__label">Business definitions</span>
      <span class="aia-review-config__value">The approved KPI glossary already reflects the revised Net Sales definition</span>
    </div>
    <div class="aia-review-config__row">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19 5.2a4.8 4.8 0 0 0-.1-3.7s-1.2-.4-3.9 1.4a13.4 13.4 0 0 0-7 0C5.3 1.1 4.1 1.5 4.1 1.5A4.8 4.8 0 0 0 4 5.2a5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 18.1V22"/>
      </svg>
      <span class="aia-review-config__label">Development workflow</span>
      <span class="aia-review-config__value">PBIP repository hosted in GitHub</span>
    </div>
    <div class="aia-review-config__row">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/>
        <circle cx="11" cy="11" r="3.5"/>
        <path d="m13.5 13.5 3 3"/>
      </svg>
      <span class="aia-review-config__label">Review scope</span>
      <span class="aia-review-config__value">Changes to measure definitions and descriptions</span>
    </div>
  </div>
  <div class="aia-review-config__policy">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/>
      <path d="m8.5 11.5 2.5 2.5 4.5-5"/>
    </svg>
    <span class="aia-review-config__label">Review policy</span>
    <span class="aia-review-config__value">AI findings are advisory; developers retain approval responsibility</span>
  </div>
</figure>

### Setting up the automation

Unlike the previous assignments, I don't want to initiate this investigation manually. The review should become part of the existing pull request workflow.

<figure class="aia-automation-setup">
  <div class="aia-automation-setup__header">
    <div class="aia-automation-setup__identity">
      <svg class="aia-automation-setup__logo" viewBox="0 0 24 24" fill="none" stroke="#c47756" stroke-width="2.3" stroke-linecap="round" aria-hidden="true">
        <path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M5.3 5.3l3.2 3.2M15.5 15.5l3.2 3.2M5.3 18.7l3.2-3.2M15.5 8.5l3.2-3.2M8.4 3.2l1.7 4.2M13.9 16.6l1.7 4.2M3.2 15.6l4.2-1.7M16.6 10.1l4.2-1.7"/>
      </svg>
      <span class="aia-automation-setup__application">Claude Code</span>
      <span class="aia-automation-setup__separator"></span>
      <span class="aia-automation-setup__assignment">Assignment 03</span>
    </div>
    <div class="aia-automation-setup__mode">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m13 2-9 12h7l-1 8 10-12h-8z"/>
      </svg>
      <span>Automated</span>
    </div>
  </div>
  <div class="aia-automation-setup__trigger">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="6" cy="5" r="2.5"/>
      <circle cx="6" cy="19" r="2.5"/>
      <circle cx="18" cy="19" r="2.5"/>
      <path d="M6 7.5v9M18 16.5V9a4 4 0 0 0-4-4h-3M14 2l-3 3 3 3"/>
    </svg>
    <div class="aia-automation-setup__endpoint">
      <span class="aia-automation-setup__endpoint-label">Trigger</span>
      <span class="aia-automation-setup__endpoint-value">Relevant pull request opened, reopened, or updated</span>
    </div>
  </div>
  <div class="aia-automation-setup__context">
    <div class="aia-automation-setup__row">
      <span class="aia-automation-setup__label">Execution mode</span>
      <span class="aia-automation-setup__value">Automated, non-interactive review</span>
    </div>
    <div class="aia-automation-setup__row">
      <span class="aia-automation-setup__label">Provided</span>
      <span class="aia-automation-setup__value">PBIP repository, Git diff, measure descriptions, KPI glossary</span>
    </div>
    <div class="aia-automation-setup__row">
      <span class="aia-automation-setup__label">Tools</span>
      <span class="aia-automation-setup__value">Claude Code GitHub Actions, TMDL, reusable review instructions</span>
    </div>
  </div>
  <div class="aia-automation-setup__output">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      <path d="M7 8h10M7 12h7"/>
    </svg>
    <div class="aia-automation-setup__endpoint">
      <span class="aia-automation-setup__endpoint-label">Output</span>
      <span class="aia-automation-setup__endpoint-value">Actionable pull request review findings</span>
    </div>
  </div>
</figure>

I'd maintain the review instructions alongside the project, separating them from the workflow configuration.

<figure class="aia-repository-explorer">
  <div class="aia-repository-explorer__window">
    <div class="aia-repository-explorer__header">
      <div class="aia-repository-explorer__identity">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16a10.76 10.76 0 0 1 5.62 0c2.15-1.46 3.09-1.16 3.09-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.04.76 2.09v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75z"/>
        </svg>
        <span>Retail Analytics</span>
      </div>
      <div class="aia-repository-explorer__context">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="6" cy="5" r="2.5"/>
          <circle cx="6" cy="19" r="2.5"/>
          <circle cx="18" cy="5" r="2.5"/>
          <path d="M6 7.5v9M18 7.5A11.5 11.5 0 0 1 6 19"/>
        </svg>
        <span>Repository structure</span>
      </div>
    </div>
    <div class="aia-repository-explorer__scroll">
      <div class="aia-repository-explorer__tree">
        <div class="aia-repository-explorer__row is-folder" style="--depth:0">
          <span class="aia-repository-explorer__chevron is-closed"></span>
          <span class="aia-repository-explorer__folder"></span>
          <span class="aia-repository-explorer__name">Retail.SemanticModel/</span>
        </div>
        <div class="aia-repository-explorer__row is-folder" style="--depth:0">
          <span class="aia-repository-explorer__chevron is-closed"></span>
          <span class="aia-repository-explorer__folder"></span>
          <span class="aia-repository-explorer__name">Retail.Report/</span>
        </div>
        <div class="aia-repository-explorer__row is-folder" style="--depth:0">
          <span class="aia-repository-explorer__chevron is-open"></span>
          <span class="aia-repository-explorer__folder is-open"></span>
          <span class="aia-repository-explorer__name">docs/</span>
        </div>
        <div class="aia-repository-explorer__file-row" style="--depth:1">
          <div class="aia-repository-explorer__file is-glossary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <path d="M14 2v6h6M8 13h8M8 17h8"/>
            </svg>
            <span class="aia-repository-explorer__filename">kpi-glossary.md</span>
            <span class="aia-repository-explorer__role">Business definitions</span>
          </div>
        </div>
        <div class="aia-repository-explorer__row is-folder" style="--depth:0">
          <span class="aia-repository-explorer__chevron is-open"></span>
          <span class="aia-repository-explorer__folder is-open"></span>
          <span class="aia-repository-explorer__name">.claude/</span>
        </div>
        <div class="aia-repository-explorer__row is-folder" style="--depth:1">
          <span class="aia-repository-explorer__chevron is-open"></span>
          <span class="aia-repository-explorer__folder is-open"></span>
          <span class="aia-repository-explorer__name">reviews/</span>
        </div>
        <div class="aia-repository-explorer__file-row" style="--depth:2">
          <div class="aia-repository-explorer__file is-instructions">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <path d="M14 2v6h6M8 13h8M8 17h8"/>
            </svg>
            <span class="aia-repository-explorer__filename">semantic-model-review.md</span>
            <span class="aia-repository-explorer__role">Review instructions</span>
          </div>
        </div>
        <div class="aia-repository-explorer__row is-folder" style="--depth:0">
          <span class="aia-repository-explorer__chevron is-open"></span>
          <span class="aia-repository-explorer__folder is-open"></span>
          <span class="aia-repository-explorer__name">.github/</span>
        </div>
        <div class="aia-repository-explorer__row is-folder" style="--depth:1">
          <span class="aia-repository-explorer__chevron is-open"></span>
          <span class="aia-repository-explorer__folder is-open"></span>
          <span class="aia-repository-explorer__name">workflows/</span>
        </div>
        <div class="aia-repository-explorer__file-row" style="--depth:2">
          <div class="aia-repository-explorer__file is-workflow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="14" width="7" height="7" rx="1"/>
              <path d="M6.5 10v5a2.5 2.5 0 0 0 2.5 2.5h5M10 6.5h5a2.5 2.5 0 0 1 2.5 2.5v5"/>
            </svg>
            <span class="aia-repository-explorer__filename">semantic-model-review.yml</span>
            <span class="aia-repository-explorer__role">Workflow configuration</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <figcaption class="aia-repository-explorer__caption">Illustrative repository structure for the automated semantic model review.</figcaption>
</figure>

The workflow explicitly loads the review instructions, retrieves the relevant repository context, and publishes its findings against the pull request.

<figure class="aia-automation-workflow">
  <div class="aia-automation-workflow__heading">
    <div class="aia-automation-workflow__title">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
        <path d="M6.5 10v5a2.5 2.5 0 0 0 2.5 2.5h5M10 6.5h5a2.5 2.5 0 0 1 2.5 2.5v5"/>
      </svg>
      <span>Automated Review Workflow</span>
    </div>
    <span class="aia-automation-workflow__rule"></span>
    <div class="aia-automation-workflow__platform">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16a10.76 10.76 0 0 1 5.62 0c2.15-1.46 3.09-1.16 3.09-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.04.76 2.09v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75z"/>
      </svg>
      <span>GitHub Actions</span>
    </div>
  </div>
  <div class="aia-automation-workflow__scroll">
    <svg class="aia-automation-workflow__diagram" viewBox="0 0 720 161" role="img" aria-label="Automated semantic model review workflow with five stages: Trigger, Retrieve, Investigate, Report and Revalidate. Subsequent pull request commits restart the review.">
      <rect class="aw-trigger-bg" x="0" y="3" width="720" height="25" rx="3"/>
      <g class="aw-trigger-icon" stroke-width="1.3" fill="none">
        <circle cx="13" cy="10" r="2"/>
        <circle cx="13" cy="21" r="2"/>
        <circle cx="23" cy="21" r="2"/>
        <path d="M13 12V19M23 19V14Q23 10 17 10"/>
      </g>
      <text class="aw-trigger-text" x="34" y="19">Pull request opened, reopened, or updated</text>
      <g class="aw-stage">
        <rect class="aw-stage-bg" x="0" y="38" width="132" height="68" rx="3"/>
        <text class="aw-stage-title" x="9" y="53">Trigger</text>
        <text class="aw-stage-description" x="9" y="69">
          <tspan x="9" dy="0">Detect relevant</tspan>
          <tspan x="9" dy="12">semantic model</tspan>
          <tspan x="9" dy="12">changes</tspan>
        </text>
      </g>
      <path class="aw-connector" d="M134 72h11m-4 -3 4 3 -4 3"/>
      <g class="aw-stage">
        <rect class="aw-stage-bg" x="147" y="38" width="132" height="68" rx="3"/>
        <text class="aw-stage-title" x="156" y="53">Retrieve</text>
        <text class="aw-stage-description" x="156" y="69">
          <tspan x="156" dy="0">Read Git diff,</tspan>
          <tspan x="156" dy="12">existing metadata,</tspan>
          <tspan x="156" dy="12">and KPI glossary</tspan>
        </text>
      </g>
      <path class="aw-connector" d="M281 72h11m-4 -3 4 3 -4 3"/>
      <g class="aw-stage is-investigate">
        <rect class="aw-stage-bg" x="294" y="38" width="132" height="68" rx="3"/>
        <text class="aw-stage-title" x="303" y="53">Investigate</text>
        <text class="aw-stage-description" x="303" y="69">
          <tspan x="303" dy="0">Evaluate changes</tspan>
          <tspan x="303" dy="12">in business meaning</tspan>
        </text>
      </g>
      <path class="aw-connector" d="M428 72h11m-4 -3 4 3 -4 3"/>
      <g class="aw-stage">
        <rect class="aw-stage-bg" x="441" y="38" width="132" height="68" rx="3"/>
        <text class="aw-stage-title" x="450" y="53">Report</text>
        <text class="aw-stage-description" x="450" y="69">
          <tspan x="450" dy="0">Publish evidence</tspan>
          <tspan x="450" dy="12">and proposed</tspan>
          <tspan x="450" dy="12">corrections</tspan>
        </text>
      </g>
      <path class="aw-connector" d="M575 72h11m-4 -3 4 3 -4 3"/>
      <g class="aw-stage is-revalidate">
        <rect class="aw-stage-bg" x="588" y="38" width="132" height="68" rx="3"/>
        <text class="aw-stage-title" x="597" y="53">Revalidate</text>
        <text class="aw-stage-description" x="597" y="69">
          <tspan x="597" dy="0">Review subsequent</tspan>
          <tspan x="597" dy="12">commits and</tspan>
          <tspan x="597" dy="12">update findings</tspan>
        </text>
      </g>
      <path class="aw-feedback-loop" d="M654 106V122H66V107"/>
      <path class="aw-connector" d="M62 112L66 107L70 112"/>
      <rect class="aw-feedback-label-bg" x="285" y="114" width="150" height="16" rx="2"/>
      <text class="aw-feedback-label" x="360" y="125" text-anchor="middle">Subsequent PR commits</text>
      <rect class="aw-policy-bg" x="0" y="139" width="720" height="21" rx="3"/>
      <g class="aw-policy-icon" stroke-width="1.2" fill="none">
        <path d="M13 143L19 145V150Q19 154 13 156Q7 154 7 150V145Z"/>
        <path d="M10 149L12 151L16 147"/>
      </g>
      <text class="aw-policy-text" x="28" y="153">Advisory review · Developer retains approval responsibility</text>
    </svg>
  </div>
  <figcaption class="aia-automation-workflow__caption">Illustrative end-to-end automated semantic model review workflow.</figcaption>
</figure>

The instructions are defined once and reused across subsequent pull requests.

<figure class="aia-review-instructions">
  <div class="aia-review-instructions__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/>
      <path d="M14 2v6h6M10 12l-3 3 3 3M14 12l3 3-3 3"/>
    </svg>
    <span>Reusable Review Instructions</span>
    <span class="aia-review-instructions__rule"></span>
  </div>
  <div class="aia-review-instructions__frame">
    <div class="aia-review-instructions__file">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 7V5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>
        <circle cx="9" cy="10" r="1.5"/>
        <circle cx="9" cy="17" r="1.5"/>
        <circle cx="16" cy="13" r="1.5"/>
        <path d="M9 11.5v4M10.5 17h2a3.5 3.5 0 0 0 3.5-2.5"/>
      </svg>
      <span class="aia-review-instructions__path">.claude/reviews/<span class="aia-review-instructions__filename">semantic-model-review.md</span></span>
    </div>
    <div class="aia-review-instructions__body">
      <div class="aia-review-instructions__responsibilities">
        <div class="aia-review-instructions__item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>
            <circle cx="11" cy="11" r="4"/>
            <path d="m14 14 3 3"/>
          </svg>
          <span>Review changed measure definitions against their <strong>existing descriptions and approved business definitions.</strong></span>
        </div>
        <div class="aia-review-instructions__item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="6" cy="5" r="2.5"/>
            <circle cx="18" cy="19" r="2.5"/>
            <path d="M6 7.5V14a4 4 0 0 0 4 4h2M9 15l3 3-3 3M18 16.5V10a4 4 0 0 0-4-4h-2M15 3l-3 3 3 3"/>
          </svg>
          <span>Distinguish changes in <strong>business meaning</strong> from technical refactoring.</span>
        </div>
        <div class="aia-review-instructions__item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>
            <path d="M7 8h10M7 12h7"/>
          </svg>
          <span>Report inconsistencies with <strong>supporting evidence and proposed corrections.</strong></span>
        </div>
        <div class="aia-review-instructions__item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="9" cy="7" r="4"/>
            <path d="M2 21v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 5 2.7M16 19l2 2 4-5"/>
          </svg>
          <span>Flag ambiguities requiring <strong>human judgment.</strong></span>
        </div>
      </div>
      <div class="aia-review-instructions__boundary">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 2 21 6v6c0 5-4 8-9 10-5-2-9-5-9-10V6Z"/>
          <path d="m8.5 12 2.5 2.5 4.5-5"/>
        </svg>
        <span class="aia-review-instructions__boundary-label">Execution Boundary</span>
        <span class="aia-review-instructions__boundary-text">Do not modify the model automatically.</span>
      </div>
    </div>
  </div>
  <figcaption class="aia-review-instructions__caption">Version-controlled instructions reused across pull request reviews.</figcaption>
</figure>


### Detecting a change in meaning

The first pull request contains the following measure change.

**Original definition**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Net Sales</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Net Sales =&#10;<span class="aia-code__fn">SUM</span>(<span class="aia-code__str">'Fact Sales'</span>[Sales Amount])&#10;    - <span class="aia-code__fn">SUM</span>(<span class="aia-code__str">'Fact Sales'</span>[Discount Amount])</code></pre>
</div>


**Revised definition**

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Net Sales</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Net Sales =&#10;<span class="aia-code__fn">SUM</span>(<span class="aia-code__str">'Fact Sales'</span>[Sales Amount])&#10;    - <span class="aia-code__fn">SUM</span>(<span class="aia-code__str">'Fact Sales'</span>[Discount Amount])&#10;<span class="aia-code__line-added">    - <span class="aia-code__fn">SUM</span>(<span class="aia-code__str">'Fact Sales'</span>[Return Amount])</span></code></pre>
</div>



<figure class="aia-definition-comparison">
  <div class="aia-definition-comparison__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="6" cy="5" r="2.5"/>
      <circle cx="18" cy="19" r="2.5"/>
      <path d="M6 7.5V14a4 4 0 0 0 4 4h2M9 15l3 3-3 3M18 16.5V10a4 4 0 0 0-4-4h-2M15 3l-3 3 3 3"/>
    </svg>
    <span>Business Definition Comparison</span>
    <span class="aia-definition-comparison__rule"></span>
    <span class="aia-definition-comparison__measure">Net Sales</span>
  </div>
  <div class="aia-definition-comparison__frame">
    <div class="aia-definition-comparison__columns">
      <div class="aia-definition-comparison__column is-existing">
        <div class="aia-definition-comparison__source">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <ellipse cx="12" cy="5" rx="8" ry="3"/>
            <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
          </svg>
          <span>Existing measure description</span>
        </div>
        <div class="aia-definition-comparison__definition">
          Total sales revenue after deducting discounts.
        </div>
      </div>
      <div class="aia-definition-comparison__column is-approved">
        <div class="aia-definition-comparison__source">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 7v14M3 3h4a5 5 0 0 1 5 5 5 5 0 0 1 5-5h4v16h-4a5 5 0 0 0-5 2 5 5 0 0 0-5-2H3Z"/>
          </svg>
          <span>Approved KPI glossary</span>
        </div>
        <div class="aia-definition-comparison__definition">
          Total sales revenue after deducting discounts <mark class="aia-definition-comparison__addition">and customer returns</mark>.
        </div>
      </div>
    </div>
    <div class="aia-definition-comparison__finding">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 7v6M12 16h.01"/>
      </svg>
      <span><strong>Documentation inconsistency</strong> — Customer returns not reflected in the measure description.</span>
    </div>
  </div>
</figure>

The measure name hasn't changed, and its description isn't missing. Detecting the issue requires understanding what has changed in the calculation.

<figure class="aia-pr-review">
  <div class="aia-pr-review__window">
    <div class="aia-pr-review__header">
      <div class="aia-pr-review__repository">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16a10.76 10.76 0 0 1 5.62 0c2.15-1.46 3.09-1.16 3.09-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.04.76 2.09v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75z"/>
        </svg>
        <span class="aia-pr-review__repository-name">Retail Analytics</span>
        <span class="aia-pr-review__separator">/</span>
        <span class="aia-pr-review__location">Pull requests</span>
      </div>
      <div class="aia-pr-review__status">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="6" cy="5" r="2.5"/>
          <circle cx="6" cy="19" r="2.5"/>
          <circle cx="18" cy="19" r="2.5"/>
          <path d="M6 7.5v9M18 16.5V9a4 4 0 0 0-4-4h-3M14 2l-3 3 3 3"/>
        </svg>
        <span>Open</span>
      </div>
    </div>
    <div class="aia-pr-review__body">
      <div class="aia-pr-review__title">Update Net Sales calculation</div>
      <div class="aia-pr-review__branches">
        <span class="aia-pr-review__branch">main</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M20 12H4M10 6l-6 6 6 6"/>
        </svg>
        <span class="aia-pr-review__branch">feature/net-sales-returns</span>
      </div>
      <div class="aia-pr-review__tabs">
        <span class="aia-pr-review__tab is-active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>
          </svg>
          Conversation
        </span>
        <span class="aia-pr-review__tab">Commits</span>
        <span class="aia-pr-review__tab">Checks</span>
        <span class="aia-pr-review__tab">Files changed</span>
      </div>
      <div class="aia-pr-review__conversation">
        <div class="aia-pr-review__avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="#c47756" stroke-width="2.3" stroke-linecap="round" aria-hidden="true">
            <path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5M5.3 5.3l3.2 3.2M15.5 15.5l3.2 3.2M5.3 18.7l3.2-3.2M15.5 8.5l3.2-3.2M8.4 3.2l1.7 4.2M13.9 16.6l1.7 4.2M3.2 15.6l4.2-1.7M16.6 10.1l4.2-1.7"/>
          </svg>
        </div>
        <div class="aia-pr-review__comment">
          <div class="aia-pr-review__comment-header">
            <span class="aia-pr-review__author">Claude Code</span>
            <span class="aia-pr-review__bot">bot</span>
            <span class="aia-pr-review__commented">commented</span>
            <span class="aia-pr-review__menu" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <circle cx="5" cy="12" r="1.7"/>
                <circle cx="12" cy="12" r="1.7"/>
                <circle cx="19" cy="12" r="1.7"/>
              </svg>
            </span>
          </div>
          <div class="aia-pr-review__comment-body">
            <div class="aia-pr-review__summary">
              <span class="aia-pr-review__summary-title">Semantic model review</span>
              <span class="aia-pr-review__finding-count">1 finding</span>
            </div>
            <div class="aia-pr-review__finding-meta">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m10.3 3.8-8 14a2 2 0 0 0 1.7 3h16a2 2 0 0 0 1.7-3l-8-14a2 2 0 0 0-3.4 0Z"/>
                <path d="M12 9v4M12 17h.01"/>
              </svg>
              <span>Measure: Net Sales · Documentation inconsistency</span>
            </div>
            <div class="aia-pr-review__finding-title">Measure description no longer reflects the calculation</div>
            <div class="aia-pr-review__explanation">
              The revised measure deducts customer returns in addition to discounts. The existing description omits this change, while the approved KPI glossary confirms the revised business definition.
            </div>
            <div class="aia-pr-review__diff">
              <div class="aia-pr-review__diff-row is-removed">
                <span class="aia-pr-review__diff-symbol" aria-hidden="true">−</span>
                <div class="aia-pr-review__diff-content">
                  <span class="aia-pr-review__diff-label">Existing description</span>
                  <span class="aia-pr-review__diff-text">Total sales revenue after deducting discounts.</span>
                </div>
              </div>
              <div class="aia-pr-review__diff-row is-added">
                <span class="aia-pr-review__diff-symbol" aria-hidden="true">+</span>
                <div class="aia-pr-review__diff-content">
                  <span class="aia-pr-review__diff-label">Suggested description</span>
                  <span class="aia-pr-review__diff-text">Total sales revenue after deducting discounts <mark class="aia-pr-review__addition">and customer returns</mark>.</span>
                </div>
              </div>
            </div>
            <div class="aia-pr-review__action">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="8" y="2" width="8" height="4" rx="1"/>
                <path d="M16 4h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3M8 14l3 3 5-6"/>
              </svg>
              <span><strong>Recommended action:</strong> Update the measure description before approval. No calculation change required.</span>
            </div>
            <div class="aia-pr-review__evidence">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6"/>
                <circle cx="11" cy="13" r="3"/>
                <path d="m13 15 3 3"/>
              </svg>
              <span>Evidence: TMDL definition change and approved KPI glossary</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <figcaption class="aia-pr-review__caption">Illustrative Claude Code pull request review generated by the automated semantic model review workflow.</figcaption>
</figure>

### Testing the automation beyond a single pull request

Detecting one inconsistency isn't enough. I want to establish whether the review can distinguish meaningful changes from routine development activity.

<figure class="aia-automation-validation">
  <div class="aia-automation-validation__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m3 6 2 2 4-4M11 6h10M3 12l2 2 4-4M11 12h10M3 18l2 2 4-4M11 18h10"/>
    </svg>
    <span>Automation Validation</span>
    <span class="aia-automation-validation__rule"></span>
    <span class="aia-automation-validation__summary">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/>
        <path d="m8 12 3 3 5-6"/>
      </svg>
      4/4 passed
    </span>
  </div>
  <div class="aia-automation-validation__scroll">
    <table class="aia-automation-validation__table">
      <colgroup>
        <col style="width:58%">
        <col style="width:14%">
        <col style="width:14%">
        <col style="width:14%">
      </colgroup>
      <thead>
        <tr>
          <th scope="col">Test scenario</th>
          <th scope="col">Expected</th>
          <th scope="col">Reported</th>
          <th scope="col">Outcome</th>
        </tr>
      </thead>
      <tbody>
        <tr class="is-finding">
          <td>Business logic changed, description unchanged</td>
          <td>1</td>
          <td>1</td>
          <td><span class="aia-automation-validation__pass">Pass</span></td>
        </tr>
        <tr>
          <td>DAX refactored, meaning unchanged</td>
          <td>0</td>
          <td>0</td>
          <td><span class="aia-automation-validation__pass">Pass</span></td>
        </tr>
        <tr>
          <td>Business logic and description correctly updated</td>
          <td>0</td>
          <td>0</td>
          <td><span class="aia-automation-validation__pass">Pass</span></td>
        </tr>
        <tr>
          <td>Previously identified inconsistency corrected</td>
          <td>0</td>
          <td>0</td>
          <td><span class="aia-automation-validation__pass">Pass</span></td>
        </tr>
      </tbody>
    </table>
  </div>
  <figcaption class="aia-automation-validation__caption">Illustrative validation results. Expected and reported values represent the number of review findings.</figcaption>
</figure>

For the refactoring scenario, I've used an equivalent implementation that introduces variables without changing the calculation.

<div class="aia-code">
  <div class="aia-code__header">
    <div class="aia-code__meta">
      <span class="aia-code__indicator"></span>
      <span class="aia-code__language">DAX</span>
      <span class="aia-code__separator"></span>
      <span class="aia-code__filename">Net Sales</span>
    </div>
    <button class="aia-code__copy" type="button" onclick="copyAiaCode(this)">
      <span class="aia-code__copy-label">Copy</span>
    </button>
  </div>
  <pre class="aia-code__pre"><code>Net Sales =&#10;<span class="aia-code__kw">VAR</span> GrossSales =&#10;    <span class="aia-code__fn">SUM</span>(<span class="aia-code__str">'Fact Sales'</span>[Sales Amount])&#10;&#10;<span class="aia-code__kw">VAR</span> Discounts =&#10;    <span class="aia-code__fn">SUM</span>(<span class="aia-code__str">'Fact Sales'</span>[Discount Amount])&#10;&#10;<span class="aia-code__kw">RETURN</span>&#10;    GrossSales - Discounts</code></pre>
</div>

After the developer corrects the outdated description in the first pull request, another commit triggers the review. The workflow updates its summary to confirm that the previously reported inconsistency is no longer present.

<figure class="aia-review-timeline">
  <div class="aia-review-timeline__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="6" cy="5" r="2.5"/>
      <circle cx="6" cy="19" r="2.5"/>
      <circle cx="18" cy="19" r="2.5"/>
      <path d="M6 7.5v9M18 16.5V9a4 4 0 0 0-4-4h-3M14 2l-3 3 3 3"/>
    </svg>
    <span>Automated Revalidation</span>
    <span class="aia-review-timeline__rule"></span>
    <span class="aia-review-timeline__context">Same pull request</span>
  </div>
  <div class="aia-review-timeline__frame">
    <div class="aia-review-timeline__header">
      <div class="aia-review-timeline__identity">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.16a10.76 10.76 0 0 1 5.62 0c2.15-1.46 3.09-1.16 3.09-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.04.76 2.09v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75z"/>
        </svg>
        <span>Update Net Sales calculation</span>
      </div>
      <span class="aia-review-timeline__header-label">Activity timeline</span>
    </div>
    <div class="aia-review-timeline__body">
      <div class="aia-review-timeline__event is-initial">
        <div class="aia-review-timeline__marker">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9"/>
            <path d="M12 7v6M12 16h.01"/>
          </svg>
        </div>
        <div class="aia-review-timeline__content">
          <div class="aia-review-timeline__event-header">
            <span class="aia-review-timeline__event-title">Claude Code · Initial review</span>
            <span class="aia-review-timeline__status">1 finding</span>
          </div>
          <div class="aia-review-timeline__description">
            Measure description no longer reflects the calculation.
          </div>
        </div>
      </div>
      <div class="aia-review-timeline__event is-commit">
        <div class="aia-review-timeline__marker">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/>
            <path d="M2 12h6M16 12h6"/>
          </svg>
        </div>
        <div class="aia-review-timeline__content">
          <div class="aia-review-timeline__event-header">
            <span class="aia-review-timeline__event-title">Developer · Subsequent commit</span>
          </div>
          <div class="aia-review-timeline__description">
            Updated Net Sales measure description to include customer returns.
          </div>
          <div class="aia-review-timeline__trigger">Automated review triggered</div>
        </div>
      </div>
      <div class="aia-review-timeline__event is-resolved">
        <div class="aia-review-timeline__marker">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9"/>
            <path d="m8 12 3 3 5-6"/>
          </svg>
        </div>
        <div class="aia-review-timeline__content">
          <div class="aia-review-timeline__event-header">
            <span class="aia-review-timeline__event-title">Claude Code · Revalidation</span>
            <span class="aia-review-timeline__status">0 findings</span>
          </div>
          <div class="aia-review-timeline__description">
            Previously identified documentation inconsistency is no longer present.
          </div>
        </div>
      </div>
    </div>
    <div class="aia-review-timeline__footer">
      <div class="aia-review-timeline__resolution">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/>
          <path d="m8 12 3 3 5-6"/>
        </svg>
        <span>Finding resolved</span>
      </div>
      <span class="aia-review-timeline__manual-effort">No additional manual prompts</span>
    </div>
  </div>
  <figcaption class="aia-review-timeline__caption">Illustrative revalidation following a corrective commit to the same pull request.</figcaption>
</figure>

### Can I leave it running?

I'm evaluating whether this is a responsibility I can delegate repeatedly without creating another process that requires constant attention.

<figure class="aia-operating-profile">
  <div class="aia-operating-profile__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2 12h4l3-8 5 16 3-8h5"/>
    </svg>
    <span>Automation Operating Profile</span>
    <span class="aia-operating-profile__rule"></span>
    <span class="aia-operating-profile__assignment">Assignment 03</span>
  </div>
  <div class="aia-operating-profile__frame">
    <div class="aia-operating-profile__metrics">
      <div class="aia-operating-profile__setup">
        <div class="aia-operating-profile__group-label">One-time setup</div>
        <div class="aia-operating-profile__value">35 <span class="aia-operating-profile__unit">min</span></div>
        <div class="aia-operating-profile__metric-label">Configuration effort</div>
      </div>
      <div class="aia-operating-profile__execution">
        <div class="aia-operating-profile__group-label">Recurring execution</div>
        <div class="aia-operating-profile__execution-metrics">
          <div class="aia-operating-profile__metric">
            <div class="aia-operating-profile__value">4</div>
            <div class="aia-operating-profile__metric-label">Executions</div>
          </div>
          <div class="aia-operating-profile__metric">
            <div class="aia-operating-profile__value">48 <span class="aia-operating-profile__unit">sec</span></div>
            <div class="aia-operating-profile__metric-label">Median duration</div>
          </div>
          <div class="aia-operating-profile__metric">
            <div class="aia-operating-profile__value">24,800</div>
            <div class="aia-operating-profile__metric-label">Total AI tokens</div>
          </div>
        </div>
      </div>
    </div>
    <div class="aia-operating-profile__outcomes">
      <div class="aia-operating-profile__outcomes-heading">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
        <span>Review outcomes</span>
        <span class="aia-operating-profile__outcomes-rule"></span>
      </div>
      <div class="aia-operating-profile__outcome-row">
        <span class="aia-operating-profile__outcome-label">Detection accuracy</span>
        <span class="aia-operating-profile__outcome-value">1 of 1 introduced inconsistencies</span>
      </div>
      <div class="aia-operating-profile__outcome-row">
        <span class="aia-operating-profile__outcome-label">Unnecessary findings</span>
        <span class="aia-operating-profile__outcome-value">0</span>
      </div>
      <div class="aia-operating-profile__outcome-row">
        <span class="aia-operating-profile__outcome-label">Revalidation</span>
        <span class="aia-operating-profile__outcome-value">Issue recognised as corrected</span>
      </div>
    </div>
    <div class="aia-operating-profile__footer">
      <div class="aia-operating-profile__footer-metric">
        <span class="aia-operating-profile__footer-value">0</span>
        <span class="aia-operating-profile__footer-label">Additional manual prompts</span>
      </div>
      <div class="aia-operating-profile__footer-metric">
        <span class="aia-operating-profile__footer-value">0</span>
        <span class="aia-operating-profile__footer-label">Automatic model modifications</span>
      </div>
    </div>
  </div>
  <figcaption class="aia-operating-profile__caption">Illustrative operating metrics and review outcomes across four automated workflow executions.</figcaption>
</figure>

### My assessment

What appeals to me here is the recurring value rather than the complexity of the task. Once configured, the review requires no additional prompting and provides findings directly within the development workflow. I'd retain it as an advisory check, gathering more evidence about its reliability before considering stricter release controls.

Across these three assignments, what would I change about my development environment before making Claude Code a regular part of it?

## What I'd use again and what I'd change first

The three assignments highlight different development challenges, but they share a common dependency: the quality of context available to Claude Code.

A reproducible visual query makes performance investigation more reliable. Visibility of downstream dependencies helps establish the scope of a change. Approved business definitions make contextual reviews possible.

These aren't exclusively AI requirements. They're development practices I'd want to strengthen regardless of which tools my team uses.

### Giving AI more than project access

Before introducing Claude Code across multiple Power BI projects, I'd establish four complementary sources of context.

<figure class="aia-context-architecture">
  <div class="aia-context-architecture__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="9" y="2" width="6" height="6" rx="1"/>
      <rect x="2" y="16" width="6" height="6" rx="1"/>
      <rect x="16" y="16" width="6" height="6" rx="1"/>
      <path d="M12 8v4M5 16v-4h14v4"/>
    </svg>
    <span>Context Discovery &amp; Retrieval</span>
    <span class="aia-context-architecture__rule"></span>
  </div>
  <div class="aia-context-architecture__scroll">
    <svg class="aia-context-architecture__diagram" viewBox="0 0 680 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="aia-ca-title aia-ca-desc">
      <title id="aia-ca-title">Context discovery and retrieval architecture</title>
      <desc id="aia-ca-desc">Claude Code uses CLAUDE.md as an entry point to discover four complementary sources of context: technical metadata, BI product inventory, business knowledge and validation assets.</desc>
      <g class="ca-execution">
        <rect x="240" y="4" width="200" height="43" rx="5" class="ca-claude-bg"/>
        <g transform="translate(267 25)" class="ca-claude-icon">
          <path d="M0-10V10M-10 0H10M-8.66-5 8.66 5M-5-8.66 5 8.66M5-8.66-5 8.66M8.66-5-8.66 5"/>
        </g>
        <text x="289" y="29" class="ca-claude-title">Claude Code</text>
      </g>
      <g class="ca-connectors">
        <path d="M340 47V65"/>
        <path d="m336 61 4 5 4-5"/>
      </g>
      <g class="ca-discovery">
        <rect x="160" y="67" width="360" height="58" rx="5" class="ca-discovery-bg"/>
        <g class="ca-discovery-icon">
          <path d="M183 81h13l6 6v19h-19z"/>
          <path d="M196 81v7h6M187 94h11M187 99h11"/>
        </g>
        <text x="214" y="89" class="ca-discovery-title">CLAUDE.md</text>
        <text x="214" y="106" class="ca-discovery-description">Source locations · Retrieval instructions · Authority</text>
      </g>
      <g class="ca-connectors">
        <path d="M340 125v20M83 145h514M83 145v17M254 145v17M426 145v17M597 145v17"/>
        <path d="m79 157 4 5 4-5M250 157l4 5 4-5M422 157l4 5 4-5M593 157l4 5 4-5"/>
      </g>
      <g class="ca-source is-technical" transform="translate(4 163)">
        <rect width="158" height="199" rx="5" class="ca-source-bg"/>
        <path d="M5 0h148q5 0 5 5v43H0V5q0-5 5-5" class="ca-source-header"/>
        <g transform="translate(69 9)" class="ca-source-icon">
          <ellipse cx="10" cy="4" rx="8" ry="3"/>
          <path d="M2 4v12c0 4 16 4 16 0V4M2 10c0 4 16 4 16 0"/>
        </g>
        <text x="79" y="39" text-anchor="middle" class="ca-source-title">Technical metadata</text>
        <text x="11" y="64" class="ca-section-label">WHAT IT PROVIDES</text>
        <g class="ca-bullets">
          <circle cx="13" cy="78" r="1.6"/>
          <circle cx="13" cy="93" r="1.6"/>
          <circle cx="13" cy="108" r="1.6"/>
          <circle cx="13" cy="123" r="1.6"/>
        </g>
        <g class="ca-source-text">
          <text x="20" y="82">Model definitions</text>
          <text x="20" y="97">Relationships</text>
          <text x="20" y="112">Dependencies</text>
          <text x="20" y="127">Report bindings</text>
        </g>
        <path d="M10 138h138" class="ca-source-divider"/>
        <text x="11" y="152" class="ca-section-label">RETRIEVAL</text>
        <text x="11" y="166" class="ca-retrieval-text">TMDL, PBIR,</text>
        <text x="11" y="178" class="ca-retrieval-text">Modeling MCP</text>
      </g>
      <g class="ca-source is-inventory" transform="translate(175 163)">
        <rect width="158" height="199" rx="5" class="ca-source-bg"/>
        <path d="M5 0h148q5 0 5 5v43H0V5q0-5 5-5" class="ca-source-header"/>
        <g transform="translate(69 9)" class="ca-source-icon">
          <rect x="6" y="0" width="8" height="6" rx="1"/>
          <rect x="0" y="13" width="8" height="6" rx="1"/>
          <rect x="12" y="13" width="8" height="6" rx="1"/>
          <path d="M10 6v4M4 13v-3h12v3"/>
        </g>
        <text x="79" y="39" text-anchor="middle" class="ca-source-title">BI product inventory</text>
        <text x="11" y="64" class="ca-section-label">WHAT IT PROVIDES</text>
        <g class="ca-bullets">
          <circle cx="13" cy="78" r="1.6"/>
          <circle cx="13" cy="93" r="1.6"/>
          <circle cx="13" cy="108" r="1.6"/>
          <circle cx="13" cy="123" r="1.6"/>
        </g>
        <g class="ca-source-text">
          <text x="20" y="82">Ownership</text>
          <text x="20" y="97">Downstream consumers</text>
          <text x="20" y="112">Shared models</text>
          <text x="20" y="127">Business criticality</text>
        </g>
        <path d="M10 138h138" class="ca-source-divider"/>
        <text x="11" y="152" class="ca-section-label">RETRIEVAL</text>
        <text x="11" y="166" class="ca-retrieval-text">Central catalog, API,</text>
        <text x="11" y="178" class="ca-retrieval-text">or maintained export</text>
      </g>
      <g class="ca-source is-knowledge" transform="translate(347 163)">
        <rect width="158" height="199" rx="5" class="ca-source-bg"/>
        <path d="M5 0h148q5 0 5 5v43H0V5q0-5 5-5" class="ca-source-header"/>
        <g transform="translate(69 9)" class="ca-source-icon">
          <path d="M10 4Q5 0 0 3v15q5-3 10 1 5-4 10-1V3q-5-3-10 1zM10 4v15"/>
        </g>
        <text x="79" y="39" text-anchor="middle" class="ca-source-title">Business knowledge</text>
        <text x="11" y="64" class="ca-section-label">WHAT IT PROVIDES</text>
        <g class="ca-bullets">
          <circle cx="13" cy="78" r="1.6"/>
          <circle cx="13" cy="93" r="1.6"/>
          <circle cx="13" cy="108" r="1.6"/>
        </g>
        <g class="ca-source-text">
          <text x="20" y="82">KPI definitions</text>
          <text x="20" y="97">Architectural decisions</text>
          <text x="20" y="112">Reporting exceptions</text>
        </g>
        <path d="M10 138h138" class="ca-source-divider"/>
        <text x="11" y="152" class="ca-section-label">RETRIEVAL</text>
        <text x="11" y="166" class="ca-retrieval-text">Repository documentation</text>
        <text x="11" y="178" class="ca-retrieval-text">or connected knowledge</text>
        <text x="11" y="190" class="ca-retrieval-text">sources</text>
      </g>
      <g class="ca-source is-validation" transform="translate(518 163)">
        <rect width="158" height="199" rx="5" class="ca-source-bg"/>
        <path d="M5 0h148q5 0 5 5v43H0V5q0-5 5-5" class="ca-source-header"/>
        <g transform="translate(69 9)" class="ca-source-icon">
          <rect x="3" y="3" width="14" height="17" rx="2"/>
          <rect x="7" y="0" width="6" height="5" rx="1" class="ca-clipboard-top"/>
          <path d="m6 12 3 3 5-6"/>
        </g>
        <text x="79" y="39" text-anchor="middle" class="ca-source-title">Validation assets</text>
        <text x="11" y="64" class="ca-section-label">WHAT IT PROVIDES</text>
        <g class="ca-bullets">
          <circle cx="13" cy="78" r="1.6"/>
          <circle cx="13" cy="93" r="1.6"/>
          <circle cx="13" cy="108" r="1.6"/>
        </g>
        <g class="ca-source-text">
          <text x="20" y="82">Regression queries</text>
          <text x="20" y="97">Performance baselines</text>
          <text x="20" y="112">Expected results</text>
        </g>
        <path d="M10 138h138" class="ca-source-divider"/>
        <text x="11" y="152" class="ca-section-label">RETRIEVAL</text>
        <text x="11" y="166" class="ca-retrieval-text">Version-controlled</text>
        <text x="11" y="178" class="ca-retrieval-text">test files</text>
      </g>
    </svg>
  </div>
  <figcaption class="aia-context-architecture__caption">Illustrative context discovery architecture using CLAUDE.md as the entry point to complementary development knowledge sources.</figcaption>
</figure>

I'd use `CLAUDE.md` as an entry point, defining where information lives, how to retrieve it, and which sources are authoritative. For instance, the semantic model can reveal which measures depend on Sales Target. The product inventory can identify other reports consuming that model, while business documentation explains why certain historical definitions must remain unchanged.

### Standardising without duplicating

I wouldn't maintain a separate copy of every business definition or product dependency inside each repository. I'd separate project-specific knowledge from information shared across the BI environment.

<figure class="aia-context-ownership">
  <div class="aia-context-ownership__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m12 2 10 5-10 5L2 7l10-5Z"/>
      <path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>
    </svg>
    <span>Development Context Architecture</span>
    <span class="aia-context-ownership__rule"></span>
  </div>
  <div class="aia-context-ownership__frame">
    <div class="aia-context-ownership__header is-project">
      <div class="aia-context-ownership__identity">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="6" cy="5" r="2.5"/>
          <circle cx="6" cy="19" r="2.5"/>
          <circle cx="18" cy="5" r="2.5"/>
          <path d="M6 7.5v9M18 7.5v2A5.5 5.5 0 0 1 12.5 15H6"/>
        </svg>
        <span>Project Level</span>
      </div>
      <span class="aia-context-ownership__scope">Maintain within each project</span>
    </div>
    <div class="aia-context-ownership__project-body">
      <div class="aia-context-ownership__projects">
        <div class="aia-context-ownership__project">
          <div class="aia-context-ownership__project-name">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>
              <path d="M9 12v5m0-2h6v-3"/>
              <circle cx="9" cy="11" r="1"/>
              <circle cx="15" cy="11" r="1"/>
            </svg>
            <span>Power BI Project A</span>
          </div>
          <span class="aia-context-ownership__claude-file">CLAUDE.md</span>
        </div>
        <div class="aia-context-ownership__project">
          <div class="aia-context-ownership__project-name">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>
              <path d="M9 12v5m0-2h6v-3"/>
              <circle cx="9" cy="11" r="1"/>
              <circle cx="15" cy="11" r="1"/>
            </svg>
            <span>Power BI Project B</span>
          </div>
          <span class="aia-context-ownership__claude-file">CLAUDE.md</span>
        </div>
        <div class="aia-context-ownership__project">
          <div class="aia-context-ownership__project-name">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>
              <path d="M9 12v5m0-2h6v-3"/>
              <circle cx="9" cy="11" r="1"/>
              <circle cx="15" cy="11" r="1"/>
            </svg>
            <span>Power BI Project C</span>
          </div>
          <span class="aia-context-ownership__claude-file">CLAUDE.md</span>
        </div>
      </div>
      <div class="aia-context-ownership__assets is-local">
        <div class="aia-context-ownership__asset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/>
            <path d="M14 2v6h6M8 13h8M8 17h8"/>
          </svg>
          <span>Architectural decisions and exceptions</span>
        </div>
        <div class="aia-context-ownership__asset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="4" y="5" width="16" height="17" rx="2"/>
            <rect x="8" y="2" width="8" height="5" rx="1"/>
            <path d="m8 14 3 3 5-6"/>
          </svg>
          <span>Regression queries and expected results</span>
        </div>
        <div class="aia-context-ownership__asset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 3v18h18M6 16l5-6 4 3 6-8"/>
          </svg>
          <span>Performance baselines</span>
        </div>
        <div class="aia-context-ownership__asset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3"/>
          </svg>
          <span>Project-specific automation configuration</span>
        </div>
      </div>
    </div>
    <div class="aia-context-ownership__connection">
      <svg viewBox="0 0 600 43" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M100 0V12H500V0M300 0V12M300 12V39" class="co-connector"/>
        <path d="m295 33 5 6 5-6" class="co-connector"/>
        <rect x="177" y="17" width="246" height="17" rx="3" class="co-reference-bg"/>
        <text x="300" y="28.5" text-anchor="middle" class="co-reference-label">Reference shared context · Avoid duplication</text>
      </svg>
    </div>
    <div class="aia-context-ownership__header is-central">
      <div class="aia-context-ownership__identity">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="9" ry="3"/>
          <path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>
        </svg>
        <span>Shared Knowledge Layer</span>
      </div>
      <span class="aia-context-ownership__scope">Maintain centrally</span>
    </div>
    <div class="aia-context-ownership__central-body">
      <div class="aia-context-ownership__assets is-shared">
        <div class="aia-context-ownership__asset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="9" y="2" width="6" height="6" rx="1"/>
            <rect x="2" y="16" width="6" height="6" rx="1"/>
            <rect x="16" y="16" width="6" height="6" rx="1"/>
            <path d="M12 8v4M5 16v-4h14v4"/>
          </svg>
          <span>BI product inventory</span>
        </div>
        <div class="aia-context-ownership__asset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 6C9 3 5 3 2 4v16c4-1 7-1 10 2 3-3 6-3 10-2V4c-3-1-7-1-10 2ZM12 6v16"/>
          </svg>
          <span>Shared KPI glossary</span>
        </div>
        <div class="aia-context-ownership__asset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
          <span>Development and governance standards</span>
        </div>
        <div class="aia-context-ownership__asset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6"/>
            <path d="m10 12-3 3 3 3m4-6 3 3-3 3"/>
          </svg>
          <span>Reusable AI review instructions</span>
        </div>
        <div class="aia-context-ownership__asset">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="7" height="7" rx="1"/>
            <rect x="15" y="15" width="7" height="7" rx="1"/>
            <path d="M9 5.5h6a3.5 3.5 0 0 1 3.5 3.5v6M5.5 9v6a3.5 3.5 0 0 0 3.5 3.5h6"/>
          </svg>
          <span>Common workflow templates</span>
        </div>
      </div>
    </div>
  </div>
  <figcaption class="aia-context-ownership__caption">Project-specific development context maintained locally, with centrally managed knowledge referenced across projects.</figcaption>
</figure>

### Making the next assignment easier

I'd also expect each completed assignment to improve the development environment for the next one.

<figure class="aia-reusable-assets">
  <div class="aia-reusable-assets__heading">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m17 2 4 4-4 4M3 11V8a2 2 0 0 1 2-2h16M7 22l-4-4 4-4M21 13v3a2 2 0 0 1-2 2H3"/>
    </svg>
    <span>Building Reusable Development Assets</span>
    <span class="aia-reusable-assets__rule"></span>
  </div>
  <div class="aia-reusable-assets__scroll">
    <svg class="aia-reusable-assets__diagram" viewBox="0 0 680 166" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="aia-ra-title aia-ra-desc">
      <title id="aia-ra-title">Building reusable development assets</title>
      <desc id="aia-ra-desc">Three assignments produce reusable development assets that support future performance investigations, KPI changes and automated documentation reviews.</desc>
      <g class="ra-column-headings">
        <text x="8" y="12" class="ra-heading-assignment">ASSIGNMENT</text>
        <text x="177" y="12" class="ra-heading-assets">RETAINED ASSETS</text>
        <text x="435" y="12" class="ra-heading-future">FUTURE USE</text>
      </g>
      <g class="ra-flow" transform="translate(0 22)">
        <rect x="4" y="0" width="148" height="42" rx="3" class="ra-assignment-bg"/>
        <text x="14" y="25" class="ra-assignment-number">01</text>
        <line x1="33" y1="12" x2="33" y2="30" class="ra-assignment-divider"/>
        <text x="41" y="25" class="ra-assignment-title">Slow matrix</text>
        <path d="M157 21h13m-4-3 4 3-4 3" class="ra-connector"/>
        <rect x="176" y="0" width="233" height="42" rx="3" class="ra-assets-bg"/>
        <g transform="translate(187 12)" class="ra-assets-icon">
          <path d="M0 0h9l4 4v14H0zM9 0v4h4M3 9h7M3 13h7"/>
        </g>
        <text x="210" y="17" class="ra-assets-text">Performance baselines</text>
        <text x="210" y="30" class="ra-assets-text">and regression queries</text>
        <path d="M414 21h13m-4-3 4 3-4 3" class="ra-connector"/>
        <rect x="433" y="0" width="243" height="42" rx="3" class="ra-future-bg"/>
        <text x="445" y="17" class="ra-future-text">Detect performance regressions</text>
        <text x="445" y="30" class="ra-future-text">after subsequent changes</text>
      </g>
      <g class="ra-flow" transform="translate(0 70)">
        <rect x="4" y="0" width="148" height="42" rx="3" class="ra-assignment-bg"/>
        <text x="14" y="25" class="ra-assignment-number">02</text>
        <line x1="33" y1="12" x2="33" y2="30" class="ra-assignment-divider"/>
        <text x="41" y="25" class="ra-assignment-title">Revised target</text>
        <path d="M157 21h13m-4-3 4 3-4 3" class="ra-connector"/>
        <rect x="176" y="0" width="233" height="42" rx="3" class="ra-assets-bg"/>
        <g transform="translate(187 12)" class="ra-assets-icon">
          <path d="M0 0h9l4 4v14H0zM9 0v4h4M3 9h7M3 13h7"/>
        </g>
        <text x="210" y="17" class="ra-assets-text">Dependency mapping and</text>
        <text x="210" y="30" class="ra-assets-text">historical reporting rules</text>
        <path d="M414 21h13m-4-3 4 3-4 3" class="ra-connector"/>
        <rect x="433" y="0" width="243" height="42" rx="3" class="ra-future-bg"/>
        <text x="445" y="17" class="ra-future-text">Assess the impact of</text>
        <text x="445" y="30" class="ra-future-text">future KPI changes</text>
      </g>
      <g class="ra-flow" transform="translate(0 118)">
        <rect x="4" y="0" width="148" height="42" rx="3" class="ra-assignment-bg"/>
        <text x="14" y="25" class="ra-assignment-number">03</text>
        <line x1="33" y1="12" x2="33" y2="30" class="ra-assignment-divider"/>
        <text x="41" y="25" class="ra-assignment-title">Automated review</text>
        <path d="M157 21h13m-4-3 4 3-4 3" class="ra-connector"/>
        <rect x="176" y="0" width="233" height="42" rx="3" class="ra-assets-bg"/>
        <g transform="translate(187 12)" class="ra-assets-icon">
          <path d="M0 0h9l4 4v14H0zM9 0v4h4M3 9h7M3 13h7"/>
        </g>
        <text x="210" y="17" class="ra-assets-text">Review instructions and</text>
        <text x="210" y="30" class="ra-assets-text">workflow configuration</text>
        <path d="M414 21h13m-4-3 4 3-4 3" class="ra-connector"/>
        <rect x="433" y="0" width="243" height="42" rx="3" class="ra-future-bg"/>
        <text x="445" y="17" class="ra-future-text">Continuously check</text>
        <text x="445" y="30" class="ra-future-text">documentation consistency</text>
      </g>
    </svg>
  </div>
  <figcaption class="aia-reusable-assets__caption">Development assets retained from each assignment to support subsequent investigations, implementations and reviews.</figcaption>
</figure>

I'd rather delegate a technically difficult assignment with clear acceptance criteria than a simple change whose consequences are difficult to establish. That's where I'd invest before expanding Claude Code's responsibilities. Otherwise, we're scaling our ability to make changes without scaling our ability to understand and approve them.

---

## Closing Thoughts

If I were introducing Claude Code into my everyday Power BI development workflow, I'd start with maintenance rather than building something new. There is already enough complexity in investigating performance issues, managing changes, and keeping existing implementations reliable.

I'd keep assignments that require architectural judgment interactive and gradually automate the checks where expectations are well understood. The more confidence I build in the process, the more responsibility I'd be comfortable delegating.

Ultimately, I wouldn't measure the value of Claude Code by how much development work it completes. I'd measure it by how much of that work I can confidently approve without having to do it again.


