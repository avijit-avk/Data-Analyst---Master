import { LmsLesson } from '../types/academy';

export const AI_ANALYTICS_LESSONS: LmsLesson[] = [
  {
    id: 'ai-l1',
    moduleId: 'mod-ai',
    order: 1,
    title: 'Prompt Engineering for Data Analysts',
    summary:
      'Feed exact table schemas, row grain, sample values, and business exclusions instead of vague one-liners so AI generates production-accurate analytical code on the first pass.',
    durationMinutes: 22,
    learningObjective:
      'Structure analyst prompts using the Role-Context-Schema-Constraints-Verification (RCSCV) framework with explicit grain, NULL semantics, and target dialect.',
    coreConcepts: [
      {
        heading: 'Why Vague Prompts Produce Silent Analytical Bugs',
        explanation:
          'When you ask an assistant "Write SQL for revenue by category," it has to guess column names, join keys, discount sign conventions (0.10 vs 10), order status exclusions (Completed vs Cancelled), and table grain. The code often looks syntactically valid while silently double-counting rows or including refunded orders.',
        keyTakeaway:
          'Ambiguity in your prompt forces the model to hallucinate business logic.',
      },
      {
        heading: 'The 5-Part Analyst Context Block (RCSCV)',
        explanation:
          'Reliable analytical prompts always supply five inputs: (1) Role & Dialect (e.g., PostgreSQL 16 or Excel 365), (2) Business Goal & Exact Metric Formula, (3) Table Schema + Row Grain (what 1 row represents + primary/foreign keys), (4) Sample Rows & Edge Cases (NULLs, mixed casing, duplicates, status codes), and (5) Output & Verification Constraints.',
        keyTakeaway:
          'Always specify row grain ("1 row = 1 order line") and status/NULL exclusions upfront.',
      },
      {
        heading: 'Using Few-Shot Examples & Sanitized Sample Values',
        explanation:
          'Showing 2–3 synthetic rows (for example, showing discount_pct = 0.10 and status = "Returned") eliminates formatting guesswork like percentage scaling, date formats (YYYY-MM-DD vs MM/DD/YYYY), and casing drift ("ApexFreight" vs "apexfreight").',
        keyTakeaway:
          'Three synthetic sample rows prevent more bugs than three paragraphs of prose.',
      },
    ],
    syntaxReference: [
      {
        label: 'Analyst Prompt Blueprint (RCSCV Framework)',
        syntax: `Role & Tool: Act as a senior Analytics Engineer writing [PostgreSQL / Excel 365 / Power BI DAX].
Business Goal: Compute [exact KPI formula with numerator and denominator].
Schema & Row Grain:
- table_a (1 row = [grain]): col1 (PK), col2 (FK), col3 (status values: 'Completed', 'Cancelled')
- table_b (1 row = [grain]): col2 (PK), col4 (unit_price), col5 (unit_cost)
Edge Cases & Exclusions:
- Exclude [Cancelled/Returned/NULL] records.
- Handle [mixed casing / division by zero / duplicate keys].
Output Format: Return [code only / CTE pipeline] + 2 tie-out checks I can run to verify accuracy.`,
        usage:
          'Copy and fill in the bracketed schema details before asking any AI assistant to write production SQL, formulas, or scripts.',
      },
      {
        label: 'Schema & Grain Context Block Template',
        syntax: `Tables:
1. retail_orders (grain: 1 row = 1 order line; PK: order_id; FK: customer_id, product_id)
   Columns: order_date DATE, quantity INT, discount_pct FLOAT (0.00-0.25), status TEXT ('Completed','Returned','Cancelled')
2. retail_products (grain: 1 row = 1 SKU; PK: product_id)
   Columns: category TEXT, unit_price FLOAT, unit_cost FLOAT`,
        usage:
          'Paste a compact schema block like this instead of exporting proprietary tables or describing columns vaguely.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Prompt Quality Comparison: Retail Category Profit',
        weakTitle: 'Weak Prompt (Causes Guesswork & Bugs)',
        weakContent:
          '"Write a SQL query to get total sales and profit by category from my orders and products tables."',
        weakIssue:
          'Omits column names, join keys, discount representation, order status exclusions, and whether profit subtracts COGS—producing non-runnable or inflated numbers.',
        strongTitle: 'Structured Analyst Prompt (Context-Complete)',
        strongContent: `"Write ANSI SQL (SQLite/Postgres compatible) using retail_orders (grain: 1 row = 1 order; PK order_id; FK product_id; columns: quantity, discount_pct stored as decimal 0.10, status IN ('Completed','Returned','Cancelled')) and retail_products (PK product_id; columns: category, unit_price, unit_cost). Include ONLY status = 'Completed'. Define net_revenue = quantity * unit_price * (1 - discount_pct) and gross_profit = net_revenue - (quantity * unit_cost). Return category, completed_orders, net_revenue, gross_profit ordered by gross_profit DESC, plus a grand total tie-out check."`,
        strongWhyItWorks:
          'Locks down exact column names, join key cardinality, decimal discount math, Completed status exclusion, and a verification step.',
      },
    ],
    workedExample: {
      scenario:
        'Operations needs a carrier SLA report from operations_shipments (20 rows: 12 Delivered, 6 Delayed, 2 In Transit with delivery_days = NULL, plus mixed casing like "SwiftHaul" and "swifthaul").',
      steps: [
        {
          stepTitle: '1. State grain, status edge cases, and normalization rules',
          detail:
            'Explicitly note that 2 rows are In Transit with delivery_days IS NULL and carrier casing is inconsistent.',
          codeOrFormula: `Table: operations_shipments (1 row = 1 shipment_id)
Edge cases:
- status = 'In Transit' has delivery_days = NULL -> must be excluded from completed SLA rate.
- carrier has mixed casing ('ApexFreight', 'apexfreight') -> normalize with LOWER(TRIM(carrier)).`,
        },
        {
          stepTitle: '2. Request both the query and a reconciliation check',
          detail:
            'Ask for the grouped carrier table alongside total completed count = 18 so you can confirm zero rows vanished or duplicated.',
          codeOrFormula: `SELECT LOWER(TRIM(carrier)) AS carrier_clean,
  COUNT(*) AS completed_shipments,
  SUM(CASE WHEN status = 'Delayed' THEN 1 ELSE 0 END) AS delayed_count,
  ROUND(SUM(freight_cost) / SUM(units), 2) AS cost_per_unit
FROM operations_shipments
WHERE delivery_days IS NOT NULL
GROUP BY LOWER(TRIM(carrier));`,
        },
      ],
      expectedOutput: '3 normalized carrier rows summing to 18 completed shipments (12 Delivered + 6 Delayed).',
      outcome:
        'By specifying NULL semantics and casing drift upfront, the first generated query matches the verified Operations benchmark ($3.64/unit for SwiftHaul) without silent splits.',
    },
    commonPitfalls: [
      {
        mistake: 'Pasting raw production customer records or confidential spreadsheets into prompts',
        whyItBreaks:
          'Exposes PII and proprietary pricing/financial data to third-party tools unnecessarily.',
        fix: 'Share only table schemas, row grain, column types, and 2–3 anonymized dummy rows.',
      },
      {
        mistake: 'Treating the AI assistant like a search engine with 8-word prompts',
        whyItBreaks:
          'Every missing edge case (returns, NULLs, many-to-many joins) turns into an invisible business logic error.',
        fix: 'Spend 45 seconds writing the RCSCV schema + exclusion block before hitting Enter.',
      },
    ],
    guidedExercise: {
      prompt:
        'You need an AI prompt to calculate Platinum vs. Standard credit card delinquency rate (DPD > 0) from `cc_accounts` (1 row = 1 account) and `credit_card_transactions` (many rows per account). List the 3 critical constraints you MUST put in your prompt to stop the AI from making a join mistake.',
      hint: 'Think about row grain (accounts vs transactions), which table holds `days_past_due`, and what happens if you join transactions before counting accounts.',
      solution:
        '1) Explicitly state grain: cc_accounts is 1 row = 1 account while credit_card_transactions is 1 row = 1 card swipe (many-to-one).\n2) Instruct the query to aggregate directly from cc_accounts WITHOUT joining credit_card_transactions (or pre-aggregate transactions first) to avoid join fan-out.\n3) Define delinquency exactly as days_past_due > 0 divided by COUNT(DISTINCT account_id).',
    },
    businessInterpretation:
      'Prompt engineering for analytics is really requirements engineering: the precision of your schema, grain, and exclusion spec determines whether stakeholders trust your deliverable.',
    cheatSheet: [
      'Always provide Dialect + Metric Formula + Schema/Grain + Edge Cases + Verification Check.',
      'Specify decimal conventions (0.10 vs 10) and NULL meaning (missing vs pending vs 0).',
      'Use synthetic sample rows instead of real customer PII.',
      'Ask the assistant to state assumptions explicitly before emitting code.',
    ],
  },
  {
    id: 'ai-l2',
    moduleId: 'mod-ai',
    order: 2,
    title: 'AI for SQL Generation & Optimization',
    summary:
      'Use structured prompts to generate readable CTE pipelines and window functions, translate across SQL dialects cleanly, and refactor slow non-SARGable queries.',
    durationMinutes: 25,
    learningObjective:
      'Guide AI to emit modular CTEs, translate dialects safely, and optimize slow queries by removing row-wise functions from indexed WHERE predicates and pre-aggregating before joins.',
    coreConcepts: [
      {
        heading: 'Modular CTEs Over Nested Subqueries',
        explanation:
          'When asking AI for multi-step SQL (such as cohort share %, running totals, or Top-N per group), instruct it to write step-by-step Common Table Expressions (WITH step_1 AS ..., step_2 AS ...). CTEs let you run and audit row counts at each intermediate stage instead of debugging a tangled 4-level subquery.',
        keyTakeaway:
          'Require one logical transformation per CTE (filter -> pre-aggregate -> join -> window rank).',
      },
      {
        heading: 'Dialect Translation Without Semantic Drift',
        explanation:
          'Translating SQL between PostgreSQL, BigQuery, Snowflake, and SQLite often breaks subtly on date truncation (`DATE_TRUNC` vs `STRFTIME`), integer division (`5 / 2 = 2` vs `2.5`), `QUALIFY` support, and `ILIKE` vs `LOWER(...) LIKE`. Prompt the AI to map each dialect-specific function explicitly and list behavioral differences.',
        keyTakeaway:
          'Always verify integer division, date boundaries, and NULL ordering after dialect conversion.',
      },
      {
        heading: 'Refactoring Slow Queries (SARGability & Pre-Aggregation)',
        explanation:
          'AI can spot and rewrite classic performance anti-patterns: wrapping indexed date columns in functions (`WHERE YEAR(order_date) = 2025` -> half-open range `>= \'2025-01-01\' AND < \'2026-01-01\'`), correlated subqueries inside `SELECT`, `SELECT *`, and joining two many-row tables before aggregating.',
        keyTakeaway:
          'Make WHERE predicates SARGable (no functions on indexed columns) and pre-aggregate before fan-out joins.',
      },
    ],
    syntaxReference: [
      {
        label: 'Window Function & CTE Prompt Pattern',
        syntax: `Write a modular CTE pipeline in [PostgreSQL / BigQuery / SQLite]:
- CTE 1 (base_orders): filter status = 'Completed' and compute net_revenue per line.
- CTE 2 (segment_totals): aggregate net_revenue by segment.
- Final SELECT: compute rev_share_pct = ROUND(net_rev * 100.0 / SUM(net_rev) OVER (), 1) and RANK() OVER (ORDER BY net_rev DESC).
Verify: Confirm no GROUP BY collapses window totals unexpectedly.`,
        usage:
          'Separates aggregation grain from window ranking so AI never mixes raw row windows with grouped output improperly.',
      },
      {
        label: 'SQL Dialect Migration & SARGable Refactor Prompt',
        syntax: `Convert this [SQL Server / BigQuery] query to [PostgreSQL 16]:
1. Replace non-SARGable WHERE functions (e.g., YEAR(col)) with half-open >= / < date ranges so indexes remain usable.
2. Replace correlated subqueries with CTE + JOIN or window functions.
3. Explicitly cast numerators (* 1.0) to prevent integer truncation.
4. List every semantic difference (NULL sorting, timezone, inclusive bounds) below the SQL.`,
        usage:
          'Use when porting analyst SQL across warehouse platforms or speeding up slow dashboard queries.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'SQL Optimization: Non-SARGable Date Filter + Correlated Subquery',
        weakTitle: 'Before (Slow Non-SARGable Pattern)',
        weakContent: `SELECT o.order_id, o.customer_id,
  (SELECT COUNT(*) FROM retail_orders o2 WHERE o2.customer_id = o.customer_id AND o2.status = 'Completed') AS cust_orders
FROM retail_orders o
WHERE YEAR(o.order_date) = 2025 AND o.status = 'Completed';`,
        weakIssue:
          'YEAR(o.order_date) disables index seeks on order_date, and the correlated subquery re-scans retail_orders once per outer row.',
        strongTitle: 'After (AI-Refactored SARGable Range + Window Count)',
        strongContent: `SELECT o.order_id, o.customer_id,
  COUNT(*) OVER (PARTITION BY o.customer_id) AS cust_orders
FROM retail_orders o
WHERE o.order_date >= '2025-01-01'
  AND o.order_date < '2026-01-01'
  AND o.status = 'Completed';`,
        strongWhyItWorks:
          'Uses a SARGable half-open date range for fast index scans and replaces the correlated subquery with a single-pass window partition.',
      },
    ],
    workedExample: {
      scenario:
        'Commercial Finance wants each customer segment’s share of Completed Net Revenue from `retail_orders`, `retail_customers`, and `retail_products`, written cleanly so every step can be audited.',
      steps: [
        {
          stepTitle: '1. Prompt for CTE 1 (filter & join at order grain)',
          detail:
            'Keep order grain explicit in `completed_lines` and verify count = 15 rows.',
          codeOrFormula: `WITH completed_lines AS (
  SELECT c.segment,
    o.quantity * p.unit_price * (1 - o.discount_pct) AS net_rev
  FROM retail_orders o
  INNER JOIN retail_customers c ON o.customer_id = c.customer_id
  INNER JOIN retail_products p ON o.product_id = p.product_id
  WHERE o.status = 'Completed'
),`,
        },
        {
          stepTitle: '2. Prompt for CTE 2 (segment aggregation) + Final Window Share',
          detail:
            'Aggregate to segment grain first, then compute SUM(net_rev) OVER () for share %.',
          codeOrFormula: `segment_totals AS (
  SELECT segment, ROUND(SUM(net_rev), 2) AS net_revenue
  FROM completed_lines
  GROUP BY segment
)
SELECT segment, net_revenue,
  ROUND(net_revenue * 100.0 / SUM(net_revenue) OVER (), 1) AS rev_share_pct
FROM segment_totals
ORDER BY net_revenue DESC;`,
        },
      ],
      expectedOutput: 'Enterprise $2,430 (45.5%), Consumer $1,578 (29.6%), SMB $1,332 (24.9%).',
      outcome:
        'Each CTE has one verifiable responsibility, preventing join inflation and making totals trivial to tie out.',
    },
    commonPitfalls: [
      {
        mistake: 'Accepting `BETWEEN "2025-01-01" AND "2025-01-31"` on TIMESTAMP columns',
        whyItBreaks:
          '"2025-01-31" casts to midnight 00:00:00, dropping every transaction between 00:00:01 and 23:59:59 on Jan 31.',
        fix: 'Prompt for half-open ranges: `>= "2025-01-01" AND < "2025-02-01"`.',
      },
      {
        mistake: 'Using `ROW_NUMBER()` when business wants ties included',
        whyItBreaks:
          'ROW_NUMBER() arbitrarily breaks ties among equal top products, whereas DENSE_RANK() keeps tied leaders.',
        fix: 'Explicitly specify tie-breaking behavior ("use DENSE_RANK to keep ties" vs "break ties by revenue DESC, product_id ASC").',
      },
    ],
    guidedExercise: {
      prompt:
        'An AI generated `WHERE LOWER(status) = "completed" AND MONTH(order_date) = 3` on a 50-million-row indexed orders table. Identify why this hurts query speed and write the SARGable rewrite for March 2025.',
      hint: 'Avoid wrapping order_date in MONTH() and compare against exact canonical values or half-open date bounds.',
      solution:
        'Wrapping order_date in MONTH() prevents the engine from using a B-tree/partition index on order_date (forcing a full table scan). Rewrite as:\nWHERE status = \'Completed\' AND order_date >= \'2025-03-01\' AND order_date < \'2025-04-01\';',
    },
    businessInterpretation:
      'AI accelerates SQL drafting dramatically, while the analyst stays responsible for grain accuracy, index-friendly date filters, and tie-out verification.',
    cheatSheet: [
      'Always request CTEs (`WITH`) for multi-step logic so you can check row counts stage by stage.',
      'Prefer `>= start AND < next_period_start` over `YEAR()/MONTH()/BETWEEN` on timestamps.',
      'Specify `100.0 * num / NULLIF(denom, 0)` to guard against integer division and zero denominators.',
      'Audit dialect conversions for date functions, NULL ordering (`NULLS LAST`), and `QUALIFY` support.',
    ],
  },
  {
    id: 'ai-l3',
    moduleId: 'mod-ai',
    order: 3,
    title: 'AI for Excel Formulas, Power Query & Power BI DAX',
    summary:
      'Generate resilient XLOOKUP/SUMIFS formulas, debug #N/A and #DIV/0! workbook errors, design Power Query M transforms, and write accurate CALCULATE / time-intelligence DAX.',
    durationMinutes: 25,
    learningObjective:
      'Prompt AI to produce locked, resilient Excel formulas, step-by-step Power Query M cleaning logic, and filter-context-safe Power BI DAX measures.',
    coreConcepts: [
      {
        heading: 'Specifying Exact Sheet Names, Cell Bounds & Absolute Locks',
        explanation:
          'Excel formulas generated without sheet/range details use placeholder cells (`A1:A10`) that break as soon as you drag them down a column. Always supply exact tab names, column letters, header row vs data row bounds, and demand `$` absolute locks on lookup/criteria arrays.',
        keyTakeaway:
          'Require `XLOOKUP` + `$` absolute range locks + explicit `if_not_found` fallback instead of bare `VLOOKUP`.',
      },
      {
        heading: 'Debugging #N/A, #VALUE!, #SPILL! & #DIV/0! with AI',
        explanation:
          'Paste the exact formula, the cell references it touches, and 2–3 failing cell values (noting trailing spaces or text-formatted numbers like `"1001"` vs `1001`). AI quickly flags mismatched SUMIFS array heights (`$H$2:$H$21` vs `B2:B20`), invisible whitespace causing `#N/A`, or dynamic arrays blocked by existing cells (`#SPILL!`).',
        keyTakeaway:
          'Include data types (text vs number) and sample failing keys when asking AI to debug spreadsheet errors.',
      },
      {
        heading: 'Power Query (M) & Power BI DAX Evaluation Context',
        explanation:
          'In DAX, simply prompting "write YoY growth" often yields unsafe division (`/`) or broken `CALCULATE(..., ALL(Table))` filters that erase slicers. Specify your star schema (`fact_orders` -> `dim_date`, `dim_products`), require `DIVIDE(num, denom, 0)`, and define whether percentages use `ALLSELECTED` (respect report filters) vs `ALLEXCEPT` vs `ALL`.',
        keyTakeaway:
          'Always specify the star-schema relationship and whether percentage denominators should respect active slicers (`ALLSELECTED`).',
      },
    ],
    syntaxReference: [
      {
        label: 'Excel Formula Prompt Template (Range-Locked)',
        syntax: `Tool: Microsoft Excel 365 (avoid legacy VLOOKUP; use XLOOKUP / SUMIFS).
Sheets & Columns:
- Shipments tab: B2:B21 = hub_id, H2:H21 = freight_cost, I2:I21 = status
- Hubs tab: $A$2:$A$5 = hub_id, $C$2:$C$5 = region
Task: Write a draggable formula for Row 2 with $ absolute locks on all lookup/sum ranges and graceful fallback ("Unknown" or 0) on missing/zero values.`,
        usage:
          'Ensures Excel formulas copy cleanly down every row without shifting range anchors.',
      },
      {
        label: 'Power BI DAX Measure Prompt Template',
        syntax: `Model: Star schema where dim_date[date] -> retail_orders[order_date] (1:* single) and retail_products[product_id] -> retail_orders[product_id] (1:* single).
Existing base measure: [Completed Net Revenue] = CALCULATE(SUMX(...), retail_orders[status] = "Completed")
Task: Write a DAX measure for [Category Share %] that respects external Date/Segment slicers on the report page while dividing by total Completed Net Revenue across visible categories.
Constraints: Use DIVIDE(), keep CALCULATE filter arguments clean, explain filter context in 2 lines.`,
        usage:
          'Prevents AI from accidentally wiping out report slicers with bare ALL(retail_orders).',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'DAX Measure Generation: Category Revenue Share %',
        weakTitle: 'Before (Unsafe AI DAX Output)',
        weakContent: `Category Share % = [Net Revenue] / CALCULATE([Net Revenue], ALL(retail_orders))`,
        weakIssue:
          '1) Raw `/` crashes or returns Infinity when denominator is 0; 2) ALL(retail_orders) erases Date, Segment, and Status="Completed" filters—allowing Cancelled orders into the denominator and ignoring dashboard slicers.',
        strongTitle: 'After (Filter-Context-Safe AI DAX Output)',
        strongContent: `Category Share % =
VAR AllVisibleCategoryRev =
    CALCULATE(
        [Completed Net Revenue],
        ALLSELECTED(retail_products[category])
    )
RETURN
DIVIDE([Completed Net Revenue], AllVisibleCategoryRev, 0)`,
        strongWhyItWorks:
          'Uses DIVIDE() for zero-safety, targets only `retail_products[category]` with `ALLSELECTED` so external date/segment slicers stay intact, and reuses `[Completed Net Revenue]` so `status = "Completed"` applies to both numerator and denominator.',
      },
    ],
    workedExample: {
      scenario:
        'An analyst gets `#VALUE!` from `=SUMIFS(B2:B21, "HUB-W", I2:I21, "Delayed", H2:H20)` and `#N/A` on `=VLOOKUP(B2, Hubs!A2:C5, 3)` when dragged down.',
      steps: [
        {
          stepTitle: '1. Prompt AI with exact cell bounds and symptoms',
          detail:
            'Paste both broken formulas along with the column map (`B` hub_id, `H` freight_cost, `I` status, rows 2:21).',
          codeOrFormula: `Broken 1: =SUMIFS(B2:B21, "HUB-W", I2:I21, "Delayed", H2:H20) -> #VALUE!
Broken 2: =VLOOKUP(B2, Hubs!A2:C5, 3) -> #N/A on row 10 after dragging down.`,
        },
        {
          stepTitle: '2. Apply AI diagnosis and lock every lookup/criteria range',
          detail:
            'SUMIFS must put sum_range `$H$2:$H$21` FIRST with identical row count (2:21). VLOOKUP shifted `A2:C5` to `A10:C13` because `$` was missing and omitted exact-match `FALSE`. Replace with `XLOOKUP`.',
          codeOrFormula: `Fixed 1: =SUMIFS($H$2:$H$21, $B$2:$B$21, "HUB-W", $I$2:$I$21, "Delayed")  // -> $1,400
Fixed 2: =XLOOKUP(B2, Hubs!$A$2:$A$5, Hubs!$C$2:$C$5, "Unknown")`,
        },
      ],
      expectedOutput: 'SUMIFS returns $1,400 cleanly; XLOOKUP returns the region for all 20 rows with zero #N/A drift.',
      outcome:
        'Supplying exact sheet columns turns vague Excel troubleshooting into instant root-cause repair.',
    },
    commonPitfalls: [
      {
        mistake: 'Asking AI for DAX without mentioning table relationships or slicer behavior',
        whyItBreaks:
          'AI defaults to `ALL(FactTable)`, silently overriding executive date and region slicers.',
        fix: 'State whether the denominator should ignore all filters (`ALL`), clear one column (`REMOVEFILTERS(Dim[Col])`), or keep slicer filters (`ALLSELECTED`).',
      },
      {
        mistake: 'Using volatile functions like `INDIRECT` or `OFFSET` suggested by AI',
        whyItBreaks:
          'Volatile formulas recalculate on every workbook edit and freeze large models.',
        fix: 'Ask for non-volatile alternatives (`XLOOKUP`, `INDEX/MATCH`, `SUMIFS`, or Power Query M steps).',
      },
    ],
    guidedExercise: {
      prompt:
        'In Power Query, a CSV `freight_cost` column imported as Text because two cells contain `"$420 "` and `"N/A"`. Describe what prompt instruction prevents Power Query from throwing `DataFormat.Error` on those two rows.',
      hint: 'Think about trimming whitespace, stripping currency symbols, and replacing `"N/A"` with `null` BEFORE changing the column type to Currency/Number.',
      solution:
        'Instruct the AI to generate Power Query M steps in exact order: (1) Table.TransformColumns with Text.Trim and Text.Replace("$", ""), (2) Table.ReplaceValue to convert "N/A" to null, and ONLY THEN (3) Table.TransformColumnTypes to type number/Currency.',
    },
    businessInterpretation:
      'Clean Excel locks, Power Query step ordering, and DAX filter-context scoping separate maintainable BI workbooks from brittle spreadsheets that silently misreport once sliced.',
    cheatSheet: [
      'Excel prompts: name sheet tabs, exact row bounds, `$` locks, and fallback values (`XLOOKUP`, `IFERROR`).',
      'Always verify `SUMIFS` sum_range comes FIRST and all ranges have identical row heights.',
      'Power Query M: clean text & replace `"N/A"` with `null` BEFORE `Changed Type`.',
      'DAX prompts: specify star schema, use `DIVIDE()`, and state `ALL` vs `ALLSELECTED` vs `REMOVEFILTERS`.',
    ],
  },
  {
    id: 'ai-l4',
    moduleId: 'mod-ai',
    order: 4,
    title: 'AI-Assisted Data Cleaning & Regex',
    summary:
      'Use AI to standardize inconsistent text keys, draft and test regular expressions against edge cases, and design anomaly/duplicate profiling checks.',
    durationMinutes: 22,
    learningObjective:
      'Generate safe regex extraction rules and pandas/SQL data-cleaning transformations verified against explicit positive, negative, and messy boundary test cases.',
    coreConcepts: [
      {
        heading: 'Standardizing Dirty Keys & Categorical Drift',
        explanation:
          'Real exports mix casing (`"ApexFreight"` vs `"apexfreight"`), leading/trailing spaces (`" SwiftHaul "`), dashes vs underscores (`"HUB_W"` vs `"HUB-W"`), and currency punctuation (`"$1,250.00"`). Prompt AI to produce a deterministic mapping pipeline (`strip -> lower -> replace -> canonical map`) plus an explicit "unmapped values" audit query so novel typos are caught rather than dumped into "Other".',
        keyTakeaway:
          'Every AI cleaning rule must end with an audit check listing distinct values that failed to match.',
      },
      {
        heading: 'Generating & Auditing Regular Expressions (Regex)',
        explanation:
          'Writing regex by hand is error-prone, and blindly pasting AI regex is equally risky. The safe workflow is Test-Driven Regex Prompting: provide 5 strings that MUST match, 5 near-miss strings that MUST NOT match (e.g., partial IDs, extra whitespace, missing prefixes), and ask AI to explain each token.',
        keyTakeaway:
          'Never deploy AI-written regex without testing both positive matches and false-positive trap strings.',
      },
      {
        heading: 'Profiling Anomalies, Duplicate Keys & Type Traps',
        explanation:
          'Prompt AI to draft a reusable 5-check data quality profile before modeling: (1) Primary key uniqueness (`COUNT(*) vs COUNT(DISTINCT pk)`), (2) NULL rate per column, (3) Numeric range & impossible negatives (e.g., `discount_pct > 1` or `units <= 0`), (4) Orphan foreign keys via `LEFT JOIN ... WHERE dim.pk IS NULL`, and (5) Date chronology bounds.',
        keyTakeaway:
          'Use AI to write automated data-quality assertions before computing a single KPI.',
      },
    ],
    syntaxReference: [
      {
        label: 'Test-Driven Regex Prompt Template',
        syntax: `Write a [Python re / PostgreSQL REGEXP_MATCHES / Excel REGEXEXTRACT] pattern to extract [target token, e.g., Hub Code].
MUST MATCH (return exact captured group):
1. "HUB-NE | Express" -> "HUB-NE"
2. "  hub-mw (2025)" -> "HUB-MW"
MUST NOT MATCH (return empty/NULL):
3. "HUB-123"
4. "SUBHUB-NE"
Requirements: Explain each regex token on its own line and enforce word/anchor boundaries.`,
        usage:
          'Forces AI to anchor regex patterns cleanly instead of returning overly greedy .* wildcards.',
      },
      {
        label: 'SQL / pandas Data Quality Profiling Prompt',
        syntax: `Generate a 5-check Data Quality Audit script in [SQL / pandas] for table [table_name] (PK: [pk_col], FK: [fk_col]):
1. Duplicate PK check
2. NULL count & % per column
3. Distinct raw vs trimmed/lowercased cardinality for categorical columns
4. Range check (negatives, discounts > 0.50, future dates)
5. Orphan FK count against [parent_table]`,
        usage:
          'Run this audit whenever onboarding a fresh CSV export or warehouse table.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Regex Prompting: Extracting Order IDs Safely',
        weakTitle: 'Weak Prompt (Causes Over-Matching)',
        weakContent: '"Give me a regex to pull order IDs like ORD-1001 from text notes."',
        weakIssue:
          'Often emits `ORD-\\d+`, which falsely matches `REORD-100199` or truncates `ORD-1001-REV2`.',
        strongTitle: 'Structured Regex Prompt (Boundary-Safe)',
        strongContent: `"Write a Python regex to extract exact 4-digit order IDs formatted like ORD-1001 from support notes. Must match 'See ORD-1001 and (ORD-1020).' -> ['ORD-1001','ORD-1020']. Must NOT match 'REORD-1001', 'ORD-10015', or 'ORD-12'. Use \\b word boundaries and explain every token."`,
        strongWhyItWorks:
          'Explicit counter-examples force `\\bORD-\\d{4}\\b`, preventing partial prefix/suffix collisions.',
      },
    ],
    workedExample: {
      scenario:
        'A shipping export has `carrier` values `"ApexFreight"`, `"apexfreight"`, `" SwiftHaul "`, `"swifthaul"`, `"NorthStar"`, plus 2 rows where `delivery_days` is NULL (`In Transit`).',
      steps: [
        {
          stepTitle: '1. Prompt AI for canonical normalization + audit diff',
          detail:
            'Ask for pandas code that strips whitespace, normalizes title casing, and prints BEFORE vs AFTER unique counts.',
          codeOrFormula: `df['carrier_clean'] = (
    df['carrier']
    .astype(str)
    .str.strip()
    .str.lower()
    .map({'apexfreight': 'ApexFreight', 'swifthaul': 'SwiftHaul', 'northstar': 'NorthStar'})
)
unmapped = df[df['carrier_clean'].isna()]['carrier'].unique()`,
        },
        {
          stepTitle: '2. Keep structural NULLs intact while checking anomalies',
          detail:
            'Verify `unmapped` is empty and confirm the 2 NULL `delivery_days` belong strictly to `status == "In Transit"` rather than `Delivered`.',
          codeOrFormula: `df[df['delivery_days'].isna()]['status'].value_counts()
# Expected: In Transit -> 2 (do NOT fill with 0!)`,
        },
      ],
      expectedOutput: '5 raw carrier strings collapse cleanly into 3 canonical carriers with 0 unmapped values and preserved In Transit NULLs.',
      outcome:
        'Combining deterministic mapping with an unmapped-value check stops future carrier typos from silently dropping out of dashboards.',
    },
    commonPitfalls: [
      {
        mistake: 'Using `.fillna(0)` blindly across every column in a cleaning script',
        whyItBreaks:
          'Turning NULL `delivery_days` on pending shipments into `0` makes In Transit orders look like instant same-day deliveries.',
        fix: 'Instruct AI to classify NULLs as structural/pending vs missing-at-random before deciding whether to exclude, flag, or impute.',
      },
      {
        mistake: 'Writing `.*` (greedy wildcard) inside AI-generated regex',
        whyItBreaks:
          'Matches across delimiters to the last occurrence on a line, swallowing multiple fields.',
        fix: 'Demand negated character classes (`[^,|]+`) or non-greedy quantifiers + boundary anchors (`\\b`, `^`, `$`).',
      },
    ],
    guidedExercise: {
      prompt:
        'You receive messy SKU strings like `"sku: prd-a (legacy)"`, `"PRD-B"`, and `"bad-prd-a-test"`. Write the 3 test cases (2 must-match, 1 must-not-match) and constraints you would give an AI to build a clean regex extracting `PRD-A` / `PRD-B`.',
      hint: 'Handle case-insensitivity (`re.IGNORECASE`), exact `PRD-[A-Z]` boundary, and ensure `"bad-prd-a-test"` does not falsely match if standalone SKUs are required.',
      solution:
        'Constraints: Case-insensitive match returning normalized uppercase `PRD-[A-Z]`, enforced with boundaries so prefix/suffix words do not match.\nMust Match: "sku: prd-a (legacy)" -> "PRD-A", "Order PRD-B" -> "PRD-B".\nMust Not Match: "bad-prd-a-test" -> None (requires boundary/non-hyphen surroundings). Pattern example: `(?<![A-Za-z0-9-])(prd-[a-z])(?![A-Za-z0-9-])` with IGNORECASE.',
    },
    businessInterpretation:
      'Data cleaning takes up the largest share of real analyst time; pairing AI-drafted cleaning scripts with automated unmapped/NULL audits makes messy CSV workflows repeatable and safe.',
    cheatSheet: [
      'Always test AI regex on both MUST-MATCH and MUST-NOT-MATCH trap examples.',
      'Pair every `.map()` / `CASE WHEN` normalization with an unmapped-row audit.',
      'Profile PK uniqueness, NULL counts, range bounds, and orphan FKs before modeling.',
      'Never blindly `.fillna(0)` structural NULLs like pending transit days or end dates.',
    ],
  },
  {
    id: 'ai-l5',
    moduleId: 'mod-ai',
    order: 5,
    title: 'Executive Storytelling & Insight Generation',
    summary:
      'Transform verified KPI summary tables into concise Answer-First (BLUF) memos, quantified business recommendations, and testable next-step hypotheses without inventing metrics.',
    durationMinutes: 20,
    learningObjective:
      'Prompt AI to synthesize verified result tables into stakeholder-ready executive summaries that strictly cite provided numbers, separate drivers from noise, and state clear next steps.',
    coreConcepts: [
      {
        heading: 'Grounding AI Strictly in Verified Summary Tables',
        explanation:
          'Never ask an assistant to "write insights about our Q1 performance" without pasting the exact verified numbers. Without strict grounding rules, AI invents plausible-sounding growth percentages or recommendations disconnected from your data. Instruct it: "Cite ONLY figures present in the table below; flag any missing context as an Open Question rather than guessing."',
        keyTakeaway:
          'AI is a synthesis and structure partner—every number must trace directly to your verified output table.',
      },
      {
        heading: 'From Descriptive Table to Answer-First (Pyramid) Memo',
        explanation:
          'Raw SQL/BI tables sort numbers mechanically without highlighting the decision. Prompt AI to structure findings into four tight blocks: (1) BLUF Headline (Answer + Magnitude), (2) Key Drivers (mix vs. rate, top segment vs. outlier), (3) Quantified Recommendation & Trade-Off, and (4) Caveats & Next-Step Hypothesis.',
        keyTakeaway:
          'Lead with the quantified decision, not a walkthrough of how you cleaned the CSV.',
      },
      {
        heading: 'Generating Rival Hypotheses & Next-Step Tests',
        explanation:
          'Great analysts pair every finding with "What else could explain this, and what query/experiment checks it next?" AI is especially helpful at brainstorming confounding variables (seasonality, promo mix shift, small sample size, return lag) before executives challenge your conclusion in the meeting.',
        keyTakeaway:
          'Ask AI to act as a skeptical VP and list 3 questions that could challenge your finding.',
      },
    ],
    syntaxReference: [
      {
        label: 'Grounded Executive Memo Prompt (BLUF)',
        syntax: `Role: Senior Data Analyst writing a 150-word memo to [VP of Operations / CFO].
STRICT RULE: Use ONLY the verified numbers in the table below. Do NOT invent percentages, costs, or causes not supported by the data.
Verified Table:
[Paste clean summary table with row counts and totals]
Output Structure:
1. Headline (1 sentence: core answer + biggest dollar/rate gap)
2. Supporting Evidence (2-3 bullets comparing segments against baseline)
3. Recommended Action & Trade-off (what to change + what risk/guardrail to watch)
4. Limitation & Next Verification Step (1 honest caveat + 1 follow-up cut)`,
        usage:
          'Converts dry SQL/Python output into crisp executive narratives in seconds while enforcing zero-hallucination grounding.',
      },
      {
        label: 'Skeptical Stakeholder Stress-Test Prompt',
        syntax: `Review my executive summary below as a skeptical [CFO / Head of Risk]:
1. Flag any claim that leaps from correlation to causation.
2. Identify 2 potential confounding variables or denominator traps I have not checked yet.
3. Suggest 1 follow-up SQL cut or A/B check to validate my recommendation.`,
        usage:
          'Catch weak logic and missing caveats privately before presenting to leadership.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Insight Generation: Credit Card Risk & Travel Spend',
        weakTitle: 'Weak Prompt (Unconstrained Storytime)',
        weakContent:
          '"Write an executive summary explaining why international credit card transactions are fraudulent and recommend blocking them."',
        weakIssue:
          'Injects a biased conclusion upfront, ignores legitimate Platinum travel revenue, and fabricates reasons not backed by your table.',
        strongTitle: 'Structured Grounded Prompt (Balanced & Quantified)',
        strongContent: `"Using ONLY these verified figures from credit_card_transactions (n=15): Approved Intl Platinum = $2,230 (2 txns); Flagged Intl = $1,700 (2 txns, Standard/Gold); Approved Domestic = $2,430. Write a 4-part BLUF brief for Head of Risk balancing fraud prevention against Platinum false-positive revenue risk, and include a sample-size caveat."`,
        strongWhyItWorks:
          'Forces AI to cite exact Approved vs Flagged dollar amounts ($2,230 vs $1,700) and weigh false-positive friction before recommending policy changes.',
      },
    ],
    workedExample: {
      scenario:
        'You finished querying `hr_employees` and `hr_department_budgets`: Overall attrition = 5/16 (31.25%), Overtime="Yes" attrition = 5/6 (83.3%) vs Overtime="No" = 0/10 (0%). Ops & Sales have 2 departures each; replacement cost = $18,000/hire; Ops budget headroom = $224k while Finance headroom = $24k.',
      steps: [
        {
          stepTitle: '1. Paste the verified metrics with strict grounding constraints',
          detail:
            'Explicitly forbid inventing tenure distributions or survey scores not present in the dataset.',
          codeOrFormula: `Verified HR Summary (n=16):
- Attrition: 5/16 (31.25%); Overtime=Yes: 5/6 (83.3%) vs Overtime=No: 0/10 (0%)
- Departures by Dept: Operations 2, Sales 2, Engineering 1
- Replacement benchmark: $18,000/hire (preventing 3 departures = $54,000 saved)
- Budget headroom: Operations $224,000 | Finance $24,000`,
        },
        {
          stepTitle: '2. Review AI memo & verify every figure + caveat',
          detail:
            'Confirm the generated BLUF memo keeps Ops vs Finance budget constraints accurate and retains the n=16 observational caveat.',
          codeOrFormula: `Headline: Attrition (31.25%) concentrates in overtime roles (83.3% vs 0% non-overtime), led by Operations and Sales.
Action: Rebalance shift coverage in Operations ($224k headroom)—preventing 3 exits saves ~$54k/yr—while automating close tasks in Finance ($24k headroom).
Caveat: Small sample (n=16); validate against role level, tenure, and pay bands before claiming overtime alone drives exits.`,
        },
      ],
      expectedOutput: '120-word BLUF memo with 100% traced numbers and an actionable department-specific plan.',
      outcome:
        'Executives receive a quantified, budget-aware recommendation immediately instead of a table dump.',
    },
    commonPitfalls: [
      {
        mistake: 'Allowing AI to add unverified dollar estimates or "industry averages"',
        whyItBreaks:
          'A single invented statistic destroys stakeholder trust in your entire analysis.',
        fix: 'Keep "Cite ONLY the supplied table; label estimates explicitly as assumptions" in every storytelling prompt.',
      },
      {
        mistake: 'Presenting AI-polished prose that hides small sample sizes or confounders',
        whyItBreaks:
          'Confident wording makes an n=16 observational pattern sound like a proven causal law.',
        fix: 'Require a dedicated "Limitations & Next Hypothesis" bullet in every memo.',
      },
    ],
    guidedExercise: {
      prompt:
        'An AI draft claims: "Switching HUB-W shipments from ApexFreight to SwiftHaul will definitely cut total company freight cost by 35% next quarter." Based on `operations_shipments` ($3.70 vs $3.64/unit, n=18 completed rows), what 2 exaggerations must you edit out before sending?',
      hint: 'Compare the actual cost/unit difference ($3.70 vs $3.64 is ~1.6%, not 35%) and check SLA delay rates / capacity constraints.',
      solution:
        '1) Remove the fabricated "35% cost cut"—ApexFreight ($3.70/unit) vs SwiftHaul ($3.64/unit) is only a ~1.6% unit freight gap; the bigger issue is SLA delay rate and lane capacity.\n2) Remove the word "definitely"—with only 18 completed shipments across 3 carriers, test capacity and lane-level SLA reliability first rather than promising guaranteed savings.',
    },
    businessInterpretation:
      'Stakeholders hire analysts for judgment, not adjectives. AI helps structure crisp memos faster, while you guard truth, scope, and financial realism.',
    cheatSheet: [
      'Paste ONLY verified, aggregate summary rows—never raw PII—when drafting memos.',
      'Enforce the 4-part BLUF structure: Headline -> Drivers -> Quantified Action -> Caveat/Next Step.',
      'Audit every percentage and dollar claim in the draft against your SQL/Excel output.',
      'Use AI as a skeptical reviewer to surface confounders before the executive meeting.',
    ],
  },
  {
    id: 'ai-l6',
    moduleId: 'mod-ai',
    order: 6,
    title: 'AI Guardrails, Verification & Data Privacy',
    summary:
      'Catch subtle AI hallucinations in joins, aggregations, and filters, run a mandatory verification checklist before shipping work, and anonymize company data safely.',
    durationMinutes: 24,
    learningObjective:
      'Audit AI-generated SQL, formulas, and DAX for silent correctness bugs (join fan-out, LEFT JOIN traps, missing exclusions, unguarded division) while protecting PII and confidential metrics.',
    coreConcepts: [
      {
        heading: 'The 4 Most Common AI Analytical Hallucinations',
        explanation:
          'AI rarely fails with obvious syntax crashes—it fails silently with plausible code that returns wrong numbers: (1) Join fan-out (joining 1-to-many tables and summing a parent-level metric like `credit_limit` or `budget`), (2) Turning a `LEFT JOIN` into an `INNER JOIN` by filtering the right table in `WHERE` instead of `ON`, (3) Forgetting status/NULL filters (`Cancelled`, `In Transit`, `Declined`), and (4) Using `COUNT(*)` when `COUNT(DISTINCT key)` is needed.',
        keyTakeaway:
          'Syntactically clean code from an AI assistant is never proof of analytical correctness.',
      },
      {
        heading: 'The Mandatory 4-Step Verification Protocol',
        explanation:
          'Never paste AI output straight into a deck or production dashboard. Verify every generated query, formula, or DAX measure against four checks: (1) Row-count & Grand-Total Tie-Out against the raw base table, (2) Edge-Case Spot Check on 2 tricky rows (e.g., 1 Returned order, 1 NULL row), (3) Boundary & Zero-Denominator Check (`DIVIDE` / `NULLIF`), and (4) Filter Context / Slicer Check.',
        keyTakeaway:
          'Tie out totals to the source table before trusting any breakdown.',
      },
      {
        heading: 'Data Privacy & Redaction Rules for AI Workflows',
        explanation:
          'Under real company security policies, pasting customer names, emails, card numbers, employee salaries, or confidential pricing tables into public AI interfaces is a policy breach (and often illegal under GDPR/CCPA/SOC2). Use the Anonymization Pattern: share only structural DDL/column types, rename sensitive entities if needed, and supply 2–3 purely synthetic dummy rows.',
        keyTakeaway:
          'Zero PII, zero credentials, zero proprietary exports—share schemas and synthetic examples only.',
      },
    ],
    syntaxReference: [
      {
        label: '4-Point AI Code Audit Checklist',
        syntax: `1. Grain & Fan-Out Check: Does any JOIN multiply rows before SUM() or COUNT()? Compare SELECT COUNT(*) before vs after JOIN.
2. Filter Leakage Check: Are Cancelled/Returned/Declined/NULL-pending rows explicitly excluded? Did WHERE accidentally filter a LEFT JOIN right-hand column?
3. Math & Edge-Case Check: Is division protected with NULLIF(x,0) / DIVIDE()? Are Excel ranges $-locked with exact-match FALSE?
4. Tie-Out Check: Do segment subtotals sum cleanly back to the verified overall grand total?`,
        usage:
          'Run this 60-second checklist on every SQL query, Excel formula, or DAX measure produced with AI assistance.',
      },
      {
        label: 'Privacy-Safe Schema Anonymization Pattern',
        syntax: `-- SAFE TO SHARE (DDL + synthetic values only)
Table: fact_transactions (grain: 1 row = 1 transaction)
Columns: txn_id TEXT, acct_id TEXT, txn_amount FLOAT, txn_status TEXT ('Approved','Declined'), txn_ts DATE
Synthetic Sample: ('T-001', 'A-01', 120.50, 'Approved', '2025-02-01')
-- NEVER SHARE: Real customer names, emails, SSNs, raw CSV dumps, API keys, or confidential unit margins.`,
        usage:
          'Keep proprietary numbers and personal data 100% local while getting full syntax help from schemas and dummy rows.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Guardrail Audit: LEFT JOIN Filter Placement Trap',
        weakTitle: 'Buggy AI SQL (Silently Drops Zero-Order Customers)',
        weakContent: `SELECT c.customer_id, c.segment, COUNT(o.order_id) AS completed_orders
FROM retail_customers c
LEFT JOIN retail_orders o ON c.customer_id = o.customer_id
WHERE o.status = 'Completed'
GROUP BY c.customer_id, c.segment;`,
        weakIssue:
          'Putting `o.status = "Completed"` in the `WHERE` clause filters out rows where `o.status` is NULL, silently converting the LEFT JOIN into an INNER JOIN and hiding customers with 0 completed orders.',
        strongTitle: 'Audited & Fixed SQL (Preserves Zero-Order Customers)',
        strongContent: `SELECT c.customer_id, c.segment, COUNT(o.order_id) AS completed_orders
FROM retail_customers c
LEFT JOIN retail_orders o
  ON c.customer_id = o.customer_id
  AND o.status = 'Completed'
GROUP BY c.customer_id, c.segment;`,
        strongWhyItWorks:
          'Moving `o.status = "Completed"` into the `ON` clause filters orders BEFORE joining, preserving every customer row with `completed_orders = 0`.',
      },
    ],
    workedExample: {
      scenario:
        'An analyst asks AI to compute department payroll vs budget from `hr_employees` (16 rows) and `hr_department_budgets` (4 rows) and receives: `SELECT d.department, SUM(d.annual_budget), SUM(e.salary) FROM hr_department_budgets d JOIN hr_employees e ON d.department = e.department GROUP BY d.department`.',
      steps: [
        {
          stepTitle: '1. Spot the Join Fan-Out Bug via Tie-Out Check',
          detail:
            'Total Operations budget in `hr_department_budgets` is $750,000, but Operations has 5 employees—so joining first duplicates `$750,000` 5 times into `$3,750,000`!',
          codeOrFormula: `-- Tie-out check catches inflation immediately:
-- Raw hr_department_budgets SUM(annual_budget) != Joined SUM(d.annual_budget)`,
        },
        {
          stepTitle: '2. Fix by aggregating `hr_employees` at department grain BEFORE joining',
          detail:
            'Collapse `hr_employees` to 1 row per department inside a CTE, then join 1:1 to `hr_department_budgets`.',
          codeOrFormula: `WITH dept_payroll AS (
  SELECT department, COUNT(*) AS headcount, SUM(salary) AS actual_payroll
  FROM hr_employees
  GROUP BY department
)
SELECT d.department, d.annual_budget, p.actual_payroll,
  d.annual_budget - p.actual_payroll AS budget_headroom
FROM hr_department_budgets d
LEFT JOIN dept_payroll p ON d.department = p.department;`,
        },
      ],
      expectedOutput: 'Operations budget shows exact $750,000 vs $526,000 payroll = $224,000 headroom.',
      outcome:
        'A 15-second grand-total tie-out caught a 5x budget hallucination before it reached the CFO.',
    },
    commonPitfalls: [
      {
        mistake: 'Assuming AI remembered business definitions across follow-up turns',
        whyItBreaks:
          'Refactored queries often quietly drop `WHERE status = "Completed"` or swap `INNER JOIN` for `LEFT JOIN`.',
        fix: 'Re-run your full 4-point tie-out audit after every AI edit—no matter how minor.',
      },
      {
        mistake: 'Uploading raw HR or customer CSVs just to save 2 minutes of typing schema names',
        whyItBreaks:
          'Violates data governance and exposes employee salaries, customer names, or financial contracts.',
        fix: 'Export column headers (`df.dtypes` or `PRAGMA table_info`) and replace sensitive literals with synthetic placeholders.',
      },
    ],
    guidedExercise: {
      prompt:
        'You pasted an AI-generated SQL query and noticed the sum of category revenues equals $10,758, whereas your verified single-table revenue total is $5,340. Name the two most likely AI bugs responsible for that inflation.',
      hint: 'Look for duplicate rows created by a many-to-many/wrong-key JOIN and missing `WHERE status = "Completed"` filter.',
      solution:
        '1) Join fan-out (joining on a non-unique column like category instead of primary key product_id, multiplying order lines).\n2) Missing status exclusion (`WHERE status = "Completed"`), leaking Returned and Cancelled order amounts into revenue.',
    },
    businessInterpretation:
      'Trustworthy analysts use AI for speed while owning 100% of data privacy and numeric accuracy. Verification guardrails are what make AI safe in real finance, risk, and ops teams.',
    cheatSheet: [
      'Never paste PII, salaries, credentials, or confidential CSV dumps—share schema + dummy rows only.',
      'Audit every AI query for join fan-out, LEFT JOIN WHERE leakage, missing status filters, and `/ 0`.',
      'Always tie out grouped subtotals against single-table grand totals.',
      'Re-verify after every AI iteration; fast drafts still require human sign-off.',
    ],
  },
];
