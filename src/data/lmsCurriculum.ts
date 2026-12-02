import { LmsLesson, LmsModule } from '../types/academy';
import { AI_ANALYTICS_LESSONS } from './aiAnalyticsLessons';
import { PYTHON_LESSONS, STATISTICS_LESSONS } from './pythonAndStatsLessons';

export const LMS_MODULES: LmsModule[] = [
  {
    id: 'mod-1',
    order: 1,
    title: 'Data Analytics Foundations & Business Thinking',
    subtitle: 'What Analysts Do, Everyday KPIs, Clean Tables & Clear Answers',
    description:
      'Start here with zero prior experience. Learn what a Data Analyst actually does, how business spreadsheets and tables work, how to turn vague questions into simple numbers, spot bad data before calculating anything, and explain your answer clearly.',
    estimatedHours: 6,
    iconKey: 'business',
    prerequisites: ['None — written from scratch for complete beginners'],
    objectives: [
      'Understand what a Data Analyst does and how tables, rows, columns, and IDs represent real business events.',
      'Turn everyday business questions ("why is shipping expensive?") into clear, fair numbers (KPIs) with a top and bottom number.',
      'Break revenue and profit into simple building blocks (price, discount, cost) and pair growth goals with safety checks.',
      'Spot common data mistakes—like duplicate rows, typos, and blank cells—and present your answer clearly first.',
    ],
    labId: 'lab-operations',
    quizId: 'quiz-mod-1',
  },
  {
    id: 'mod-2',
    order: 2,
    title: 'Microsoft Excel & Spreadsheet Modeling',
    subtitle: 'Lookups, Pivot Logic, Cleaning & Financial Formulas',
    description:
      'Master spreadsheet modeling used daily by analysts: resilient lookups, conditional aggregations, text/date cleaning formulas, and unit-economics models.',
    estimatedHours: 10,
    iconKey: 'excel',
    prerequisites: ['Module 1: Data Analytics Foundations'],
    objectives: [
      'Replace brittle VLOOKUP ranges with XLOOKUP and INDEX/MATCH for two-way and exact lookups.',
      'Build summary tables using SUMIFS, COUNTIFS, AVERAGEIFS, and PivotTable logic.',
      'Standardize messy CSV exports with TRIM, PROPER, CLEAN, IFERROR, and EOMONTH.',
      'Model net revenue, gross margin %, MoM growth, and break-even thresholds accurately.',
    ],
    labId: 'lab-operations',
    quizId: 'quiz-mod-2',
  },
  {
    id: 'mod-3',
    order: 3,
    title: 'SQL for Data Analysis',
    subtitle: 'Filtering, Joins, Aggregations, CTEs & Window Functions',
    description:
      'Write clean, bug-free analytical SQL from basic row filtering through multi-table joins, multi-step CTE pipelines, and analytical window functions.',
    estimatedHours: 14,
    iconKey: 'sql',
    prerequisites: ['Module 2: Spreadsheet Modeling'],
    objectives: [
      'Filter rows safely using WHERE, NULL-aware predicates, and conditional CASE WHEN logic.',
      'Join normalized fact and dimension tables without duplicating revenue via join fan-out.',
      'Aggregate metrics cleanly with GROUP BY, HAVING, and readable WITH (CTE) pipelines.',
      'Compute rankings, running totals, and partition shares using OVER (PARTITION BY ... ORDER BY ...).',
    ],
    labId: 'lab-retail',
    quizId: 'quiz-mod-3',
  },
  {
    id: 'mod-python',
    order: 4,
    title: 'Python for Data Analysis',
    subtitle: 'Data Cleaning, pandas Pipelines, Merging & Reproducible KPIs',
    description:
      'Build repeatable analytical scripts using Python, NumPy, and pandas: clean messy strings, handle missing values, merge relational tables without fan-out, and verify summary metrics.',
    estimatedHours: 14,
    iconKey: 'python',
    prerequisites: ['Module 3: SQL for Data Analysis'],
    objectives: [
      'Normalize dirty text columns and handle missing values safely in Python and pandas.',
      'Filter, derive KPI columns, and merge fact and dimension DataFrames accurately.',
      'Compute grouped business aggregations with groupby() and vectorized NumPy stats.',
      'Reconcile Python DataFrame totals 1:1 against SQL queries and spreadsheets.',
    ],
    labId: 'lab-python',
    quizId: 'quiz-mod-python',
  },
  {
    id: 'mod-stats',
    order: 5,
    title: 'Statistics & Experimentation for Analysts',
    subtitle: 'Distributions, Probability, Hypothesis Testing & Causal Caution',
    description:
      'Apply practical statistics to business decisions: measure spread on skewed data, avoid conditional probability traps, evaluate A/B tests honestly, and separate correlation from causation.',
    estimatedHours: 10,
    iconKey: 'statistics',
    prerequisites: ['Module 4: Python for Data Analysis'],
    objectives: [
      'Choose mean vs. median and IQR vs. standard deviation based on metric skewness.',
      'Apply conditional probability and avoid base-rate fallacies in risk/fraud triage.',
      'Interpret p-values, confidence intervals, and statistical vs. practical significance.',
      'Distinguish justified descriptive findings from unsupported causal claims.',
    ],
    labId: 'lab-statistics',
    quizId: 'quiz-mod-stats',
  },
  {
    id: 'mod-4',
    order: 6,
    title: 'Data Visualization & BI Storytelling',
    subtitle: 'Chart Selection, Dashboard Design, Star Schemas & DAX',
    description:
      'Design executive-grade dashboards backed by clean star-schema models, clear chart selection rules, and accurate DAX evaluation context.',
    estimatedHours: 10,
    iconKey: 'powerbi',
    prerequisites: ['Modules 1–5 Completed'],
    objectives: [
      'Match analytical intent (trend, comparison, part-to-whole, distribution) to the right visual.',
      'Structure star schemas with one-to-many single-direction filters from dimensions to facts.',
      'Distinguish row context from filter context and apply CALCULATE + DIVIDE safely in DAX.',
      'Eliminate chartjunk, dual-axis distortion, and misleading truncated scales.',
    ],
    labId: 'lab-retail',
    quizId: 'quiz-mod-4',
  },
  {
    id: 'mod-5',
    order: 7,
    title: 'Applied Business Case Studies & Capstone Projects',
    subtitle: 'Retail, Operations, Banking & HR End-to-End Cases',
    description:
      'Apply Excel, SQL, Python, Statistics, and BI reasoning across four realistic company datasets—diagnosing retail margins, carrier SLA delays, credit card risk, and employee attrition.',
    estimatedHours: 12,
    iconKey: 'projects',
    prerequisites: ['Modules 1–6 Completed'],
    objectives: [
      'Execute cross-table profit and discount-erosion audits in omnichannel retail.',
      'Pinpoint freight cost drivers and SLA breaches by carrier and regional hub.',
      'Quantify credit utilization risk, delinquency buckets, and cross-border fraud flags.',
      'Identify overtime-driven attrition pockets and payroll budget variances in HR.',
    ],
    labId: 'lab-banking',
    quizId: 'quiz-mod-5',
  },
  {
    id: 'mod-6',
    order: 8,
    title: 'Interview Prep & Scenario-Based Mock Tests',
    subtitle: 'SQL Debugging, Metric Investigations & Behavioral STAR Studio',
    description:
      'Rehearse the technical, business-case, and behavioral prompts tested in Data Analyst hiring loops, plus complete your Final Job-Readiness Capstone Assessment.',
    estimatedHours: 10,
    iconKey: 'interview',
    prerequisites: ['Modules 1–7 Completed'],
    objectives: [
      'Spot subtle SQL bugs involving NULLs, LEFT JOIN filters in WHERE, and integer division.',
      'Walk interviewers through structured root-cause trees when a core KPI drops unexpectedly.',
      'Estimate funnel conversions and size business opportunities cleanly under time pressure.',
      'Deliver crisp, honest STAR/CAR behavioral narratives without fabricating experience.',
    ],
    labId: 'lab-hr',
    quizId: 'quiz-mod-6',
  },
  {
    id: 'mod-ai',
    order: 9,
    title: 'AI-Powered Data Analytics & Modern Workflows',
    subtitle: 'Structured Prompting, SQL/Excel/DAX Copilots, Regex & Verification Guardrails',
    description:
      'Use AI tools safely and rigorously as a Data Analyst without external API dependencies: supply schema + grain context, accelerate SQL/Excel/DAX drafting, clean text with test-driven regex, write grounded BLUF memos, and catch silent AI bugs before shipping.',
    estimatedHours: 8,
    iconKey: 'ai',
    prerequisites: ['Modules 1–8 Completed (or core SQL, Excel & BI familiarity)'],
    objectives: [
      'Write schema-, grain-, and edge-case-complete prompts that prevent silent business logic hallucinations.',
      'Accelerate CTE/window SQL generation, dialect translation, and SARGable query optimization.',
      'Generate range-locked XLOOKUP/SUMIFS formulas, ordered Power Query M steps, and slicer-safe DAX.',
      'Audit AI outputs for join fan-out, filter leakage, and data privacy compliance before stakeholder delivery.',
    ],
    labId: 'lab-ai-bugs',
    quizId: 'quiz-mod-ai',
  },
];

export const LMS_LESSONS: LmsLesson[] = [
  // ============================================================
  // MODULE 1: DATA ANALYTICS FOUNDATIONS & BUSINESS THINKING
  // ============================================================
  {
    id: 'm1-l1',
    moduleId: 'mod-1',
    order: 1,
    title: 'What Data Analysts Do & Turning Questions into Measurable KPIs',
    summary:
      'Start from scratch: learn how business data is organized into tables, what a stakeholder is asking, and how to turn vague worries into clear, fair numbers.',
    durationMinutes: 20,
    learningObjective:
      'Understand how business records are stored as simple rows and columns, and convert a vague question like "why is shipping expensive?" into one exact, fair measurement.',
    whyItMatters:
      'Tools like Excel, SQL, and Python only calculate what you tell them to calculate. If you choose the wrong measurement at the start, even a fast computer gives the wrong business answer.',
    coreConcepts: [
      {
        heading: 'Welcome: What Does a Data Analyst Actually Do?',
        explanation:
          'Imagine you help run a busy online store or shipping warehouse. Every day, software records thousands of events in simple grids—just like an Excel spreadsheet—called tables. Each row is one event (for example, one package shipped), and each column is one detail (who shipped it, the date, how many items, and the dollar cost). A Data Analyst looks at those tables to answer practical questions so managers make smarter decisions—no coding needed to start thinking like an analyst.',
        keyTakeaway:
          'Data analytics is not magic math—it is carefully counting and comparing real business records to guide a decision.',
      },
      {
        heading: 'Who Is a Stakeholder & How Do You Clarify Their Question?',
        explanation:
          'A "stakeholder" is simply the person at work who asks you a question and uses your answer to take action—for example, an Operations Manager or Store Lead. Stakeholders rarely give exact math formulas; they say things like "shipping is getting way too expensive this month!" Before opening any tool, translate that complaint into three clear parts: (1) Which decision will change? (2) What exact measurement (KPI = Key Performance Indicator) answers it fairly? (3) Which time period and records count?',
        keyTakeaway:
          'Always ask: "What decision will we make if this number is high versus low?" before calculating.',
      },
      {
        heading: 'Raw Totals vs. Fair Ratios (Why Dividing Matters)',
        explanation:
          'Suppose a company spends $4,000 on shipping in January and $8,000 in February. Did shipping become twice as wasteful? Maybe—or maybe the store simply shipped twice as many boxes! Raw totals can fool you when volume grows. A fair metric divides cost by volume: Cost per Unit = Total Shipping Cost ÷ Total Items Shipped. Similarly, an On-Time Rate divides on-time deliveries (numerator / top number) by all finished deliveries (denominator / bottom number).',
        keyTakeaway:
          'Use ratios and "per unit" rates whenever business volume changes; raw totals alone hide efficiency.',
      },
      {
        heading: 'Leading vs. Lagging Numbers',
        explanation:
          'A lagging indicator tells you the final scoreboard after the game ends—like total monthly profit or customers who already canceled. A leading indicator is an early warning signal you can act on right now—like packages running late against their SLA (Service Level Agreement, the promised delivery deadline) or shoppers abandoning their cart before checkout.',
        keyTakeaway:
          'Pair every final scoreboard number (lagging) with 1–2 early warning signals (leading) teams can fix quickly.',
      },
    ],
    practicalWorkflow: [
      '1. Read the plain-English request ("Why is shipping costing so much?") and ask who needs the answer and what action they might take.',
      '2. Inspect the table columns (for example, our built-in Logistics company table `operations_shipments`, where each row is one package dispatch).',
      '3. Pick a fair measurement: separate raw volume from efficiency (Cost per Unit = Total Freight Cost ÷ Total Units) and define which rows count.',
      '4. Slice by clear groups—such as delivery company ("carrier") and warehouse city ("hub")—to see where the problem actually lives.',
    ],
    syntaxReference: [
      {
        label: 'Plain-English Question Contract',
        syntax: 'Action to Take + Exact Metric (Top ÷ Bottom) + Group/Slice + Time Period',
        usage: 'Write this one-line summary before touching any spreadsheet or database so everyone agrees on what is being measured.',
      },
      {
        label: 'Fair Efficiency & Percentage Formula',
        syntax: 'Rate (%) = Qualifying Events ÷ All Eligible Events\nCost per Unit ($) = Total Cost ÷ Total Units',
        usage: 'Make sure the top number and bottom number use the exact same rules (for example, exclude still-in-progress items from both).',
      },
    ],
    workedExample: {
      scenario:
        'Meet our first practice company: a Logistics & Shipping business stored in this app under `operations_shipments`. Each row is one package sent from a warehouse hub (like `HUB-NE` in Newark or `HUB-W` in Reno) by a delivery company/carrier (`ApexFreight`, `SwiftHaul`, or `NorthStar`). The Operations Manager asks: "Why are our shipping costs jumping?"',
      steps: [
        {
          stepTitle: '1. Notice why raw total spend is not enough',
          detail:
            'Total freight spend across the 20 logged shipments is $9,280. If you only report "$9,280," the manager still does not know whether rates went up or volume went up, or which delivery company is expensive.',
        },
        {
          stepTitle: '2. Turn spend into a fair "per-unit" benchmark',
          detail:
            'Divide shipping dollars by units carried: Cost per Unit = Total Freight Cost ÷ Total Units. Now a large 200-unit box and a small 60-unit box can be compared fairly.',
        },
        {
          stepTitle: '3. Compare across delivery companies and warehouses',
          detail:
            'Group finished shipments by carrier and warehouse hub (`HUB-NE`, `HUB-MW`, `HUB-W`, `HUB-S`), and also check their SLA delay rate (how often delivery took longer than promised). Set a clear rule: flag any lane above $4.20/unit or 25% delayed for review.',
        },
      ],
      outcome:
        'Instead of handing over one vague dollar total, you show which specific carrier and warehouse lane costs more per item or misses deadlines—giving the manager a clear next step.',
    },
    commonPitfalls: [
      {
        mistake: 'Comparing unequal time periods (like 28-day February vs. 31-day January)',
        whyItBreaks: 'A 10% drop in monthly sales might just happen because February has 3 fewer days, not because business got worse.',
        fix: 'Compare daily averages (Total ÷ Number of Days) or equal 28-day windows.',
      },
      {
        mistake: 'Averaging percentages directly instead of using original totals',
        whyItBreaks: 'Suppose Hub A has 20 late out of 200 (10%) and Hub B has 10 late out of 50 (20%). Averaging (10% + 20%) ÷ 2 gives 15%, wrongly treating a small 50-box hub as equal to a 200-box hub.',
        fix: 'Add raw counts first: (20 + 10 late) ÷ (200 + 50 total) = 30 ÷ 250 = 12.0%.',
      },
    ],
    cheatSheet: [
      'A table is just a grid: rows = individual records (e.g., 1 shipment), columns = details (date, cost, status).',
      'Always define Top Number (numerator), Bottom Number (denominator), and Which Rows Count.',
      'Use ratios (Cost per Unit, On-Time %) so growth does not look like waste.',
      'Never average pre-calculated percentages—re-add raw totals first.',
    ],
  },
  {
    id: 'm1-l2',
    moduleId: 'mod-1',
    order: 2,
    title: 'Breaking Down Revenue, Profit & Safety Guardrails',
    summary:
      'Learn everyday business math—Gross vs. Net Revenue, Cost (COGS), Profit Margin, and Guardrail Metrics—with simple store examples.',
    durationMinutes: 22,
    learningObjective:
      'Explain how discounts, product costs, and customer returns affect real profit, and pair every growth goal with a safety check ("guardrail metric").',
    whyItMatters:
      'Businesses do not survive on raw sales clicks alone—they survive on profit after discounts, returns, and product costs. Understanding this math lets you spot bad promotions before they lose money.',
    coreConcepts: [
      {
        heading: 'Everyday Store Math: List Price, Discount, Net Revenue & Profit',
        explanation:
          'Imagine a jacket has a sticker price ("List Price") of $100. You offer a 20% coupon, so the customer pays $80. That $80 actually collected is Net Revenue. Now suppose the store originally paid the factory $50 for that jacket—in business, that product cost is called COGS (Cost of Goods Sold). Subtracting cost from what you collected leaves Gross Profit ($80 − $50 = $30). Dividing Gross Profit by Net Revenue gives Gross Margin % ($30 ÷ $80 = 37.5%—meaning you keep 37.5 cents of every dollar collected).',
        keyTakeaway:
          'Gross/List Value is the sticker price; Net Revenue is what customers pay after discounts; Gross Profit is what remains after product cost.',
      },
      {
        heading: 'Breaking Big Numbers into Simple Building Blocks (Metric Trees)',
        explanation:
          'When store profit suddenly drops, staring at one giant total tells you nothing. A "metric tree" writes the big number as smaller pieces you can inspect one by one: Net Revenue = Number of Completed Orders × Average Items per Order × Net Price per Item. By checking each piece, you quickly see whether fewer people bought, buyers ordered smaller baskets, or discounts got too steep.',
        keyTakeaway:
          'A metric tree breaks a single big scoreboard number into individual levers so you know which piece actually moved.',
      },
      {
        heading: 'Target Goals Need Guardrails (Safety Checks)',
        explanation:
          'If you tell a sales team "just maximize order count," they might slash prices by 50%—orders soar while the company loses money on every box! That is why analysts pair every primary target (North Star metric) with a Guardrail Metric (a safety limit that must not break). For order growth, guardrails are Gross Margin % and Return Rate %. For credit cards, spending growth is guarded by late-payment rate.',
        keyTakeaway:
          'Every growth target needs an opposing safety guardrail so teams do not hit a goal in a harmful way.',
      },
    ],
    practicalWorkflow: [
      '1. Separate sticker price (List) from actual collected cash (Net Revenue = Quantity × Unit Price × (1 − Discount %)).',
      '2. Exclude Cancelled and Returned orders before claiming earned revenue—a returned order brings in $0 long-term.',
      '3. Subtract Cost of Goods Sold (Quantity × Unit Cost) to measure real Gross Profit and Margin %.',
      '4. Pair every volume target with a profitability or quality guardrail (Margin %, Return Rate %, or Late Rate).',
    ],
    syntaxReference: [
      {
        label: 'Net Revenue & Gross Margin Formulas',
        syntax: 'Net Revenue = Quantity × Unit Price × (1 − Discount %)\nGross Profit = Net Revenue − Cost of Goods Sold (COGS)\nGross Margin % = Gross Profit ÷ Net Revenue',
        usage: 'Apply only to Completed orders (not Cancelled or Returned) when reporting earned sales.',
      },
      {
        label: 'Percentage Points (pp) vs. Relative % Change',
        syntax: 'Absolute change = New % − Old %  (reported in "pp")\nRelative change = (New % − Old %) ÷ Old %  (reported in "%")',
        usage: 'Example: Margin dropping from 45% to 36% is a 9 percentage-point (pp) drop, which is a 20% relative decline (9 ÷ 45).',
      },
    ],
    workedExample: {
      scenario:
        'Now meet our second built-in practice company: an Online Retail Store (`retail_orders` and `retail_products`). Leadership asks: "Should we run a flat 20% off coupon across all products to double our order volume?" Let us test it on one product: `PRD-A` (Ergonomic Dock), which lists for $150 and costs us $90 to buy.',
      steps: [
        {
          stepTitle: '1. Check normal profit without any coupon (0% discount)',
          detail:
            'Customer pays $150. Product cost is $90. Gross Profit = $150 − $90 = $60 per unit. Gross Margin % = $60 ÷ $150 = 40.0%.',
        },
        {
          stepTitle: '2. Test what happens with a 20% discount',
          detail:
            'At 20% off, customer pays $150 × 0.80 = $120. The factory cost is STILL $90! So Gross Profit drops in half to $120 − $90 = $30 per unit, and Margin % falls to $30 ÷ $120 = 25.0% (a 15 percentage-point drop).',
          codeOrFormula: 'New Profit = $120 − $90 = $30   |   New Margin = $30 ÷ $120 = 25.0%',
        },
        {
          stepTitle: '3. Check how much extra volume is needed just to break even',
          detail:
            'Since profit per unit fell from $60 to $30 (cut in half), the store must sell TWICE as many units (+100% volume jump) just to earn the exact same total profit dollars—while packing twice as many boxes.',
        },
      ],
      outcome:
        'Simple unit math protects the business from an unprofitable promotion—showing leadership why targeted discounts on high-margin items beat a flat 20% site-wide coupon.',
    },
    commonPitfalls: [
      {
        mistake: 'Counting Returned or Cancelled orders as real sales',
        whyItBreaks: 'Cancelled orders never shipped and Returned orders were refunded, inflating sales numbers falsely.',
        fix: 'Filter to Completed orders for Net Revenue, and track Return Rate % as a separate guardrail.',
      },
      {
        mistake: 'Confusing percentage points (pp) with relative % change',
        whyItBreaks: 'Saying "margin fell 9%" when it dropped from 45% to 36% is ambiguous—people do not know if it is 36% or 41%.',
        fix: 'Write clearly: "fell 9 percentage points (from 45% to 36%), a 20% relative drop."',
      },
    ],
    cheatSheet: [
      'Net Revenue = what customers actually pay after discounts (only on Completed orders).',
      'Gross Profit = Net Revenue − Product Cost (COGS); Gross Margin % = Gross Profit ÷ Net Revenue.',
      'Always watch a Guardrail Metric (Margin %, Return Rate %) alongside Growth.',
      'Use "pp" for differences between two percentages (45% -> 36% = −9 pp).',
    ],
  },
  {
    id: 'm1-l3',
    moduleId: 'mod-1',
    order: 3,
    title: 'Checking Data Quality: Rows, IDs, Blanks & Hidden Traps',
    summary:
      'Learn how tables work from scratch, why blank cells are NOT zero, how typos split groups, and how to spot biased data before trusting any number.',
    durationMinutes: 25,
    learningObjective:
      'Inspect a new table with a 5-point checklist—verifying what one row represents, catching duplicate IDs, separating blank ("NULL") cells from zero, cleaning capitalization typos, and spotting missing cohorts.',
    whyItMatters:
      'Real company spreadsheets are messy. Skipping a 2-minute data health check causes the most embarrassing analyst mistakes: double-counted sales, distorted averages, and split categories.',
    coreConcepts: [
      {
        heading: 'Table Basics: Row Meaning ("Granularity") & Unique IDs',
        explanation:
          'Every table has a rule for what ONE row represents—analysts call this "row granularity" (or grain). In `retail_orders`, 1 row = 1 customer order. In `operations_shipments`, 1 row = 1 package shipment. Each table also has a unique badge column called a Primary Key (like `order_id` = `ORD-501` or `shipment_id` = `SHP-1001`) so every row has its own ID. If an ID appears twice by accident, totals get double-counted.',
        keyTakeaway:
          'Before adding anything up, verify: "What does 1 row mean, and is every ID unique?"',
      },
      {
        heading: 'Blank Cells ("NULL") Are NOT the Same as Zero',
        explanation:
          'In databases and spreadsheets, an intentionally empty cell is called `NULL` (meaning unknown or not finished yet). Suppose a package left the warehouse yesterday and is still on the delivery truck (`status = "In Transit"`). How many days did delivery take? We do not know yet—so `delivery_days` is blank (`NULL`). If an analyst replaces that blank with `0`, calculations treat an unfinished trip as an instant 0-day delivery and make the carrier look falsely fast!',
        keyTakeaway:
          'Blank (`NULL`) means "missing or not yet finished"—never replace it with 0 without checking why it is empty.',
      },
      {
        heading: 'Capitalization & Typo Splits ("ApexFreight" vs "apexfreight")',
        explanation:
          'Computers treat `"ApexFreight"` and `"apexfreight"` (or `"HUB-NE "` with an extra trailing space) as completely different labels unless you standardize them first. If 9 shipments say `"ApexFreight"` and 1 says `"apexfreight"`, a report splits one delivery company into two rows.',
        keyTakeaway:
          'Always scan unique text labels and standardize capitalization and extra spaces before grouping.',
      },
      {
        heading: 'Selection & Survivorship Bias (Who Is Missing from the Table?)',
        explanation:
          'Sometimes the biggest mistake is not inside the cells—it is who got left out of the table completely. If you try to figure out why employees quit by surveying only people still working at the company today, everyone who already left is missing! Analysts call that "survivorship bias." Always make sure both groups (stayed AND left, or approved AND declined) are included.',
        keyTakeaway:
          'Always ask: "Who is NOT in this dataset that should be here for a fair comparison?"',
      },
    ],
    practicalWorkflow: [
      '1. Count total rows and confirm every Primary Key ID (like `shipment_id`) appears only once.',
      '2. Check the earliest and latest dates so you know what time period the table actually covers.',
      '3. Scan for blank (`NULL`) cells and ask whether they mean "not finished yet" (`In Transit`) or broken data.',
      '4. Inspect unique category labels (carriers, statuses, departments) for capitalization differences or extra spaces.',
      '5. Confirm both outcomes exist (e.g., Delivered + Delayed, Retained + Left) before drawing conclusions.',
    ],
    syntaxReference: [
      {
        label: '5-Point New Table Health Check (No Code Needed)',
        syntax: '1. Row Meaning (1 row = 1 what?)  |  2. Unique IDs (Total Rows = Unique IDs?)\n3. Date Span  |  4. Blank/NULL Meaning  |  5. Clean Category Spelling',
        usage: 'Run through these 5 checks in Excel filters, Python, or SQL (you will learn the exact SQL checks in Module 3) before building charts.',
      },
      {
        label: 'Why Blanks Must Be Excluded from Cycle-Time Averages',
        syntax: 'Average Delivery Days = Sum of Finished Delivery Days ÷ Count of Finished Deliveries Only',
        usage: 'Never turn a pending "In Transit" blank cell into 0—skip unfinished rows when timing finished deliveries.',
      },
    ],
    workedExample: {
      scenario:
        'You open our built-in `operations_shipments` spreadsheet (20 shipping rows) for the very first time to report average delivery time by carrier.',
      steps: [
        {
          stepTitle: '1. Check what one row represents & check IDs',
          detail:
            'Each row has a unique `shipment_id` from `SHP-1001` through `SHP-1020` (20 rows = 20 unique shipments, zero duplicates).',
        },
        {
          stepTitle: '2. Spot blank (NULL) delivery days on unfinished trips',
          detail:
            'Two rows (`SHP-1013` and `SHP-1018`) have `status = "In Transit"` and a blank/`NULL` value for `delivery_days`. Keeping them out of the average leaves 18 completed shipments—preventing two fake "0-day" deliveries from pulling the average down.',
        },
        {
          stepTitle: '3. Spot capitalization drift in the carrier column',
          detail:
            'Row `SHP-1002` is typed `"apexfreight"` and `SHP-1008` is typed `"swifthaul"` in lowercase. Cleaning capitalization merges 5 messy labels back into the 3 real carriers (`ApexFreight`, `SwiftHaul`, `NorthStar`).',
        },
      ],
      outcome:
        'A 2-minute visual audit catches both the 2 unfinished trips and the 2 lowercase typos before they silently corrupt your report.',
    },
    commonPitfalls: [
      {
        mistake: 'Filling blank delivery_days cells with 0 in a spreadsheet',
        whyItBreaks: 'Two unfinished shipments get counted as 0-day deliveries, artificially lowering average shipping time.',
        fix: 'Leave pending rows blank/NULL and filter to finished deliveries when computing average transit time.',
      },
      {
        mistake: 'Studying employee turnover using only current staff',
        whyItBreaks: 'People who already quit are invisible in a "current staff only" export (survivorship bias).',
        fix: 'Analyze a full roster containing both active (`attrition = "No"`) and departed (`attrition = "Yes"`) employees.',
      },
    ],
    cheatSheet: [
      'Check 5 things on any new table: Row Meaning, Unique IDs, Date Span, Blank Cells, Category Spelling.',
      'Blank (`NULL`) ≠ Zero; keep pending records out of finished-cycle averages.',
      'Standardize text casing ("ApexFreight" vs "apexfreight") and extra spaces before grouping.',
      'Watch for missing groups (survivorship bias) before blaming or praising a trend.',
    ],
  },
  {
    id: 'm1-l4',
    moduleId: 'mod-1',
    order: 4,
    title: 'How to Present Findings Clearly (Answer-First Communication)',
    summary:
      'Put your main answer at the top, back it up with real numbers and sample sizes, and avoid claiming "proof" when data only shows a pattern.',
    durationMinutes: 18,
    learningObjective:
      'Structure a short stakeholder update with the main answer first (BLUF = Bottom Line Up Front), clear numbers with context, and an honest, practical next action.',
    whyItMatters:
      'Great analysis is wasted if busy managers have to read three paragraphs of technical steps to find your conclusion. Clear answer-first writing is what makes junior analysts stand out immediately.',
    coreConcepts: [
      {
        heading: 'Lead with the Answer (Bottom Line Up Front / BLUF)',
        explanation:
          'When analyzing data, you start with cleaning, then checking, then concluding. When presenting to a manager, flip that order completely! Put the main takeaway in sentence 1 (what happened and how big it is), follow with 2–3 supporting facts, and end with a concrete next step. Managers call this the Pyramid Principle or BLUF (Bottom Line Up Front).',
        keyTakeaway:
          'Do not make readers hunt for the conclusion—put the headline answer in the very first sentence.',
      },
      {
        heading: 'Always Show Scale & Sample Size Alongside Percentages',
        explanation:
          '"Attrition is 83% in overtime" sounds huge—until you check whether it is 5 out of 6 people or 500 out of 600. Giving both the percentage and the actual count ("83.3%, or 5 of 6 overtime workers") keeps your reporting honest and helps leaders judge how big the problem really is.',
        keyTakeaway:
          'Pair percentages with real counts (like "5 of 6") and dollar amounts so decision-makers see the true scale.',
      },
      {
        heading: 'Pattern (Correlation) vs. Proof (Causation)',
        explanation:
          'Even if two things happen together in a table—for example, overtime workers quitting more often—remember that small historical tables show an association (a pattern worth investigating), not mathematical proof that overtime alone caused every departure. Other factors like pay, role level, or manager could also play a role. Being honest about limits builds huge credibility.',
        keyTakeaway:
          'Report patterns accurately and suggest where to look next—do not overclaim "proof" from a small snapshot.',
      },
    ],
    practicalWorkflow: [
      '1. Write one clear headline sentence stating what changed and how big it is (replace "Sales Chart" with "East Region Drives 48% of Completed Retail Revenue").',
      '2. Add 2–3 specific supporting points showing exact numbers and counts (e.g., "5 of 6" or "$1,400").',
      '3. State one practical action the team can take next—and any honest caveat (like small sample size).',
    ],
    syntaxReference: [
      {
        label: '3-Part Answer-First Insight Sentence',
        syntax: '[Headline Finding + Dollar/Percent Size] driven by [Where It Happens], so [Recommended Action].',
        usage: 'Use this structure for slide titles, Slack updates, and executive summary bullets.',
      },
    ],
    workedExample: {
      scenario:
        'Now meet a third built-in practice company table: `hr_employees` (a 16-person company roster tracking department, salary, overtime status, and "attrition"—meaning whether the employee left the company). The Head of People asks: "Where are we losing staff?"',
      steps: [
        {
          stepTitle: '1. State the main finding first (BLUF)',
          detail:
            'Overall turnover in our 16-person roster is 31.3% (5 departures out of 16 staff), and every single departure happened among overtime workers: 5 of 6 overtime employees left (83.3%) compared with 0 of 10 non-overtime staff.',
        },
        {
          stepTitle: '2. Pinpoint which teams are affected',
          detail:
            'Operations (2 departures) and Sales (2 departures) account for 4 of the 5 departures, concentrated in Junior and Mid-level staff under 20 months at the company.',
        },
        {
          stepTitle: '3. Give a clear, honest recommendation',
          detail:
            'Review shift scheduling in Operations and Sales workload first. Note honestly that because this sample is small (16 employees), we should also check pay and manager feedback alongside overtime hours.',
        },
      ],
      outcome:
        'In 3 short sentences, leadership gets the headline risk, exact counts, the two teams to inspect first, and an honest note about sample limits.',
    },
    commonPitfalls: [
      {
        mistake: 'Writing vague chart titles like "Shipments by Carrier" or "Attrition Table"',
        whyItBreaks: 'Forces busy stakeholders to squint at bars and guess what the takeaway is supposed to be.',
        fix: 'Write conclusion titles: "West Hub Delays Account for $1,400 (48%) of Delayed Freight Spend".',
      },
      {
        mistake: 'Claiming one variable "caused" the outcome from a small table alone',
        whyItBreaks: 'Stakeholders will immediately ask about pay, tenure, or seasonality—hurting trust if you overstated proof.',
        fix: 'Say "strongly associated with" and list 1–2 other factors worth checking.',
      },
    ],
    cheatSheet: [
      'Lead with the conclusion first, then 2–3 numbers, then 1 concrete next step.',
      'Replace generic titles ("Sales by Region") with takeaway titles.',
      'Always pair % with raw counts ("5 of 6") and stay honest about small sample sizes.',
    ],
  },

  // ============================================================
  // MODULE 2: MICROSOFT EXCEL & SPREADSHEET MODELING
  // ============================================================
  {
    id: 'm2-l1',
    moduleId: 'mod-2',
    order: 1,
    title: 'Dynamic Lookups (XLOOKUP, INDEX/MATCH & Error Handling)',
    summary:
      'Join dimension attributes onto fact tables in Excel without column-index breakage or #N/A cascades.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'Why XLOOKUP & INDEX/MATCH Beat VLOOKUP',
        explanation:
          'VLOOKUP requires the lookup key to sit in the leftmost column, defaults to approximate match if you omit FALSE, and breaks silently if someone inserts a column. XLOOKUP looks up in any direction, defaults to exact match, and accepts a built-in fallback string when a key is missing.',
        keyTakeaway: 'Prefer XLOOKUP where supported, and INDEX/MATCH for universal backward compatibility.',
      },
      {
        heading: 'Locking Reference Ranges ($)',
        explanation:
          'Dragging a lookup formula down 5,000 rows without absolute dollar locks ($A$2:$A$50) shifts the lookup array downward row by row, producing mysterious #N/A errors halfway down the sheet.',
        keyTakeaway: 'Always lock lookup and return arrays with $ (or use Excel Table structured references).',
      },
    ],
    syntaxReference: [
      {
        label: 'XLOOKUP Standard',
        syntax: '=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode])',
        usage: 'Exact lookup by default; pass "Missing" as the 4th argument to catch orphan IDs.',
      },
      {
        label: 'INDEX / MATCH Pattern',
        syntax: '=IFERROR(INDEX(return_range, MATCH(key, lookup_range, 0)), "Missing")',
        usage: 'Works in all Excel versions; 0 enforces exact match.',
      },
    ],
    workedExample: {
      scenario:
        'Enrich operations_shipments (Hub ID in B2) with Region from warehouse_hubs (Hub ID in Hubs!$A$2:$A$5, Region in Hubs!$C$2:$C$5).',
      steps: [
        {
          stepTitle: '1. Write the XLOOKUP formula',
          detail: 'Anchor the lookup and return columns with absolute references.',
          codeOrFormula: '=XLOOKUP(B2, Hubs!$A$2:$A$5, Hubs!$C$2:$C$5, "Unknown Hub")',
        },
        {
          stepTitle: '2. Equivalent INDEX/MATCH for older workbooks',
          detail: 'Use MATCH(..., 0) wrapped in IFERROR.',
          codeOrFormula: '=IFERROR(INDEX(Hubs!$C$2:$C$5, MATCH(B2, Hubs!$A$2:$A$5, 0)), "Unknown Hub")',
        },
        {
          stepTitle: '3. Audit for "Unknown Hub"',
          detail: 'Run COUNTIF on the new column for "Unknown Hub" to catch unmapped foreign keys immediately.',
        },
      ],
      outcome:
        'Every shipment row receives its exact hub region while missing keys are surfaced cleanly instead of crashing downstream sums.',
    },
    commonPitfalls: [
      {
        mistake: 'Hidden leading/trailing spaces or number-stored-as-text mismatches',
        whyItBreaks: '"HUB-NE " does not equal "HUB-NE", causing valid keys to return #N/A.',
        fix: 'Clean keys with TRIM() or normalize types before matching.',
      },
      {
        mistake: 'Using approximate match (omitting 0/FALSE in VLOOKUP or MATCH)',
        whyItBreaks: 'Returns the nearest smaller key on unsorted tables—a silent corruption bug.',
        fix: 'Always specify 0 (MATCH) or FALSE (VLOOKUP) or rely on XLOOKUP exact default.',
      },
    ],
    cheatSheet: [
      '=XLOOKUP(key, key_col, val_col, "Not Found")',
      '=IFERROR(INDEX(val_col, MATCH(key, key_col, 0)), "Not Found")',
      'Always lock lookup ranges ($A$2:$A$100) or use Table[Column] notation.',
    ],
  },
  {
    id: 'm2-l2',
    moduleId: 'mod-2',
    order: 2,
    title: 'Multi-Criteria Aggregation (SUMIFS, COUNTIFS & Pivot Logic)',
    summary:
      'Summarize filtered KPIs dynamically across multiple conditions and verify totals against PivotTables.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'SUMIFS Argument Order (Opposite of SUMIF)',
        explanation:
          'In SUMIFS, the sum_range always comes FIRST, followed by pairs of (criteria_range, criteria). Every criteria_range must have the exact same row count as sum_range or Excel throws #VALUE!.',
        keyTakeaway: 'SUMIFS = Sum range first, then (range1, crit1, range2, crit2...).',
      },
      {
        heading: 'Wildcards & Comparison Operators in Quotes',
        explanation:
          'When passing inequalities or partial text checks into SUMIFS/COUNTIFS, wrap operators in quotes and concatenate cell references using & (e.g., ">"&$G$1 or "HUB-*").',
        keyTakeaway: 'Use ">"&B1—never ">B1", which looks for the literal text "B1".',
      },
    ],
    syntaxReference: [
      {
        label: 'SUMIFS Multi-Condition',
        syntax: '=SUMIFS(sum_range, crit_range1, crit1, crit_range2, crit2)',
        usage: 'Case-insensitive conditional summing across up to 127 criteria pairs.',
      },
      {
        label: 'COUNTIFS / AVERAGEIFS',
        syntax: '=COUNTIFS(range1, crit1, range2, ">0")',
        usage: 'Counts or averages rows matching all AND conditions simultaneously.',
      },
    ],
    workedExample: {
      scenario:
        'Compute total freight_cost (col H) for Delayed shipments (col I = "Delayed") originating from HUB-W (col B = "HUB-W").',
      steps: [
        {
          stepTitle: '1. Specify sum range first',
          detail: 'Freight cost sits in $H$2:$H$21.',
        },
        {
          stepTitle: '2. Add hub and status criteria pairs',
          detail: 'Match $B$2:$B$21 to "HUB-W" and $I$2:$I$21 to "Delayed".',
          codeOrFormula: '=SUMIFS($H$2:$H$21, $B$2:$B$21, "HUB-W", $I$2:$I$21, "Delayed")',
        },
        {
          stepTitle: '3. Verify via PivotTable cross-check',
          detail:
            'In HUB-W, Delayed shipments SHP-1007 ($680) + SHP-1015 ($720) = $1,400.',
        },
      ],
      outcome:
        'Dynamic summary tables update automatically whenever raw data refreshes and reconcile 100% with PivotTables.',
    },
    commonPitfalls: [
      {
        mistake: 'Using mismatched range heights (e.g., H2:H21 vs B2:B20)',
        whyItBreaks: 'Causes an immediate #VALUE! error.',
        fix: 'Reference whole named Table columns or identical start/end row bounds.',
      },
      {
        mistake: 'Expecting SUMIFS to distinguish "ApexFreight" from "apexfreight"',
        whyItBreaks: 'Excel SUMIFS/COUNTIFS are case-insensitive—helpful for dirty casing, risky if case carries meaning.',
        fix: 'Normalize casing explicitly in a clean staging column so PivotTables also group cleanly.',
      },
    ],
    cheatSheet: [
      'SUMIFS(sum_range, crit_range1, crit1, ...) -> sum_range is ALWAYS first.',
      'Concatenate dynamic thresholds: ">="&C1, "<>"&"Cancelled".',
      'AVERAGEIFS already ignores blank cells; combine with ">0" if 0s are invalid.',
    ],
  },
  {
    id: 'm2-l3',
    moduleId: 'mod-2',
    order: 3,
    title: 'Text & Date Cleaning Pipelines (TRIM, PROPER, EOMONTH)',
    summary:
      'Build repeatable staging columns to fix casing drift, stray whitespace, and inconsistent date periods.',
    durationMinutes: 22,
    coreConcepts: [
      {
        heading: 'Standardizing Dirty Text Fields',
        explanation:
          'Exports from CRM and ERP systems routinely contain trailing spaces, non-printing line breaks, and inconsistent capitalization. Chaining PROPER(TRIM(CLEAN(A2))) turns "  apexfreight " into "Apexfreight" consistently across PivotTables.',
        keyTakeaway: 'Clean staging columns prevent PivotTable category fragmentation.',
      },
      {
        heading: 'Month Bucketing with EOMONTH',
        explanation:
          'Grouping daily dates into monthly cohorts using text formatting ("Feb 2025") sorts alphabetically ("Apr", "Aug", "Feb"). Converting every date to its month-start or month-end serial date with =EOMONTH(date,-1)+1 preserves true chronological sorting.',
        keyTakeaway: 'Store reporting months as real Excel dates (1st of month), formatted as yyyy-mm.',
      },
    ],
    syntaxReference: [
      {
        label: 'Clean & Normalize Text',
        syntax: '=PROPER(TRIM(CLEAN(cell)))',
        usage: 'Strips non-printable characters, collapses extra spaces, and standardizes Title Case.',
      },
      {
        label: 'First Day of Month Bucket',
        syntax: '=EOMONTH(date_cell, -1) + 1',
        usage: 'Maps any date in a month to the 1st of that month for chronological Pivot grouping.',
      },
      {
        label: 'Safe Date Difference',
        syntax: '=IF(ISBLANK(end_date), "", end_date - start_date)',
        usage: 'Avoids negative huge serial numbers when end_date is missing.',
      },
    ],
    workedExample: {
      scenario:
        'Operations exported carrier names containing "ApexFreight", "apexfreight", and "swifthaul".',
      steps: [
        {
          stepTitle: '1. Create a helper column carrier_clean',
          detail: 'Normalize whitespace and case without overwriting raw audit data.',
          codeOrFormula: '=UPPER(LEFT(TRIM(C2),1)) & LOWER(MID(TRIM(C2),2,99))',
        },
        {
          stepTitle: '2. Or standardize strictly with LOWER/PROPER',
          detail: 'PROPER(TRIM(C2)) or LOWER(TRIM(C2)) guarantees identical Pivot keys.',
          codeOrFormula: '=LOWER(TRIM(C2))',
        },
        {
          stepTitle: '3. Bucket ship_date to month-start',
          detail: 'Use EOMONTH(D2, -1) + 1 so monthly freight trends sort chronologically.',
        },
      ],
      outcome:
        'Your PivotTable collapses 5 messy carrier spellings into 3 clean carrier rows.',
    },
    commonPitfalls: [
      {
        mistake: 'Using TEXT(date, "mmm-yyyy") for PivotTable axis columns',
        whyItBreaks: 'TEXT() converts dates to strings, sorting Apr before Feb before Jan.',
        fix: 'Keep numeric date values via EOMONTH() and apply custom number formatting.',
      },
      {
        mistake: 'Overwriting raw source columns in place',
        whyItBreaks: 'Destroys auditability when you need to trace an anomaly back to the raw CSV.',
        fix: 'Keep raw columns untouched and place cleaned values in dedicated staging columns.',
      },
    ],
    cheatSheet: [
      'Text cleanup: =TRIM(CLEAN(text)) + LOWER() or PROPER().',
      'Month start date: =EOMONTH(date, -1) + 1.',
      'Month end date: =EOMONTH(date, 0).',
    ],
  },
  {
    id: 'm2-l4',
    moduleId: 'mod-2',
    order: 4,
    title: 'Financial & Business Modeling (Margin, MoM & Break-Even)',
    summary:
      'Construct audit-ready unit economics, growth formulas, and sensitivity checks inside spreadsheets.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'Growth & Variance Without #DIV/0!',
        explanation:
          'Month-over-Month (MoM) growth is (Current - Prior) / Prior. Whenever Prior can equal 0 or blank, wrap the ratio in IFERROR or check Prior > 0 so executive scorecards never display #DIV/0!.',
        keyTakeaway: 'Always guard denominators with IF(Prior<=0, "", (Current-Prior)/Prior).',
      },
      {
        heading: 'Contribution Margin & Break-Even Units',
        explanation:
          'Contribution Margin per Unit = Net Selling Price − Variable Unit Cost. Break-Even Units = Fixed Overhead / Contribution Margin per Unit. This formula answers "how many orders must a warehouse or product line move to cover fixed costs?"',
        keyTakeaway: 'Break-Even Volume = Fixed Costs / (Unit Price − Variable Cost per Unit).',
      },
    ],
    syntaxReference: [
      {
        label: 'MoM / YoY Growth %',
        syntax: '=IF(prior_val=0, NA(), (current_val - prior_val) / prior_val)',
        usage: 'Clean period-over-period growth rate.',
      },
      {
        label: 'Net Line Revenue',
        syntax: '=quantity * unit_price * (1 - discount_pct)',
        usage: 'Computes net revenue after promotional discount.',
      },
      {
        label: 'Net Present Value (Cash Flows)',
        syntax: '=NPV(discount_rate, cf_year1:cf_yearN) + initial_outlay_year0',
        usage: 'In Excel, NPV starts discounting at period 1—add negative Year 0 investment outside NPV().',
      },
    ],
    workedExample: {
      scenario:
        'A regional warehouse hub (HUB-S) carries $39,000 monthly overhead. Average order contribution margin after variable freight is $65 per order.',
      steps: [
        {
          stepTitle: '1. Verify fixed and variable inputs',
          detail: 'Fixed Cost = $39,000/month. Contribution Margin per Order = $65.',
        },
        {
          stepTitle: '2. Apply the break-even formula',
          detail: 'Divide monthly fixed overhead by unit contribution margin.',
          codeOrFormula: '=39000 / 65  -->  600 orders/month',
        },
        {
          stepTitle: '3. Add sensitivity check',
          detail: 'If variable freight rises by $5/order (margin drops to $60), break-even jumps to 650 orders (+8.3% volume required).',
        },
      ],
      outcome:
        'Operations sees the exact volume threshold required before HUB-S turns profitable.',
    },
    commonPitfalls: [
      {
        mistake: 'Including Year 0 initial investment inside Excel =NPV(rate, C1:C5)',
        whyItBreaks: 'Excel discounts the first argument inside NPV() by one period (1 + r)^1 instead of treating it as Today (t=0).',
        fix: 'Put Year 0 cash flow OUTSIDE: =NPV(rate, Year1:YearN) + Year0_Outflow.',
      },
      {
        mistake: 'Mixing Markup % with Gross Margin %',
        whyItBreaks: 'Cost $60 sold for $100 is 66.7% markup ($40/$60) but 40.0% gross margin ($40/$100).',
        fix: 'In business analytics, Margin % always uses Revenue in the denominator.',
      },
    ],
    cheatSheet: [
      'Growth % = (New - Old) / Old.',
      'Gross Margin % = (Net Revenue - COGS) / Net Revenue.',
      'Break-Even Units = Fixed Cost / (Unit Price - Unit Variable Cost).',
      'Excel NPV: =NPV(rate, CF1:CFn) + CF0.',
    ],
  },

  // ============================================================
  // MODULE 3: SQL FOR DATA ANALYSIS
  // ============================================================
  {
    id: 'm3-l1',
    moduleId: 'mod-3',
    order: 1,
    title: 'Relational Filtering, CASE WHEN & Null-Safe Cleaning',
    summary:
      'Write expressive WHERE clauses, normalize dirty text, handle NULL three-valued logic, and bucket metrics with CASE WHEN.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'Logical Execution Order vs. Written Order',
        explanation:
          'You write SELECT ... FROM ... WHERE ..., but SQL evaluates FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT. That is why a column alias created in SELECT cannot be referenced inside WHERE.',
        keyTakeaway: 'WHERE runs before SELECT; put raw expressions or a CTE around aliases you need to filter.',
      },
      {
        heading: 'Three-Valued Logic (TRUE, FALSE, UNKNOWN)',
        explanation:
          'Comparing anything to NULL with = or != evaluates to UNKNOWN, never TRUE. Writing WHERE status != "Cancelled" silently drops rows where status IS NULL unless you explicitly allow IS NULL or wrap in COALESCE.',
        keyTakeaway: 'Use IS NULL / IS NOT NULL—never = NULL or != NULL.',
      },
      {
        heading: 'Conditional Bucketing with CASE WHEN',
        explanation:
          'CASE WHEN lets you classify rows (e.g., SLA Met vs. Breached, or Credit Utilization Tiers) and compute conditional counts inside SUM(CASE WHEN ... THEN 1 ELSE 0 END).',
        keyTakeaway: 'CASE evaluates top-to-bottom and stops at the first matching WHEN.',
      },
    ],
    syntaxReference: [
      {
        label: 'Null-Safe & Case-Normalized Filter',
        syntax: "SELECT * FROM operations_shipments WHERE LOWER(TRIM(carrier)) = 'apexfreight' AND delivery_days IS NOT NULL;",
        usage: 'Combines casing normalization with safe NULL exclusion.',
      },
      {
        label: 'Conditional Flagging',
        syntax: "CASE WHEN delivery_days > sla_target_days THEN 'Breach' ELSE 'On Time' END AS sla_flag",
        usage: 'Creates reusable classification dimensions inline.',
      },
    ],
    workedExample: {
      scenario:
        'Audit operations_shipments for completed shipments that breached SLA without accidentally misclassifying "In Transit" NULL rows.',
      steps: [
        {
          stepTitle: '1. Exclude uncompleted rows explicitly',
          detail: 'Filter WHERE delivery_days IS NOT NULL so open shipments are excluded.',
        },
        {
          stepTitle: '2. Normalize carrier name and flag breaches',
          detail: 'Use LOWER(carrier) and CASE WHEN delivery_days > sla_target_days.',
          codeOrFormula:
            "SELECT shipment_id, LOWER(carrier) AS carrier_clean, delivery_days, sla_target_days,\n  CASE WHEN delivery_days > sla_target_days THEN 'Breached' ELSE 'Met' END AS sla_status\nFROM operations_shipments\nWHERE delivery_days IS NOT NULL;",
        },
      ],
      outcome:
        'You get 18 clean rows with normalized carrier names and accurate SLA status flags.',
    },
    commonPitfalls: [
      {
        mistake: 'Using WHERE alias_name = ... in the same SELECT block',
        whyItBreaks: 'WHERE executes before SELECT projections exist.',
        fix: 'Repeat the expression in WHERE or compute it in a CTE first.',
      },
      {
        mistake: 'Writing WHERE col != "A" when NULLs are present',
        whyItBreaks: 'NULL != "A" is UNKNOWN, silently dropping NULL rows.',
        fix: 'Use COALESCE(col, "") != "A" or (col != "A" OR col IS NULL).',
      },
    ],
    cheatSheet: [
      'SQL order: FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT.',
      'Always test NULLs with IS NULL / IS NOT NULL or COALESCE().',
      'Conditional count pattern: SUM(CASE WHEN cond THEN 1 ELSE 0 END).',
    ],
  },
  {
    id: 'm3-l2',
    moduleId: 'mod-3',
    order: 2,
    title: 'Multi-Table INNER vs LEFT JOIN & Fan-Out Prevention',
    summary:
      'Combine orders, customers, and products accurately while preventing duplicate rows and broken LEFT JOIN filters.',
    durationMinutes: 28,
    coreConcepts: [
      {
        heading: 'INNER JOIN vs. LEFT JOIN',
        explanation:
          'INNER JOIN returns only keys present in both tables. LEFT JOIN preserves every row from the left table and fills unmatched right columns with NULL—essential for finding customers with zero orders or hubs with zero shipments.',
        keyTakeaway: 'Use LEFT JOIN whenever losing unmatched left-table entities would bias your denominator.',
      },
      {
        heading: 'The Silent LEFT JOIN Murderer',
        explanation:
          'If you LEFT JOIN orders onto customers and then put WHERE o.status = "Completed" in the WHERE clause, NULL rows from non-ordering customers fail the check—turning your LEFT JOIN back into an INNER JOIN!',
        keyTakeaway: 'Put right-table filter conditions inside the ON clause (AND o.status = "Completed") to preserve unmatched left rows.',
      },
      {
        heading: 'Join Fan-Out Check',
        explanation:
          'Joining two one-to-many tables directly multiplies rows (e.g., 3 order items × 2 shipments = 6 rows), inflating SUM(order_total). Always verify row count before and after joining.',
        keyTakeaway: 'Aggregate child tables to the parent grain in a CTE before joining.',
      },
    ],
    syntaxReference: [
      {
        label: 'Multi-Table Retail Star Join',
        syntax:
          'SELECT o.order_id, c.segment, p.category, o.quantity * p.unit_price * (1 - o.discount_pct) AS net_rev\nFROM retail_orders o\nINNER JOIN retail_customers c ON o.customer_id = c.customer_id\nINNER JOIN retail_products p ON o.product_id = p.product_id;',
        usage: 'Joins fact table to two dimension tables cleanly.',
      },
      {
        label: 'Preserving Unmatched Left Rows',
        syntax:
          "SELECT c.customer_id, COUNT(o.order_id) AS completed_orders\nFROM retail_customers c\nLEFT JOIN retail_orders o ON c.customer_id = o.customer_id AND o.status = 'Completed'\nGROUP BY c.customer_id;",
        usage: 'Keeps customers who have 0 completed orders.',
      },
    ],
    workedExample: {
      scenario:
        'Find total Completed net revenue and gross profit by customer segment using retail_orders, retail_customers, and retail_products.',
      steps: [
        {
          stepTitle: '1. Verify join keys are unique on dimensions',
          detail: 'retail_customers is unique on customer_id (10 rows); retail_products is unique on product_id (6 rows). Zero fan-out risk.',
        },
        {
          stepTitle: '2. Join fact to both dimensions and filter Completed',
          detail: 'Compute Net Revenue and COGS per order line.',
          codeOrFormula:
            "SELECT c.segment,\n  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue,\n  ROUND(SUM(o.quantity * (p.unit_price * (1 - o.discount_pct) - p.unit_cost)), 2) AS gross_profit\nFROM retail_orders o\nJOIN retail_customers c ON o.customer_id = c.customer_id\nJOIN retail_products p ON o.product_id = p.product_id\nWHERE o.status = 'Completed'\nGROUP BY c.segment\nORDER BY net_revenue DESC;",
        },
      ],
      outcome:
        'Enterprise, SMB, and Consumer segments reconcile cleanly with exact net revenue and gross profit totals.',
    },
    commonPitfalls: [
      {
        mistake: 'Filtering a LEFT JOINed table in WHERE instead of ON',
        whyItBreaks: 'Drops all unmatched left rows whose right columns are NULL.',
        fix: 'Move right-table predicates into the ON clause.',
      },
      {
        mistake: 'Joining two many-to-one tables without checking key uniqueness',
        whyItBreaks: 'Multiplies sums silently without throwing any SQL error.',
        fix: 'Check row counts before vs. after each JOIN.',
      },
    ],
    cheatSheet: [
      'LEFT JOIN + right filter in ON preserves 0-match rows; filter in WHERE converts to INNER.',
      'Check grain: Fact -> Dimension is safe; Fact -> Fact risks fan-out.',
      'Use table aliases (o, c, p) and qualify every column in multi-table queries.',
    ],
  },
  {
    id: 'm3-l3',
    moduleId: 'mod-3',
    order: 3,
    title: 'Group Aggregations, HAVING & Multi-Step WITH CTEs',
    summary:
      'Structure complex analyses into clean, readable Common Table Expressions and filter aggregated groups with HAVING.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'WHERE vs. HAVING',
        explanation:
          'WHERE filters individual input rows BEFORE grouping. HAVING filters aggregated groups AFTER GROUP BY completes (for example, keeping only customers with >= 2 orders or departments exceeding budget).',
        keyTakeaway: 'Row filter -> WHERE. Aggregate filter (COUNT, SUM, AVG) -> HAVING.',
      },
      {
        heading: 'Composing Pipelines with CTEs (WITH)',
        explanation:
          'Deeply nested subqueries are hard to debug and harder for teammates to review. Common Table Expressions (WITH step1 AS (...), step2 AS (...)) let you read analytical logic top-to-bottom like recipes.',
        keyTakeaway: 'Use one CTE per logical transformation: clean -> aggregate -> rank/compare.',
      },
    ],
    syntaxReference: [
      {
        label: 'GROUP BY + HAVING',
        syntax:
          'SELECT account_id, COUNT(*) AS txn_count, SUM(amount) AS total_spend\nFROM credit_card_transactions\nGROUP BY account_id\nHAVING COUNT(*) >= 2;',
        usage: 'Filters to active multi-transaction accounts after grouping.',
      },
      {
        label: 'Multi-Step CTE Pipeline',
        syntax:
          'WITH base AS (SELECT ...), summary AS (SELECT ... FROM base GROUP BY ...)\nSELECT * FROM summary;',
        usage: 'Avoids nested subqueries and prevents fan-out when combining metrics.',
      },
    ],
    workedExample: {
      scenario:
        'Compare each HR department actual active payroll against its approved budget using a CTE + JOIN.',
      steps: [
        {
          stepTitle: '1. Aggregate active employees by department in a CTE',
          detail: "Filter attrition = 'No' first so departed employees are excluded from active payroll.",
        },
        {
          stepTitle: '2. Join aggregated CTE to hr_department_budgets',
          detail: 'Compute budget variance (budget - actual_payroll).',
          codeOrFormula:
            "WITH active_payroll AS (\n  SELECT department, COUNT(*) AS active_headcount, SUM(annual_salary) AS total_salary\n  FROM hr_employees\n  WHERE attrition = 'No'\n  GROUP BY department\n)\nSELECT b.department, a.active_headcount, b.target_headcount, a.total_salary, b.annual_payroll_budget,\n  b.annual_payroll_budget - a.total_salary AS budget_headroom\nFROM hr_department_budgets b\nLEFT JOIN active_payroll a ON b.department = a.department\nORDER BY budget_headroom ASC;",
        },
      ],
      outcome:
        'Finance sees exact active headcount vs. target and remaining salary headroom per department.',
    },
    commonPitfalls: [
      {
        mistake: 'Including ungrouped non-aggregate columns in SELECT',
        whyItBreaks: 'Standard SQL rejects columns in SELECT that are neither in GROUP BY nor inside an aggregate.',
        fix: 'Every non-aggregated SELECT expression must appear in GROUP BY.',
      },
      {
        mistake: 'Using COUNT(*) instead of COUNT(col) when checking non-null counts',
        whyItBreaks: 'COUNT(*) counts every row including NULLs; COUNT(col) counts only non-null values.',
        fix: 'Choose COUNT(*) for row totals and COUNT(col) when NULLs should be skipped.',
      },
    ],
    cheatSheet: [
      'WHERE = before GROUP BY; HAVING = after GROUP BY.',
      'COUNT(*) counts NULLs; COUNT(col) ignores NULLs; COUNT(DISTINCT col) deduplicates.',
      'Pre-aggregate in a CTE before joining summary tables to avoid fan-out.',
    ],
  },
  {
    id: 'm3-l4',
    moduleId: 'mod-3',
    order: 4,
    title: 'Window Functions (ROW_NUMBER, RANK & Partition Shares)',
    summary:
      'Compute top-N per group, running totals, and % of category totals without collapsing individual rows.',
    durationMinutes: 30,
    coreConcepts: [
      {
        heading: 'Window Functions Keep Row Granularity',
        explanation:
          'Unlike GROUP BY, which collapses 20 rows into 4 group rows, a window function (OVER (...)) computes an aggregate or rank across related rows while preserving every individual row.',
        keyTakeaway: 'GROUP BY shrinks rows; OVER() enriches rows.',
      },
      {
        heading: 'ROW_NUMBER vs. RANK vs. DENSE_RANK',
        explanation:
          'Given ties [100, 100, 90]: ROW_NUMBER assigns 1, 2, 3 (arbitrary tie-break); RANK assigns 1, 1, 3 (skips 2); DENSE_RANK assigns 1, 1, 2 (no gaps). Use DENSE_RANK or RANK when ties represent equal merit.',
        keyTakeaway: 'Use ROW_NUMBER() for deterministic deduplication (with unique tie-breaker); use DENSE_RANK() for top-N tiers.',
      },
      {
        heading: 'Share of Partition Total',
        explanation:
          'Dividing a row metric by SUM(metric) OVER (PARTITION BY group) computes each row or sub-category’s share of its parent total in a single pass—no self-join required.',
        keyTakeaway: 'metric * 100.0 / SUM(metric) OVER (PARTITION BY parent) gives instant mix %.',
      },
    ],
    syntaxReference: [
      {
        label: 'Top-N Per Category',
        syntax:
          'WITH ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY department ORDER BY annual_salary DESC) AS sal_rank\n  FROM hr_employees\n)\nSELECT * FROM ranked WHERE sal_rank <= 2;',
        usage: 'Cleanest SQL pattern for "top 2 earners per department".',
      },
      {
        label: 'Running Cumulative Total',
        syntax:
          'SELECT txn_id, txn_date, amount, SUM(amount) OVER (ORDER BY txn_date, txn_id) AS running_spend\nFROM credit_card_transactions;',
        usage: 'Adding ORDER BY inside OVER() switches SUM() from partition total to running cumulative sum.',
      },
    ],
    workedExample: {
      scenario:
        'Rank employees within each department by annual_salary and calculate each employee’s % share of their department payroll.',
      steps: [
        {
          stepTitle: '1. Partition by department',
          detail: 'Both DENSE_RANK() and SUM(annual_salary) share PARTITION BY department.',
        },
        {
          stepTitle: '2. Write the window query',
          detail: 'Multiply by 100.0 to avoid integer division.',
          codeOrFormula:
            "SELECT emp_id, full_name, department, annual_salary,\n  DENSE_RANK() OVER (PARTITION BY department ORDER BY annual_salary DESC) AS dept_rank,\n  ROUND(annual_salary * 100.0 / SUM(annual_salary) OVER (PARTITION BY department), 1) AS pct_of_dept_pay\nFROM hr_employees\nWHERE attrition = 'No'\nORDER BY department, dept_rank;",
        },
      ],
      outcome:
        'Leadership sees exact within-department pay ranks and payroll concentration without writing multiple subqueries.',
    },
    commonPitfalls: [
      {
        mistake: 'Trying to filter a window function in WHERE (WHERE ROW_NUMBER() OVER (...) = 1)',
        whyItBreaks: 'Window functions execute AFTER WHERE and GROUP BY.',
        fix: 'Wrap the window query in a CTE and filter in the outer SELECT.',
      },
      {
        mistake: 'Forgetting ORDER BY tie-breakers in running totals',
        whyItBreaks: 'Non-unique dates cause peer rows to share cumulative sums unexpectedly.',
        fix: 'Include the unique primary key as the final ORDER BY tie-breaker (e.g., ORDER BY ship_date, shipment_id).',
      },
    ],
    cheatSheet: [
      'Filter window results in a CTE (never directly in WHERE).',
      'ROW_NUMBER: 1,2,3 | RANK: 1,1,3 | DENSE_RANK: 1,1,2.',
      'OVER (PARTITION BY x) = group total; OVER (PARTITION BY x ORDER BY y) = running total.',
    ],
  },

  // ============================================================
  // MODULE 4: PYTHON FOR DATA ANALYSIS
  // MODULE 5: STATISTICS & EXPERIMENTATION
  // ============================================================
  ...PYTHON_LESSONS,
  ...STATISTICS_LESSONS,

  // ============================================================
  // MODULE 6: DATA VISUALIZATION & BI STORYTELLING
  // ============================================================
  {
    id: 'm4-l1',
    moduleId: 'mod-4',
    order: 1,
    title: 'Visual Encoding & Chart Selection Matrix',
    summary:
      'Pick the highest-precision visual encoding for trends, category comparisons, distributions, and part-to-whole shares.',
    durationMinutes: 20,
    coreConcepts: [
      {
        heading: 'Cleveland & McGill Perceptual Hierarchy',
        explanation:
          'Human eyes judge position along a common scale (bar charts, line charts, dot plots) far more accurately than angles or area (pie charts, treemaps, bubble sizes). Default to bar and line charts unless a specialized encoding adds clear value.',
        keyTakeaway: 'Position on a shared axis beats area, angle, and color intensity every time.',
      },
      {
        heading: 'Intent-to-Chart Mapping',
        explanation:
          'Use Line charts for continuous time trends; Horizontal Bar charts for ranked categories with long labels; Scatter plots for 2-variable relationships (e.g., Credit Limit vs. Balance); Histograms/Boxplots for spread and outliers.',
        keyTakeaway: 'Never use a line chart across unordered nominal categories—lines imply sequence.',
      },
    ],
    syntaxReference: [
      {
        label: 'Time Trend -> Line Chart',
        syntax: 'X-axis: Chronological Date | Y-axis: Metric | <= 4 Series Lines',
        usage: 'More than 4 overlapping lines creates spaghetti—switch to small multiples.',
      },
      {
        label: 'Category Ranking -> Sorted Horizontal Bar',
        syntax: 'Y-axis: Sorted Categories (Desc) | X-axis: Metric starting strictly at 0',
        usage: 'Always start bar charts at zero; truncated bar axes exaggerate differences.',
      },
    ],
    workedExample: {
      scenario:
        'A manager asks for a 3D pie chart showing freight cost across 12 regional carriers.',
      steps: [
        {
          stepTitle: '1. Diagnose why 3D pie fails',
          detail: '12 slices create unreadable legend hopping, and 3D tilt distorts slice angles.',
        },
        {
          stepTitle: '2. Replace with Sorted Horizontal Bar + Cumulative %',
          detail: 'Sort the top 8 carriers descending and group the bottom 4 into "Other" if minor.',
        },
      ],
      outcome:
        'Stakeholders identify the top 3 cost drivers in under 3 seconds.',
    },
    commonPitfalls: [
      {
        mistake: 'Truncating a bar chart Y-axis above zero (e.g., starting at $90 to compare $95 vs $100)',
        whyItBreaks: 'Makes a 5% difference look visually like a 100% jump.',
        fix: 'Bar lengths encode magnitude from 0; only line charts may zoom with clear axis labels.',
      },
      {
        mistake: 'Dual Y-axes with arbitrary independent scales',
        whyItBreaks: 'Crossing lines look meaningful even when scales were stretched arbitrarily.',
        fix: 'Stack two synchronized charts vertically sharing the same X-axis instead.',
      },
    ],
    cheatSheet: [
      'Ranking / Comparison -> Sorted Horizontal Bar (0-baseline).',
      'Trend over Time -> Line Chart (<= 4 lines; else small multiples).',
      'Relationship -> Scatter Plot with trend/quadrant lines.',
      'Part-to-Whole -> 100% Stacked Bar (avoid >3 slices in pies).',
    ],
  },
  {
    id: 'm4-l2',
    moduleId: 'mod-4',
    order: 2,
    title: 'Star Schema Data Modeling & Filter Propagation',
    summary:
      'Structure BI models into clean Fact and Dimension tables so slicers cross-filter accurately at scale.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'Fact Tables vs. Dimension Tables',
        explanation:
          'Fact tables record measurable business events (retail_orders, credit_card_transactions) with foreign keys and numeric quantities—tall and narrow. Dimension tables describe entities (retail_customers, retail_products, Date Calendar)—wide and unique on their primary key.',
        keyTakeaway: 'Slice by Dimensions (who, what, where, when); Aggregate Facts (how much, how many).',
      },
      {
        heading: 'Why Flat Tables & Bi-Directional Filters Fail',
        explanation:
          'Bi-directional cross-filtering and many-to-many joins introduce ambiguous filter paths and slow DAX queries. Maintain clean one-to-many (1:*) single-direction relationships flowing from Dimension -> Fact.',
        keyTakeaway: 'Dimensions sit at the top ("1" side) and filter Facts ("*" side) downward.',
      },
    ],
    syntaxReference: [
      {
        label: 'Star Schema Relationship Standard',
        syntax: 'Dim_Product[product_id] (1) ---> (*) Fact_Orders[product_id]',
        usage: 'Single-direction cross-filter from dimension to fact.',
      },
      {
        label: 'Dedicated Date Dimension Rule',
        syntax: 'Dim_Date[date_key] (1) ---> (*) Fact_Orders[order_date]',
        usage: 'Required for reliable MoM, YTD, and YoY time intelligence calculations.',
      },
    ],
    workedExample: {
      scenario:
        'Connect retail_orders, retail_customers, and retail_products in Power BI.',
      steps: [
        {
          stepTitle: '1. Assign roles',
          detail: 'Fact: retail_orders. Dimensions: retail_customers (PK: customer_id), retail_products (PK: product_id), plus a continuous Date table.',
        },
        {
          stepTitle: '2. Set cardinalities and direction',
          detail: '1:* single-direction from retail_customers -> retail_orders and retail_products -> retail_orders.',
        },
        {
          stepTitle: '3. Hide foreign keys on the Fact table',
          detail: 'Hide retail_orders[customer_id] and retail_orders[product_id] in Report View so users always drag fields from Dimensions.',
        },
      ],
      outcome:
        'Any slicer on Customer Segment or Product Category filters Orders cleanly without ambiguous paths.',
    },
    commonPitfalls: [
      {
        mistake: 'Turning on "Both" (bi-directional) filter direction to make a slicer work',
        whyItBreaks: 'Causes circular ambiguity once a second Fact table (e.g., Budgets) joins the model.',
        fix: 'Use explicit DAX CROSSFILTER inside a specific measure when truly needed.',
      },
      {
        mistake: 'Using auto-generated local date hierarchies instead of a Calendar table',
        whyItBreaks: 'Missing days break time-intelligence functions like SAMEPERIODLASTYEAR.',
        fix: 'Create one continuous Calendar dimension covering full min-to-max years.',
      },
    ],
    cheatSheet: [
      'Fact = events & numbers; Dimension = descriptive attributes with unique PK.',
      '1:* relationships flowing top-down (Dimension -> Fact).',
      'Always use an explicit continuous Calendar table for time intelligence.',
    ],
  },
  {
    id: 'm4-l3',
    moduleId: 'mod-4',
    order: 3,
    title: 'DAX Evaluation Context & CALCULATE Patterns',
    summary:
      'Master Filter Context, Row Context, SUMX iterators, safe DIVIDE(), and context modification via CALCULATE().',
    durationMinutes: 28,
    coreConcepts: [
      {
        heading: 'Row Context vs. Filter Context',
        explanation:
          'Filter Context is the active set of slicer/visual filters restricting rows before a measure runs (e.g., Segment = "Enterprise"). Row Context means iterating row-by-row inside a calculated column or an X-function like SUMX(Orders, qty * price).',
        keyTakeaway: 'Never aggregate columns in a calculated column without awareness; write Measures for visuals.',
      },
      {
        heading: 'SUMX + RELATED for Multi-Table Line Math',
        explanation:
          'When quantity lives on Fact_Orders and unit_price lives on Dim_Product, SUM(Fact_Orders[quantity]) * SUM(Dim_Product[unit_price]) is WRONG because it multiplies totals instead of row pairs. Use SUMX to multiply row-by-row.',
        keyTakeaway: 'Multiply price × quantity per row inside SUMX(), never SUM() × SUM().',
      },
      {
        heading: 'CALCULATE & Safe DIVIDE',
        explanation:
          'CALCULATE(expression, filter1, filter2) is the only DAX function that alters filter context—enabling Completed Revenue, All-Region Shares, and YoY growth. Always replace "/" with DIVIDE(num, denom, 0) to prevent Infinity errors.',
        keyTakeaway: 'CALCULATE modifies filter context; DIVIDE safeguards every ratio.',
      },
    ],
    syntaxReference: [
      {
        label: 'Net Revenue Measure (SUMX + RELATED)',
        syntax:
          "Net Revenue = SUMX(FILTER(retail_orders, retail_orders[status] = \"Completed\"), retail_orders[quantity] * RELATED(retail_products[unit_price]) * (1 - retail_orders[discount_pct]))",
        usage: 'Accurate row-by-row revenue evaluation across related Fact and Dimension tables.',
      },
      {
        label: 'Gross Margin % Measure',
        syntax: 'Gross Margin % = DIVIDE([Net Revenue] - [Total COGS], [Net Revenue], 0)',
        usage: 'Handles zero-revenue slices cleanly without Infinity/NaN.',
      },
      {
        label: 'Share of All Segments',
        syntax: 'Segment Share = DIVIDE([Net Revenue], CALCULATE([Net Revenue], ALL(retail_customers[segment])))',
        usage: 'Removes the segment filter in the denominator to compute % of total.',
      },
    ],
    workedExample: {
      scenario:
        'Compute Completed Order Count and Segment Revenue Share in Power BI on the Retail dataset.',
      steps: [
        {
          stepTitle: '1. Base Completed Orders measure',
          detail: 'Use CALCULATE with an explicit status filter.',
          codeOrFormula: 'Completed Orders = CALCULATE(COUNTROWS(retail_orders), retail_orders[status] = "Completed")',
        },
        {
          stepTitle: '2. Category Share measure',
          detail: 'Divide current segment Net Revenue by ALL(retail_customers[segment]) revenue.',
          codeOrFormula: 'Revenue Share % = DIVIDE([Net Revenue], CALCULATE([Net Revenue], ALL(retail_customers[segment])), 0)',
        },
      ],
      outcome:
        'Matrix visuals display exact revenue and % share per segment that dynamically recalculate under any Region or Channel slicer.',
    },
    commonPitfalls: [
      {
        mistake: 'Multiplying two SUMs: SUM(qty) * SUM(price)',
        whyItBreaks: 'Multiplies total quantity by sum of all unit prices—off by orders of magnitude.',
        fix: 'Use SUMX(fact_table, fact[qty] * RELATED(dim[price])).',
      },
      {
        mistake: 'Writing raw A / B instead of DIVIDE(A, B)',
        whyItBreaks: 'Any filtered slice with B = 0 renders "Infinity" on dashboard cards.',
        fix: 'Always use DIVIDE(numerator, denominator, 0 or BLANK()).',
      },
    ],
    cheatSheet: [
      'Measures respond dynamically to slicers; calculated columns freeze at refresh.',
      'Row-level multiplication across tables = SUMX(..., fact[qty] * RELATED(dim[price])).',
      'Always wrap division in DIVIDE(num, den, BLANK()).',
    ],
  },
  {
    id: 'm4-l4',
    moduleId: 'mod-4',
    order: 4,
    title: 'Executive Dashboard Architecture & Visual Hygiene',
    summary:
      'Organize dashboard grids using F-pattern visual hierarchy, clear variance indicators, and low cognitive clutter.',
    durationMinutes: 20,
    coreConcepts: [
      {
        heading: 'Three-Tier Z/F-Pattern Layout',
        explanation:
          'Top row: 3–4 KPI cards showing headline value + comparison delta vs. target/prior period. Middle tier: 1–2 primary diagnostic charts (trend + driver breakdown). Bottom tier: actionable detail table for drill-through.',
        keyTakeaway: 'Never show a KPI number without context (vs. Target, Prior Month, or Benchmark).',
      },
      {
        heading: 'Color With Semantic Restraint',
        explanation:
          'Reserve saturated color strictly for meaning (emerald for on-target, amber/red for alert/SLA breach, blue for primary focus). Keep backgrounds, gridlines, and non-highlighted bars neutral slate.',
        keyTakeaway: 'Gray is your most important color—it makes real anomalies pop immediately.',
      },
    ],
    syntaxReference: [
      {
        label: 'KPI Card Anatomy',
        syntax: 'Metric Title | Formatted Big Number | Delta vs. Baseline (+4.2 pp vs. Prior)',
        usage: 'Answers "How are we doing?" and "Compared to what?" at a glance.',
      },
    ],
    workedExample: {
      scenario:
        'Redesign a cluttered 12-chart Operations spreadsheet dump into a single-screen executive SLA dashboard.',
      steps: [
        {
          stepTitle: '1. Select 4 top KPIs',
          detail: 'Completed Shipments, On-Time SLA Rate %, Avg Freight Cost/Unit, Delayed Freight Spend.',
        },
        {
          stepTitle: '2. Place 2 diagnostic charts in the middle',
          detail: 'Left: SLA Delay Rate % by Carrier (sorted bar). Right: Cost per Unit by Origin Hub vs. $4.00 target line.',
        },
        {
          stepTitle: '3. Add exception table below',
          detail: 'Show only Delayed shipments sorted by highest freight_cost so managers act immediately.',
        },
      ],
      outcome:
        'Decision latency drops from 15 minutes of hunting across tabs to 30 seconds on one page.',
    },
    commonPitfalls: [
      {
        mistake: 'Cramming 10+ charts and rainbow palettes onto one canvas',
        whyItBreaks: 'Overloads working memory so stakeholders ignore the dashboard.',
        fix: 'Limit each dashboard view to 1 question, 3–4 KPIs, and 2–3 focused charts.',
      },
      {
        mistake: 'Using inconsistent decimal precision ($4,123.4567 vs 41.2%)',
        whyItBreaks: 'Clutters tables and creates false precision.',
        fix: 'Format dollars cleanly ($4,123 or $4.1K) and rates to 1 decimal place (41.2%).',
      },
    ],
    cheatSheet: [
      'Top: KPIs with baselines | Middle: Primary drivers | Bottom: Actionable exception rows.',
      'Use muted slate for context and bold accent colors strictly for focus/alerts.',
      'Align numbers right and use tabular numerals in every table.',
    ],
  },

  // ============================================================
  // MODULE 5: APPLIED BUSINESS CASE STUDIES & CAPSTONE PROJECTS
  // ============================================================
  {
    id: 'm5-l1',
    moduleId: 'mod-5',
    order: 1,
    title: 'Retail Margin & Return-Rate Diagnostic Case',
    summary:
      'Audit omnichannel retail profitability across customer segments, discount tiers, and product lines.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'Gross vs. Net Revenue Leakage',
        explanation:
          'Gross list value (quantity × unit_price) overstates commercial performance whenever discounting and product returns rise. Analysts isolate both Cancelled/Returned leakage and promotional discount erosion.',
        keyTakeaway: 'Separate gross demand, discount giveback, returns, and COGS in a profitability waterfall.',
      },
    ],
    syntaxReference: [
      {
        label: 'Return + Cancel Rate %',
        syntax: "SUM(CASE WHEN status IN ('Returned','Cancelled') THEN 1 ELSE 0 END) * 100.0 / COUNT(*)",
        usage: 'Measures order fallout across channels or SKUs.',
      },
    ],
    workedExample: {
      scenario:
        'Examine retail_orders (18 orders) joined with retail_products and retail_customers.',
      steps: [
        {
          stepTitle: '1. Audit order status mix',
          detail: '15 orders are Completed, 2 are Returned (ORD-503, ORD-511), and 1 is Cancelled (ORD-506). Fallout rate = 3/18 = 16.7%.',
        },
        {
          stepTitle: '2. Quantify Completed Net Revenue & Gross Margin',
          detail: 'Completed net revenue totals $5,340.00 against $3,058.00 COGS, yielding $2,282.00 Gross Profit (42.7% margin).',
        },
      ],
      outcome:
        'You can pinpoint which channel/segment generates the highest margin dollars rather than just top-line volume.',
    },
    commonPitfalls: [
      {
        mistake: 'Including Returned or Cancelled orders inside Completed Net Revenue',
        whyItBreaks: 'Overstates recognized revenue and distorts unit margin.',
        fix: "Filter status = 'Completed' for revenue/margin and report return rate separately.",
      },
    ],
    cheatSheet: [
      'Profitability Waterfall: Gross List -> Less Discounts -> Net Completed Revenue -> Less COGS = Gross Profit.',
      'Check discount_pct alongside margin_pct per segment to spot margin erosion.',
    ],
  },
  {
    id: 'm5-l2',
    moduleId: 'mod-5',
    order: 2,
    title: 'Operations SLA & Freight Cost Optimization Case',
    summary:
      'Evaluate carrier reliability, hub bottlenecks, and unit freight economics using operations_shipments.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'Carrier Reliability vs. Cost Trade-Off',
        explanation:
          'The cheapest freight carrier is rarely optimal if late deliveries trigger SLA penalties or warehouse backlog. Compare Cost per Unit (SUM(freight_cost) / SUM(units)) right next to On-Time Rate.',
        keyTakeaway: 'Plot Cost/Unit against Delay Rate to find Pareto-dominant carriers.',
      },
    ],
    syntaxReference: [
      {
        label: 'Carrier Cost per Unit & Delay Rate',
        syntax:
          "SELECT LOWER(TRIM(carrier)) AS carrier, COUNT(*) AS completed, SUM(CASE WHEN status='Delayed' THEN 1 ELSE 0 END) AS delayed_cnt, ROUND(SUM(freight_cost)/SUM(units), 2) AS cost_per_unit FROM operations_shipments WHERE delivery_days IS NOT NULL GROUP BY LOWER(TRIM(carrier));",
        usage: 'Cleanly benchmarks carrier cost efficiency and SLA reliability.',
      },
    ],
    workedExample: {
      scenario:
        'Evaluate the 18 completed/delayed shipments in operations_shipments (excluding the 2 In Transit shipments).',
      steps: [
        {
          stepTitle: '1. Normalize carrier names',
          detail: 'Merge "apexfreight" into "ApexFreight" and "swifthaul" into "SwiftHaul".',
        },
        {
          stepTitle: '2. Benchmark delay rates',
          detail: '6 of 18 completed shipments are Delayed (33.3% overall breach rate), costing $2,900 in delayed freight.',
        },
      ],
      outcome:
        'Operations gains exact carrier and hub targets to cut SLA breaches.',
    },
    commonPitfalls: [
      {
        mistake: 'Including In Transit rows in the SLA denominator before they deliver',
        whyItBreaks: 'Artificially lowers the delay rate by inflating the denominator with open shipments.',
        fix: 'Evaluate SLA only on closed deliveries (status IN ("Delivered", "Delayed")).',
      },
    ],
    cheatSheet: [
      'Exclude In Transit rows when computing completed transit days and SLA %.',
      'Always evaluate Cost/Unit alongside SLA Delay Rate %.',
    ],
  },
  {
    id: 'm5-l3',
    moduleId: 'mod-5',
    order: 3,
    title: 'Credit Card Risk, Utilization & Fraud Triage Case',
    summary:
      'Analyze credit utilization, delinquency exposure, authorization decline rates, and international fraud flags.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'Credit Utilization & Delinquency Exposure',
        explanation:
          'Credit Utilization = current_balance / credit_limit. Accounts crossing 75%+ utilization often exhibit elevated delinquency and transaction declines, threatening credit loss reserves.',
        keyTakeaway: 'Join cardholder_accounts with transaction statuses to tie risk tiers to spend loss.',
      },
      {
        heading: 'Interchange Revenue vs. Fraud Exposure',
        explanation:
          'Approved transactions generate interchange_fee revenue, whereas Declined and Flagged events generate $0 interchange and signal either credit distress or cross-border fraud risk.',
        keyTakeaway: 'Segment international vs. domestic transactions by status to isolate false-positive vs. fraud patterns.',
      },
    ],
    syntaxReference: [
      {
        label: 'Account Utilization %',
        syntax: 'ROUND(current_balance * 100.0 / credit_limit, 1) AS utilization_pct',
        usage: 'Identifies high-risk revolving accounts near credit exhaustion.',
      },
    ],
    workedExample: {
      scenario:
        'Audit cardholder_accounts (8 accounts) and credit_card_transactions (16 transactions).',
      steps: [
        {
          stepTitle: '1. Flag high-utilization accounts (>= 75%)',
          detail: 'ACC-103 ($3,200/$4,000 = 80.0%, 35 DPD) and ACC-105 ($2,700/$3,000 = 90.0%, 62 DPD) are both delinquent.',
        },
        {
          stepTitle: '2. Inspect Flagged international spend',
          detail: 'Both Flagged transactions (TXN-903 $890, TXN-909 $2,100) have is_international = 1—totaling $2,990 in blocked cross-border volume.',
        },
      ],
      outcome:
        'Risk teams receive clear high-utilization watchlists and cross-border rule thresholds.',
    },
    commonPitfalls: [
      {
        mistake: 'Summing transaction amount across Approved + Declined + Flagged without filtering',
        whyItBreaks: 'Overstates settled card volume and confuses attempted spend with booked volume.',
        fix: "Filter status = 'Approved' for settled volume and interchange revenue.",
      },
    ],
    cheatSheet: [
      'Utilization = current_balance / credit_limit.',
      'Separate Approved (revenue-bearing) vs. Declined/Flagged (risk/friction) spend.',
    ],
  },
  {
    id: 'm5-l4',
    moduleId: 'mod-5',
    order: 4,
    title: 'Workforce Attrition & Compensation Equity Case',
    summary:
      'Diagnose turnover drivers, overtime burn, tenure vulnerability, and department budget variances in HR.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'Segmented Attrition Rates',
        explanation:
          'Headline company turnover hides where talent actually leaves. Cutting attrition by Overtime (Yes/No), Department, and Role Level isolates whether departures reflect burnout, early-tenure onboarding gaps, or pay compression.',
        keyTakeaway: 'Cross-tabulate attrition by overtime and tenure band to find actionable levers.',
      },
    ],
    syntaxReference: [
      {
        label: 'Segmented Attrition Rate',
        syntax:
          "SELECT overtime, COUNT(*) AS headcount, SUM(CASE WHEN attrition='Yes' THEN 1 ELSE 0 END) AS departures, ROUND(SUM(CASE WHEN attrition='Yes' THEN 1 ELSE 0 END)*100.0/COUNT(*), 1) AS attrition_pct FROM hr_employees GROUP BY overtime;",
        usage: 'Exposes overtime correlation cleanly.',
      },
    ],
    workedExample: {
      scenario:
        'Investigate the 16 records in hr_employees against hr_department_budgets.',
      steps: [
        {
          stepTitle: '1. Measure overall and overtime attrition',
          detail: '5 of 16 employees left (31.25% overall). Among the 6 overtime workers, 5 left (83.3%); among 10 non-overtime workers, 0 left (0.0%).',
        },
        {
          stepTitle: '2. Check active payroll vs. budget',
          detail: 'Active Engineering payroll ($588,000 across 5 active engineers) leaves $62,000 headroom vs. its $650,000 budget.',
        },
      ],
      outcome:
        'People Ops gets an immediate retention target—rebalancing overtime workloads in Sales and Operations.',
    },
    commonPitfalls: [
      {
        mistake: 'Including already-departed employees in current active payroll cost',
        whyItBreaks: 'Overstates current run-rate payroll against department budgets.',
        fix: "Filter attrition = 'No' when auditing current active headcount and budget headroom.",
      },
    ],
    cheatSheet: [
      'Always filter attrition = "No" for active headcount and payroll budgets.',
      'Compare attrition rates across cohorts (overtime, tenure, level) rather than raw departure counts alone.',
    ],
  },

  // ============================================================
  // MODULE 6: INTERVIEW PREP & SCENARIO-BASED MOCK TESTS
  // ============================================================
  {
    id: 'm6-l1',
    moduleId: 'mod-6',
    order: 1,
    title: 'SQL Live Coding & Debugging Patterns',
    summary:
      'Spot the 5 classic SQL interview traps—integer division, LEFT JOIN WHERE filters, NULLs in NOT IN, and duplicate ranks.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'Top 4 Interview SQL Traps',
        explanation:
          '1) Integer division: 3 / 4 evaluates to 0 in PostgreSQL/SQLite unless multiplied by 1.0 or CAST to FLOAT. 2) NOT IN (subquery with NULL) returns 0 rows because x != NULL is UNKNOWN—use NOT EXISTS instead. 3) Filtering a LEFT JOIN right table in WHERE turns it into INNER JOIN. 4) ROW_NUMBER() drops tied 2nd-place winners when prompt asks for "top 2 salaries" (use DENSE_RANK()).',
        keyTakeaway: 'Narrate edge cases (NULLs, ties, zero denominators) out loud during live coding.',
      },
    ],
    syntaxReference: [
      {
        label: 'Safe Ratio & Zero Guard',
        syntax: 'ROUND(numerator * 100.0 / NULLIF(denominator, 0), 1)',
        usage: 'Prevents both integer truncation and divide-by-zero crashes.',
      },
      {
        label: 'Anti-Join Safe Against NULLs',
        syntax: 'SELECT c.* FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);',
        usage: 'Never fails when subqueries contain NULL keys (unlike NOT IN).',
      },
    ],
    workedExample: {
      scenario:
        'Interview prompt: "This query returns 0 rows when finding customers who never ordered, even though 3 customers have no orders. Fix it."',
      steps: [
        {
          stepTitle: '1. Inspect the buggy query',
          detail: 'SELECT * FROM retail_customers WHERE customer_id NOT IN (SELECT customer_id FROM retail_orders); — suppose one test order has customer_id IS NULL.',
        },
        {
          stepTitle: '2. Explain why NOT IN fails',
          detail: 'x NOT IN (1, 2, NULL) expands to x != 1 AND x != 2 AND x != NULL -> UNKNOWN for every row.',
        },
        {
          stepTitle: '3. Rewrite with LEFT JOIN ... IS NULL or NOT EXISTS',
          detail: 'LEFT JOIN retail_orders o ON c.customer_id = o.customer_id WHERE o.order_id IS NULL.',
        },
      ],
      outcome:
        'You fix the bug in 30 seconds and explain three-valued NULL logic clearly to the interviewer.',
    },
    commonPitfalls: [
      {
        mistake: 'Jumping straight to typing SQL without confirming output grain and edge cases',
        whyItBreaks: 'Misunderstanding "top 2 per group with ties" vs "exactly 2 rows" costs interview points.',
        fix: 'Spend 45 seconds confirming: grain of output, NULL handling, tie-breaking, and sort order.',
      },
    ],
    cheatSheet: [
      'Always use 100.0 * num / NULLIF(den, 0) for SQL percentages.',
      'Prefer NOT EXISTS or LEFT JOIN ... IS NULL over NOT IN.',
      'Clarify ties: ROW_NUMBER (strict count) vs. DENSE_RANK (tie-inclusive).',
    ],
  },
  {
    id: 'm6-l2',
    moduleId: 'mod-6',
    order: 2,
    title: 'Product & Business Case Sizing Frameworks',
    summary:
      'Break down open-ended market sizing, funnel sizing, and experiment lift prompts with structured arithmetic.',
    durationMinutes: 22,
    coreConcepts: [
      {
        heading: 'Funnel & Impact Sizing Structure',
        explanation:
          'Interviewers test whether you think in structured trees: Traffic × Conversion Rate × AOV × Gross Margin %. State your assumptions explicitly, use round numbers for mental math, and sensitivity-check the most uncertain rate.',
        keyTakeaway: 'Clear assumptions + clean funnel math > memorizing obscure facts.',
      },
    ],
    syntaxReference: [
      {
        label: 'E-Commerce Funnel Impact Equation',
        syntax: 'Incremental Profit = Monthly Sessions * Funnel Lift (pp) * AOV * Gross Margin %',
        usage: 'Sizes the dollar value of a checkout or product fix in interviews.',
      },
    ],
    workedExample: {
      scenario:
        'Prompt: "Our checkout page gets 100,000 sessions/month with a 3.0% conversion rate, $120 AOV, and 40% gross margin. How much annual gross profit does a +0.5 pp conversion lift generate?"',
      steps: [
        {
          stepTitle: '1. Monthly incremental orders',
          detail: '100,000 × 0.5% (0.005) = 500 incremental orders/month.',
        },
        {
          stepTitle: '2. Monthly incremental gross profit',
          detail: '500 orders × $120 AOV × 40% margin = 500 × $48 = $24,000/month.',
        },
        {
          stepTitle: '3. Annualize cleanly',
          detail: '$24,000 × 12 months = $288,000/year incremental gross profit.',
        },
      ],
      outcome:
        'You walk the interviewer smoothly from sessions -> orders -> revenue -> gross profit in 60 seconds.',
    },
    commonPitfalls: [
      {
        mistake: 'Quoting gross revenue lift as pure profit impact',
        whyItBreaks: 'Forgetting COGS/margin overstates bottom-line impact by 2×–3×.',
        fix: 'Always ask or multiply by Gross Margin % when estimating business ROI.',
      },
    ],
    cheatSheet: [
      'Write the equation first, plug clean numbers second.',
      'Distinguish Revenue Impact from Gross Profit Impact (Revenue × Margin %).',
    ],
  },
  {
    id: 'm6-l3',
    moduleId: 'mod-6',
    order: 3,
    title: 'Metric Drop Root-Cause Investigation Playbook',
    summary:
      'Diagnose sudden KPI drops systematically using the 5-layer checklist: Data -> External -> Seasonality -> Segment -> Funnel.',
    durationMinutes: 25,
    coreConcepts: [
      {
        heading: 'The 5-Layer Diagnostic Sequence',
        explanation:
          'Never guess a single cause first ("maybe competitors ran a promo"). Always rule out measurement issues before business shifts: (1) Logging/ETL/Metric definition bug, (2) Calendar/Seasonality/Holidays, (3) External shocks/Outages, (4) Mix shift or isolated segment (browser, mobile app, region, carrier), (5) Upstream/downstream funnel shift.',
        keyTakeaway: 'Rule out data bugs and calendar shifts first; then isolate which segment moved.',
      },
    ],
    syntaxReference: [
      {
        label: 'Mix-Shift vs. Rate-Change Check',
        syntax: 'Total Rate = SUM(Segment Share * Segment Rate)',
        usage: 'Simpson’s Paradox happens when every segment improves or stays flat, yet overall average drops because low-converting traffic surged.',
      },
    ],
    workedExample: {
      scenario:
        'Prompt: "Our overall Retail Net Margin % dropped 4.0 percentage points week-over-week. How do you investigate?"',
      steps: [
        {
          stepTitle: '1. Verify data integrity',
          detail: 'Check row counts, duplicate order IDs, NULL product costs, or promo discount_pct ingestion errors.',
        },
        {
          stepTitle: '2. Slice by channel, category, and segment',
          detail: 'Did Mobile App shift from high-margin Accessories (50% margin) toward lower-margin Hardware (40% margin)? Or did discount_pct jump on one promo?',
        },
        {
          stepTitle: '3. Check returns/cancellations timing',
          detail: 'Verify whether a batch of delayed returns posted in the current week.',
        },
      ],
      outcome:
        'You separate logging artifacts, mix shifts, and true unit-margin erosion methodically.',
    },
    commonPitfalls: [
      {
        mistake: 'Ignoring Simpson’s Paradox (traffic mix shift)',
        whyItBreaks: 'Blaming checkout UX when a surge of low-intent paid social traffic diluted overall conversion.',
        fix: 'Inspect segment volumes alongside segment rates.',
      },
    ],
    cheatSheet: [
      'Order of diagnosis: 1) Data/ETL -> 2) Seasonality -> 3) External -> 4) Segment/Mix Shift -> 5) Funnel Step.',
      'Always check both Volume Share and Rate per segment (Simpson’s Paradox).',
    ],
  },
  {
    id: 'm6-l4',
    moduleId: 'mod-6',
    order: 4,
    title: 'Behavioral STAR Stories & Stakeholder Pushback',
    summary:
      'Present analytical wins cleanly using STAR-I (Situation, Task, Action, Result, Impact) and navigate scope creep tactfully.',
    durationMinutes: 18,
    coreConcepts: [
      {
        heading: 'Analytical STAR-I Storytelling',
        explanation:
          'Keep Situation/Task under 20% of your answer. Spend 60% on Action (how you diagnosed the metric, caught a data flaw, or built the SQL/BI solution) and 20% on quantified Result/Impact (hours saved, margin protected, decision changed).',
        keyTakeaway: 'Focus on YOUR analytical judgment and quantified outcome, not team background.',
      },
      {
        heading: 'Handling "Just Pull Me This Data" Requests',
        explanation:
          'When an executive demands an unvalidated data dump immediately, never simply say "no." Acknowledge the urgency, clarify the underlying decision, offer a quick directional figure with caveats, and schedule the clean validated cut.',
        keyTakeaway: 'Align on the decision first; offer fast directional clarity while protecting data integrity.',
      },
    ],
    syntaxReference: [
      {
        label: 'Stakeholder Trade-Off Script',
        syntax:
          '"To make sure I pull the exact cut you need for [Decision], should we include [Edge Case]? I can share a directional view by [Time] and full QA-verified numbers by [Time]."',
        usage: 'Turns ad-hoc data pulls into strategic analytical partnerships.',
      },
    ],
    workedExample: {
      scenario:
        'Prompt: "Tell me about a time a stakeholder disagreed with your numbers."',
      steps: [
        {
          stepTitle: '1. Situation & Task',
          detail: 'Sales VP saw $6,100 gross list value in a raw export while my BI dashboard showed $5,340 net completed revenue.',
        },
        {
          stepTitle: '2. Action',
          detail: 'Reconciled row-by-row in 10 minutes: raw export included 2 Returned orders and 1 Cancelled order plus unapplied discounts.',
        },
        {
          stepTitle: '3. Result & Impact',
          detail: 'Added an explicit "Gross Demand vs. Completed Net Revenue" bridge to the dashboard, eliminating weekly reconciliation disputes.',
        },
      ],
      outcome:
        'Demonstrates calm troubleshooting, empathy for the stakeholder’s view, and lasting process improvement.',
    },
    commonPitfalls: [
      {
        mistake: 'Being defensive when numbers differ from a stakeholder’s spreadsheet',
        whyItBreaks: 'Usually both numbers come from different valid definitions (gross vs. net, booked vs. shipped).',
        fix: 'Treat discrepancies as definition alignment—reconcile the exact bridge together.',
      },
    ],
    cheatSheet: [
      'STAR timing: 20% Situation/Task, 60% Analytical Action, 20% Quantified Impact.',
      'Reconcile number disputes with a clear bridge (Gross -> Exclusions -> Net).',
    ],
  },

  // ============================================================
  // MODULE 9: AI-POWERED DATA ANALYTICS & MODERN WORKFLOWS
  // ============================================================
  ...AI_ANALYTICS_LESSONS,
];

export function getModuleById(id: string): LmsModule | undefined {
  return LMS_MODULES.find((m) => m.id === id);
}

export function getLessonsForModule(moduleId: string): LmsLesson[] {
  return LMS_LESSONS.filter((l) => l.moduleId === moduleId).sort((a, b) => a.order - b.order);
}

export function getLessonById(id: string): LmsLesson | undefined {
  return LMS_LESSONS.find((l) => l.id === id);
}
