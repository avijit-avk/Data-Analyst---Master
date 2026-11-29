import { LmsLesson } from '../types/academy';

export const AI_ANALYTICS_LESSONS: LmsLesson[] = [
  // =========================================================================
  // LESSON 1: PROMPT ENGINEERING FOR DATA ANALYSTS
  // =========================================================================
  {
    id: 'ai-l1',
    moduleId: 'mod-ai',
    order: 1,
    title: 'Prompt Engineering for Data Analysts',
    summary:
      'Feed exact table schemas, dataset row grain, primary/foreign keys, sample values, and status exclusions instead of vague requests so AI produces verifiable analytical logic.',
    durationMinutes: 24,
    learningObjective:
      'Construct analytical prompts using the Role-Context-Schema-Constraints-Verification (RCSCV) blueprint with explicit table grain, metric formulas, status exclusions, and validation checks.',
    whyItMatters:
      'Stakeholders do not grade Data Analysts on how quickly an AI assistant replied—they judge whether the net revenue, margin, or attrition figure in the executive deck ties out to source truth. Vague prompts force AI to guess join cardinality, discount units, and excluded statuses, turning subtle misunderstandings into silent reporting errors.',
    coreConcepts: [
      {
        heading: 'Distinguishing Dataset Entities & Metric Grain',
        explanation:
          'Before writing any prompt, state explicitly what one dataset row represents and at what grain the KPI is computed. In the Commercial Retail dataset: one row in `retail_orders` equals one single-SKU order / order line (`order_id`), one row in `retail_products` equals one product/SKU (`product_id`), and one row in `retail_customers` equals one customer (`customer_id`). In Banking, `credit_card_transactions` is at transaction level (`txn_id`), while `cardholder_accounts` is at customer-account level (`account_id`).',
        keyTakeaway:
          'State both table grain (1 row = 1 order line vs 1 SKU vs 1 customer) and target metric grain (order level, product level, or customer level) in every prompt.',
      },
      {
        heading: 'The 5-Part Analyst Context Block (RCSCV)',
        explanation:
          'Production-ready analytical prompts supply five elements: (1) Role & Tool Dialect (e.g., SQLite/PostgreSQL, Excel 365, Power BI DAX), (2) Business Question & Explicit Metric Formula (for example, net revenue at order-line level = quantity * unit_price * (1 - discount_pct)), (3) Schema with Primary/Foreign Keys and Row Grain, (4) Edge Cases & Status Exclusions (include only `Completed`; exclude `Returned` and `Cancelled`; keep structural `NULL`s distinct from zero), and (5) Verification Output (request a grand-total tie-out check alongside the main query).',
        keyTakeaway:
          'Explicit schema, keys, exclusions, and tie-out requirements eliminate 90% of silent AI hallucinations.',
      },
      {
        heading: 'Synthetic Few-Shot Samples Without Data Exposure',
        explanation:
          'Including 2–3 sanitized synthetic sample rows clarifies formatting rules immediately—such as whether `discount_pct` is stored as a decimal (`0.10`) or whole percentage (`10`), how `order_date` is formatted (`YYYY-MM-DD`), and whether `carrier` has mixed casing (`"SwiftHaul"` vs `"swifthaul"`).',
        keyTakeaway:
          'Two synthetic sample rows communicate formatting conventions faster and more reliably than paragraphs of prose.',
      },
    ],
    practicalWorkflow: [
      '1. Define the business question, metric level (order, order-line, product, or customer), and exact numerator/denominator formula.',
      '2. Inspect source tables to document row grain, primary keys (PK), foreign keys (FK), and valid status codes (`Completed`, `Returned`, `Cancelled`).',
      '3. Draft the prompt using the RCSCV template with anonymized schema + 2 synthetic sample rows (zero real PII).',
      '4. Run the AI-generated artifact against your local dataset and compare subtotals against a single-table baseline tie-out.',
      '5. Document assumptions, excluded records, and edge-case tests in your query comments or project README.',
    ],
    syntaxReference: [
      {
        label: 'Analyst Prompt Blueprint (RCSCV Framework)',
        syntax: `Role & Dialect: Act as a senior Data Analyst writing [SQLite / PostgreSQL / Excel 365 / Power BI DAX].
Business Goal & Metric Level: Compute [metric name] at the [order / order-line / product / customer] level.
Metric Formula: [e.g., net_revenue = quantity * unit_price * (1 - discount_pct)].

Schema & Dataset Grain:
- retail_orders (grain: 1 dataset row = 1 single-SKU order; PK: order_id; FK: customer_id, product_id)
  Columns: order_date DATE, quantity INT, discount_pct FLOAT (0.00-0.20), status TEXT ('Completed','Returned','Cancelled')
- retail_products (grain: 1 dataset row = 1 product/SKU; PK: product_id)
  Columns: category TEXT, unit_price FLOAT, unit_cost FLOAT

Exclusions & Edge Cases:
- Include ONLY status = 'Completed'; exclude 'Returned' and 'Cancelled'.
- Preserve structural NULLs; guard denominators against division by zero.

Verification Requirement:
- Return modular SQL (CTEs) plus a grand-total tie-out query summing across all categories.`,
        usage:
          'Copy and customize this blueprint before generating any analytical query, spreadsheet formula, or BI measure.',
      },
      {
        label: 'Synthetic Sample Context Block',
        syntax: `Synthetic Sample Rows (non-production):
retail_orders: ('ORD-901', '2025-02-01', 'C-01', 'SKU-1', 2, 0.10, 'Completed', 'Web')
retail_orders: ('ORD-902', '2025-02-02', 'C-02', 'SKU-2', 1, 0.00, 'Returned', 'In-Store')`,
        usage:
          'Clarifies decimal discounts (0.10 = 10%) and status capitalization without pasting real customer data.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Retail Net Revenue & Gross Profit Prompt',
        weakTitle: 'Weak Prompt (Causes Guesswork & Metric Drift)',
        weakContent:
          '"Write a SQL query to get total sales and profit by category from my orders and products tables."',
        weakIssue:
          'Says "sales" instead of net revenue, omits join keys, fails to specify `retail_orders` vs `retail_products` column names, misses decimal `discount_pct`, and never excludes `Returned` or `Cancelled` orders—returning $6,180 gross order value instead of $5,340 Completed net revenue.',
        strongTitle: 'Structured Analyst Prompt (RCSCV-Complete)',
        strongContent: `"Write ANSI SQL using retail_orders (1 row = 1 single-SKU order; PK order_id; FK product_id; quantity INT, discount_pct FLOAT as 0.10=10%, status IN ('Completed','Returned','Cancelled')) and retail_products (1 row = 1 product/SKU; PK product_id; category, unit_price, unit_cost). Include ONLY status = 'Completed'. At order-line level, define net_revenue = quantity * unit_price * (1 - discount_pct) and gross_profit = net_revenue - (quantity * unit_cost). Aggregate to product category level showing completed_orders, total_units, net_revenue, and gross_profit ordered by gross_profit DESC, plus a Completed grand-total tie-out check."`,
        strongWhyItWorks:
          'Locks down exact table grain, PK/FK join path, Completed-only inclusion, net revenue formula, and reconciliation target ($5,340 net revenue / $2,282 gross profit).',
      },
    ],
    workedExample: {
      scenario:
        'Operations needs a carrier unit-cost benchmark from `operations_shipments` (20 dataset rows: 12 `Delivered`, 6 `Delayed`, 2 `In Transit` with `delivery_days = NULL`, and mixed casing such as `"SwiftHaul"` and `"swifthaul"`).',
      steps: [
        {
          stepTitle: '1. Specify shipment-level grain, NULL meaning, and text normalization',
          detail:
            'State that 1 dataset row = 1 shipment (`shipment_id`), `"In Transit"` rows have structural `NULL`s in `delivery_days`, and `carrier` needs whitespace/casing cleanup.',
          codeOrFormula: `Table: operations_shipments (1 row = 1 shipment; PK: shipment_id)
Rules:
- Exclude 'In Transit' (delivery_days IS NULL) from completed transit KPIs.
- Normalize carrier with LOWER(TRIM(carrier)) before GROUP BY.`,
        },
        {
          stepTitle: '2. Generate SQL and reconcile completed row count',
          detail:
            'Confirm all 3 normalized carriers sum to 18 completed rows (20 total minus 2 In Transit).',
          codeOrFormula: `SELECT LOWER(TRIM(carrier)) AS carrier_clean,
  COUNT(*) AS completed_shipments,
  SUM(CASE WHEN status = 'Delayed' THEN 1 ELSE 0 END) AS delayed_count,
  ROUND(SUM(freight_cost) * 1.0 / SUM(units), 2) AS cost_per_unit
FROM operations_shipments
WHERE delivery_days IS NOT NULL
GROUP BY LOWER(TRIM(carrier));`,
        },
      ],
      expectedOutput: '3 carrier rows summing to 18 completed shipments; SwiftHaul = $3.64/unit.',
      outcome:
        'Specifying `delivery_days IS NOT NULL` and `LOWER(TRIM(carrier))` upfront prevents pending shipments and duplicate carrier labels from corrupting the first draft.',
    },
    commonPitfalls: [
      {
        mistake: 'Using ambiguous terms like "sales" or "users" in prompts',
        whyItBreaks:
          'AI may compute gross list demand (`quantity * unit_price`), net revenue after discounts, or include `Returned` and `Cancelled` orders.',
        fix: 'Write the explicit metric formula (`net_revenue = quantity * unit_price * (1 - discount_pct)`) and status filter in the prompt.',
      },
      {
        mistake: 'Omitting table grain when multiple tables have different granularities',
        whyItBreaks:
          'Joining 1-to-many tables (`cardholder_accounts` to `credit_card_transactions`) without specifying grain causes duplicated account totals.',
        fix: 'Explicitly annotate `1 row = 1 account` vs `1 row = 1 card transaction` in every multi-table prompt.',
      },
    ],
    verificationChecklist: [
      'Did the prompt state the SQL/Excel/DAX dialect explicitly?',
      'Are table grain, primary keys, and foreign keys listed for every table?',
      'Are included and excluded statuses (`Completed` vs `Returned`/`Cancelled`) named explicitly?',
      'Is the exact metric formula (and target level: order, order-line, product, or customer) written out?',
      'Did you request a grand-total tie-out query or edge-case check?',
    ],
    privacyGuidance:
      'Never paste real customer records, account identifiers, employee names, salaries, or proprietary pricing dumps into external AI prompts. Supply table DDL/column names and 2–3 synthetic dummy rows only.',
    guidedExercise: {
      prompt:
        'Rewrite this vague prompt into a complete RCSCV analyst prompt using our Banking dataset (`cardholder_accounts` and `credit_card_transactions`): "Show me total card spend and average credit limit by card tier."',
      expectedFormat:
        '4 labeled blocks: (1) Goal & Metric Level, (2) Schema & Grain, (3) Exclusions & Pre-Aggregation Rule, (4) Verification Tie-Out & Privacy Note.',
      recommendedLength: '6–10 lines (90–160 words)',
      requiredConcepts: [
        'cardholder_accounts grain (1 row = 1 account)',
        'credit_card_transactions grain (1 row = 1 transaction)',
        'status = "Approved" filter (exclude Declined and Flagged)',
        'CTE pre-aggregation before joining to prevent credit_limit fan-out',
        'No real customer PII / synthetic rows only',
      ],
      evaluationCriteria: [
        'Clearly distinguishes account-level credit_limit from transaction-level Approved spend.',
        'Prevents join fan-out via CTE or separate aggregation.',
        'Specifies status = "Approved" and grand-total tie-out ($4,665 Approved spend).',
      ],
      commonMistakes: [
        'Forgetting to exclude Declined and Flagged transactions.',
        'Allowing credit_limit to be averaged across transaction rows instead of account rows.',
      ],
      hint: 'Name both tables (`cardholder_accounts` at account grain and `credit_card_transactions` at transaction grain), filter transactions to `status = "Approved"`, require a CTE aggregating transactions by `account_id` before joining, and request a tie-out against `SUM(amount)` for Approved transactions.',
      solution: `1) Goal & Metric Level: In SQLite/PostgreSQL, report Approved transaction spend (transaction-derived, rolled up to card tier) and true average credit limit (account level) by card_tier.\n2) Schema & Grain:\n- cardholder_accounts (1 row = 1 customer account; PK: account_id; columns: card_tier, credit_limit FLOAT, delinquency_days INT)\n- credit_card_transactions (1 row = 1 transaction; PK: txn_id; FK: account_id; columns: amount FLOAT, status IN ('Approved','Declined','Flagged'))\n3) Exclusions & Join Rule: Filter credit_card_transactions to status = 'Approved' ONLY (exclude Declined/Flagged). Pre-aggregate Approved amount by account_id in a CTE BEFORE LEFT JOINing onto cardholder_accounts so credit_limit never duplicates via join fan-out.\n4) Tie-Out & Privacy: Provide a tie-out confirming total Approved spend equals single-table SUM(amount) WHERE status = 'Approved' ($4,665). Prompt uses schema metadata only—no PII or real account exports.`,
    },
    interviewTakeaway:
      'In interviews, frame prompting as requirements specification: explain that you give AI schema, grain, keys, status exclusions, and expected tie-out checks so you get auditable code rather than guesswork.',
    jobReadinessTakeaway:
      'A 45-second schema-and-grain context block saves 20 minutes of debugging silent metric errors later.',
    cheatSheet: [
      'Always define entity grain: order vs order line vs product/SKU vs customer vs transaction.',
      'Use "net revenue" consistently with explicit discount and status rules (`Completed` only).',
      'Provide RCSCV: Role/Dialect, Context/Goal, Schema/Grain, Constraints/Exclusions, Verification.',
      'Share schemas and synthetic rows—never production PII.',
    ],
  },

  // =========================================================================
  // LESSON 2: AI FOR SQL GENERATION & OPTIMIZATION
  // =========================================================================
  {
    id: 'ai-l2',
    moduleId: 'mod-ai',
    order: 2,
    title: 'AI for SQL Generation & Optimization',
    summary:
      'Audit and guide AI-generated SQL across 10 common failure modes—from join fan-out and many-to-many bugs to integer division, NULL traps, non-SARGable filters, and SQL dialect quirks.',
    durationMinutes: 35,
    learningObjective:
      'Spot syntactically valid but analytically incorrect AI SQL queries, enforce modular CTE pipelines, convert across SQL dialects safely, and verify query output against source-table totals.',
    whyItMatters:
      'AI models excel at emitting clean-looking SQL syntax that executes with zero database errors—even while silently doubling revenue via join fan-out, dropping rows with bad date bounds, or truncating ratios to zero via integer division. Auditing AI SQL before shipping is a core modern analyst skill.',
    coreConcepts: [
      {
        heading: 'Syntactically Valid Does Not Mean Analytically Correct',
        explanation:
          'The most dangerous AI SQL bugs never throw a syntax error. Self-joining on a category column (`p.category = p2.category`), filtering a `LEFT JOIN` right-hand table inside `WHERE`, or omitting `WHERE status = \'Completed\'` all execute cleanly and return plausible-looking tables—while corrupting every business KPI.',
        keyTakeaway:
          'Treat zero SQL errors as step zero; analytical validity requires checking grain, filters, and grand-total tie-outs.',
      },
      {
        heading: 'Enforcing Modular CTE Pipelines',
        explanation:
          'Prompt AI to break complex logic into single-purpose Common Table Expressions (`WITH filtered_orders AS ..., account_spend AS ...`). Each CTE has one clear grain and can be audited independently (`SELECT COUNT(*), SUM(...) FROM cte_name`) before downstream joins or window functions.',
        keyTakeaway:
          'One transformation per CTE: filter -> pre-aggregate to target grain -> join -> window calculation.',
      },
      {
        heading: 'SARGability & Cross-Dialect Guardrails',
        explanation:
          'Non-SARGable filters like `WHERE YEAR(order_date) = 2025` block B-tree and partition index usage, forcing full table scans. Meanwhile, porting SQL between SQLite, MySQL, PostgreSQL, SQL Server, and BigQuery introduces subtle behavioral shifts in integer division, `DATE_TRUNC`, `NULL` sorting, and `BETWEEN` timestamp bounds.',
        keyTakeaway:
          'Use half-open date ranges (`>= start AND < next_start`) and explicit float casts (`* 1.0`) across all SQL dialects.',
      },
    ],
    practicalWorkflow: [
      '1. Require modular CTEs with explicit grain comments above each CTE.',
      '2. Inspect every `JOIN` key: verify whether the join is 1:1, N:1, or N:M and whether pre-aggregation is required.',
      '3. Verify all status filters (`Completed` only; exclude `Returned` and `Cancelled`), `NULL` predicates (`IS NULL` / `COALESCE`), and half-open date ranges.',
      '4. Run row-count and grand-total tie-out queries comparing the final output against single-table baselines.',
      '5. Check performance (no functions on indexed `WHERE` columns, no correlated subqueries in `SELECT`) and dialect compatibility.',
    ],
    syntaxReference: [
      {
        label: 'Modular CTE + Window Share Prompt Pattern',
        syntax: `Write a modular CTE query in [SQLite / PostgreSQL / BigQuery]:
- CTE 1 (completed_lines): filter retail_orders to status = 'Completed' and compute order-line net_revenue.
- CTE 2 (category_totals): aggregate net_revenue and gross_profit to product category level.
- Final SELECT: compute category_share_pct = ROUND(net_revenue * 100.0 / NULLIF(SUM(net_revenue) OVER (), 0), 1).
Include a separate tie-out query verifying SUM(net_revenue) = $5,340 across 15 Completed orders.`,
        usage:
          'Enforces clean grain boundaries so AI never mixes raw order-line aggregations with window totals.',
      },
      {
        label: 'Cross-Dialect & SARGable Audit Prompt',
        syntax: `Audit and convert this query for [PostgreSQL / MySQL / SQL Server / BigQuery / SQLite]:
1. Replace non-SARGable WHERE functions (YEAR/MONTH/LOWER on indexed keys) with >= / < date bounds.
2. Cast numerators (* 1.0 or CAST AS FLOAT) to eliminate integer division truncation.
3. Verify LEFT JOIN filters stay in ON rather than WHERE.
4. List every dialect difference (date functions, NULL ordering, string casing).`,
        usage:
          'Use whenever translating warehouse queries or reviewing slow dashboard SQL.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Syntactically Valid Bug: Join Fan-Out + Unfiltered Orders',
        weakTitle: 'AI-Generated SQL (Runs Cleanly, Double-Counts Revenue)',
        weakContent: `SELECT p.category,
  COUNT(*) AS order_lines,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_products p
INNER JOIN retail_orders o ON p.product_id = o.product_id
INNER JOIN retail_products p2 ON p.category = p2.category
GROUP BY p.category;`,
        weakIssue:
          'Syntactically valid, but `p.category = p2.category` creates a many-to-many fan-out (2x rows for 2-SKU categories like Hardware and Accessories), AND `Returned`/`Cancelled` orders are included—reporting $10,758 instead of $5,340.',
        strongTitle: 'Corrected & Audited SQL (Exact Order-Line Grain)',
        strongContent: `SELECT p.category,
  COUNT(*) AS completed_orders,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_orders o
INNER JOIN retail_products p ON o.product_id = p.product_id
WHERE o.status = 'Completed'
GROUP BY p.category
ORDER BY net_revenue DESC;`,
        strongWhyItWorks:
          'Joins strictly on unique `product_id` (N:1) and filters `WHERE o.status = \'Completed\'`, returning 15 orders and exact $5,340.00 net revenue.',
      },
    ],
    sqlAuditExamples: [
      {
        title: '1. Join Fan-Out (Account Limit Inflated by Transactions)',
        failureCategory: 'Join Fan-Out · Syntactically Valid, Analytically Wrong',
        tableGrain: 'cardholder_accounts: 1 row = 1 account | credit_card_transactions: 1 row = 1 transaction',
        primaryKey: 'account_id (accounts), txn_id (transactions)',
        foreignKey: 'credit_card_transactions.account_id -> cardholder_accounts.account_id',
        requiredFilters: "t.status = 'Approved' (only for spend CTE)",
        excludedStatuses: "Declined, Flagged excluded from Approved spend",
        metricFormula: 'Tier Credit Limit = SUM(credit_limit at account level); Approved Spend = SUM(amount at txn level)',
        expectedTieOut: 'SUM(credit_limit) across all 8 accounts = $87,000; Approved Spend = $4,665',
        isSyntacticallyValidBug: true,
        aiGeneratedQuery: `SELECT a.card_tier,
  SUM(a.credit_limit) AS total_credit_limit,
  SUM(t.amount) AS total_spend
FROM cardholder_accounts a
INNER JOIN credit_card_transactions t ON a.account_id = t.account_id
GROUP BY a.card_tier;`,
        whyWrong:
          'Each account has multiple transactions, so joining before aggregating multiplies `a.credit_limit` once per transaction swipe (and also includes Declined/Flagged rows in `t.amount`).',
        correctedQuery: `WITH approved_acct_spend AS (
  SELECT account_id, SUM(amount) AS approved_spend
  FROM credit_card_transactions
  WHERE status = 'Approved'
  GROUP BY account_id
)
SELECT a.card_tier,
  SUM(a.credit_limit) AS total_credit_limit,
  ROUND(SUM(COALESCE(s.approved_spend, 0)), 2) AS approved_spend
FROM cardholder_accounts a
LEFT JOIN approved_acct_spend s ON a.account_id = s.account_id
GROUP BY a.card_tier;`,
        howToVerify:
          'Verify `SUM(total_credit_limit)` across tiers equals single-table `SELECT SUM(credit_limit) FROM cardholder_accounts` ($87,000) and `SUM(approved_spend)` = $4,665.',
        businessImpact:
          'Inflated credit limits understate portfolio credit utilization %, masking high-risk Standard-tier accounts nearing default.',
      },
      {
        title: '2. Duplicate Dimension Keys (Unclean Lookup Table)',
        failureCategory: 'Duplicate Dimension Keys',
        tableGrain: 'retail_orders: 1 row = 1 order | staging_products: expected 1 row = 1 SKU (contains duplicate PRD-A)',
        primaryKey: 'order_id (orders), product_id (products)',
        foreignKey: 'retail_orders.product_id -> staging_products.product_id',
        requiredFilters: "o.status = 'Completed'",
        excludedStatuses: 'Returned, Cancelled',
        metricFormula: 'net_revenue = SUM(o.quantity * p.unit_price * (1 - o.discount_pct))',
        expectedTieOut: 'Completed order count = 15; Net Revenue = $5,340',
        aiGeneratedQuery: `SELECT p.category, COUNT(*) AS orders,
  SUM(o.quantity * p.unit_price * (1 - o.discount_pct)) AS net_revenue
FROM retail_orders o
INNER JOIN staging_products p ON o.product_id = p.product_id
WHERE o.status = 'Completed'
GROUP BY p.category;`,
        whyWrong:
          'If `staging_products` contains two rows for `PRD-A` (e.g., an old and new price revision), every `PRD-A` order duplicates in the join.',
        correctedQuery: `WITH dedup_products AS (
  SELECT product_id, category, unit_price, unit_cost,
    ROW_NUMBER() OVER (PARTITION BY product_id ORDER BY effective_date DESC) AS rn
  FROM staging_products
)
SELECT p.category, COUNT(*) AS completed_orders,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_orders o
INNER JOIN dedup_products p ON o.product_id = p.product_id AND p.rn = 1
WHERE o.status = 'Completed'
GROUP BY p.category;`,
        howToVerify:
          'Check `SELECT product_id, COUNT(*) FROM staging_products GROUP BY product_id HAVING COUNT(*) > 1` and confirm joined `completed_orders` = 15.',
        businessImpact:
          'Duplicate SKU rows silently inflate top-line net revenue and commission payouts.',
      },
      {
        title: '3. Missing Status Filters (Leaking Returned & Cancelled Orders)',
        failureCategory: 'Missing Status Filters · Syntactically Valid, Analytically Wrong',
        tableGrain: 'retail_orders: 1 row = 1 single-SKU order; retail_products: 1 row = 1 SKU',
        primaryKey: 'order_id, product_id',
        foreignKey: 'retail_orders.product_id -> retail_products.product_id',
        requiredFilters: "o.status = 'Completed'",
        excludedStatuses: 'Returned ($520), Cancelled ($320)',
        metricFormula: 'Completed Net Revenue = SUM(quantity * unit_price * (1 - discount_pct))',
        expectedTieOut: '15 Completed orders = $5,340 (NOT 18 all-status orders = $6,180)',
        isSyntacticallyValidBug: true,
        aiGeneratedQuery: `SELECT COUNT(*) AS total_orders,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_orders o
INNER JOIN retail_products p ON o.product_id = p.product_id;`,
        whyWrong:
          'Omits `WHERE o.status = \'Completed\'`, counting 2 `Returned` orders ($520) and 1 `Cancelled` order ($320) as realized net revenue.',
        correctedQuery: `SELECT COUNT(*) AS completed_orders,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_orders o
INNER JOIN retail_products p ON o.product_id = p.product_id
WHERE o.status = 'Completed';`,
        howToVerify:
          'Run `SELECT status, COUNT(*) FROM retail_orders GROUP BY status` to confirm 15 Completed, 2 Returned, 1 Cancelled.',
        businessImpact:
          'Overstates realized retail net revenue by $840 (+15.7%) and hides return/cancellation leakage.',
      },
      {
        title: '4. Incorrect Date Filters (BETWEEN Drops End-of-Day Timestamps)',
        failureCategory: 'Incorrect Date Filters',
        tableGrain: 'retail_orders: 1 row = 1 order (with DATETIME/TIMESTAMP order_ts)',
        primaryKey: 'order_id',
        foreignKey: 'customer_id, product_id',
        requiredFilters: "order_ts >= '2025-02-01' AND order_ts < '2025-03-01' AND status = 'Completed'",
        excludedStatuses: 'Returned, Cancelled',
        metricFormula: 'February Completed Orders = COUNT(*)',
        expectedTieOut: 'Boundary orders on 2025-02-28 14:30:00 are included; 2025-03-01 00:00:00 excluded',
        aiGeneratedQuery: `SELECT COUNT(*) AS feb_orders
FROM retail_orders
WHERE order_ts BETWEEN '2025-02-01' AND '2025-02-28'
  AND status = 'Completed';`,
        whyWrong:
          '`\'2025-02-28\'` casts to `2025-02-28 00:00:00`, silently dropping every order placed after midnight on February 28.',
        correctedQuery: `SELECT COUNT(*) AS feb_orders
FROM retail_orders
WHERE order_ts >= '2025-02-01'
  AND order_ts < '2025-03-01'
  AND status = 'Completed';`,
        howToVerify:
          'Check `MAX(order_ts)` returned on February vs March boundary rows.',
        businessImpact:
          'Month-end close reports systematically miss up to 1 full day of orders—nearly 100% of Feb 28 sales.',
      },
      {
        title: '5. Integer Division Truncating KPI Rates to Zero',
        failureCategory: 'Integer Division',
        tableGrain: 'operations_shipments: 1 row = 1 shipment',
        primaryKey: 'shipment_id',
        foreignKey: 'hub_id -> warehouse_hubs.hub_id',
        requiredFilters: 'delivery_days IS NOT NULL (exclude In Transit)',
        excludedStatuses: 'In Transit',
        metricFormula: 'SLA Delay Rate = delayed_cnt * 1.0 / completed_cnt',
        expectedTieOut: '6 / 18 = 0.333 (33.3%), NOT 0',
        aiGeneratedQuery: `SELECT SUM(CASE WHEN status = 'Delayed' THEN 1 ELSE 0 END) / COUNT(*) AS delay_rate
FROM operations_shipments
WHERE delivery_days IS NOT NULL;`,
        whyWrong:
          'In SQLite, PostgreSQL, and SQL Server, dividing `INT / INT` (6 / 18) performs integer division and returns `0` instead of `0.333`.',
        correctedQuery: `SELECT ROUND(
  SUM(CASE WHEN status = 'Delayed' THEN 1 ELSE 0 END) * 100.0 / NULLIF(COUNT(*), 0),
  1
) AS delay_rate_pct
FROM operations_shipments
WHERE delivery_days IS NOT NULL;`,
        howToVerify:
          'Check raw counts alongside the ratio (6 delayed, 18 completed) to confirm 33.3%.',
        businessImpact:
          'Reports a 0% SLA delay rate to Operations leadership when one-third of completed shipments actually missed SLA.',
      },
      {
        title: '6. NULL Handling Trap in Comparisons & Averages',
        failureCategory: 'NULL Semantics',
        tableGrain: 'operations_shipments: 1 row = 1 shipment',
        primaryKey: 'shipment_id',
        foreignKey: 'hub_id',
        requiredFilters: 'delivery_days IS NOT NULL when evaluating transit time',
        excludedStatuses: 'In Transit (structural NULLs)',
        metricFormula: 'On-Time Count vs Delayed Count',
        expectedTieOut: '20 total = 12 Delivered + 6 Delayed + 2 In Transit (NULL)',
        aiGeneratedQuery: `SELECT COUNT(*) AS non_three_day_shipments
FROM operations_shipments
WHERE delivery_days <> 3;`,
        whyWrong:
          'In SQL 3-valued logic, `NULL <> 3` evaluates to `UNKNOWN` (excluded), silently dropping the 2 `In Transit` rows without telling the analyst—while `COALESCE(delivery_days, 0)` would falsely count pending rows as instant 0-day deliveries.',
        correctedQuery: `SELECT
  SUM(CASE WHEN delivery_days IS NULL THEN 1 ELSE 0 END) AS in_transit_nulls,
  SUM(CASE WHEN delivery_days IS NOT NULL AND delivery_days <> 3 THEN 1 ELSE 0 END) AS completed_non_three_day
FROM operations_shipments;`,
        howToVerify:
          'Confirm `in_transit_nulls + completed_eq_3 + completed_non_three_day = 20` total rows.',
        businessImpact:
          'Coercing structural `NULL`s to 0 understates average transit times; ignoring `NULL`s breaks denominator reconciliation.',
      },
      {
        title: '7. Incorrect Aggregation Level (Averaging Pre-Computed Rates)',
        failureCategory: 'Aggregation Level Error',
        tableGrain: 'retail_orders (order-line) -> category summary',
        primaryKey: 'order_id',
        foreignKey: 'product_id',
        requiredFilters: "o.status = 'Completed'",
        excludedStatuses: 'Returned, Cancelled',
        metricFormula: 'Overall Gross Margin % = SUM(gross_profit) / SUM(net_revenue)',
        expectedTieOut: '$2,282 / $5,340 = 42.7% (NOT unweighted mean of category margins)',
        aiGeneratedQuery: `WITH cat_margin AS (
  SELECT p.category,
    SUM(o.quantity * (p.unit_price * (1 - o.discount_pct) - p.unit_cost)) /
    SUM(o.quantity * p.unit_price * (1 - o.discount_pct)) AS margin_pct
  FROM retail_orders o JOIN retail_products p ON o.product_id = p.product_id
  WHERE o.status = 'Completed'
  GROUP BY p.category
)
SELECT ROUND(AVG(margin_pct) * 100, 1) AS overall_margin_pct FROM cat_margin;`,
        whyWrong:
          'Taking `AVG(margin_pct)` across 4 categories treats tiny Workspace ($130 net revenue, 53.8% margin) equally with Hardware ($2,330 net revenue, 38.6% margin)—reporting 45.0% instead of the true weighted 42.7%.',
        correctedQuery: `SELECT ROUND(
  SUM(o.quantity * (p.unit_price * (1 - o.discount_pct) - p.unit_cost)) * 100.0 /
  NULLIF(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 0),
  1
) AS true_overall_margin_pct
FROM retail_orders o
INNER JOIN retail_products p ON o.product_id = p.product_id
WHERE o.status = 'Completed';`,
        howToVerify:
          'Divide total Completed Gross Profit ($2,282) by total Completed Net Revenue ($5,340) = 42.73%.',
        businessImpact:
          'Overstates company profitability by +2.3 percentage points due to unweighted small-category bias.',
      },
      {
        title: '8. Many-to-Many Join Inflation (Non-Unique Join Key)',
        failureCategory: 'Many-to-Many Join',
        tableGrain: 'retail_orders (order-line) joined to retail_products on non-unique category',
        primaryKey: 'order_id (orders), product_id (products)',
        foreignKey: 'product_id (NOT category)',
        requiredFilters: "o.status = 'Completed'",
        excludedStatuses: 'Returned, Cancelled',
        metricFormula: 'Hardware Net Revenue = $2,330 across 6 Completed orders',
        expectedTieOut: 'Joined row count must equal 15 Completed orders',
        isSyntacticallyValidBug: true,
        aiGeneratedQuery: `SELECT p.category, SUM(o.quantity * p.unit_price * (1 - o.discount_pct)) AS net_revenue
FROM retail_orders o
INNER JOIN retail_products p ON o.product_id = p.product_id
INNER JOIN retail_products p2 ON p.category = p2.category
WHERE o.status = 'Completed'
GROUP BY p.category;`,
        whyWrong:
          'Joining `p` to `p2` on `category` (many-to-many when a category has 2 SKUs) doubles Hardware ($4,660) and Accessories ($3,456) net revenue.',
        correctedQuery: `SELECT p.category,
  COUNT(*) AS completed_orders,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_orders o
INNER JOIN retail_products p ON o.product_id = p.product_id
WHERE o.status = 'Completed'
GROUP BY p.category;`,
        howToVerify:
          'Assert `SUM(completed_orders) = 15` and `SUM(net_revenue) = 5340`.',
        businessImpact:
          'Presents wildly overstated category revenue to commercial leadership during pricing reviews.',
      },
      {
        title: '9. Non-SARGable Filters Degrading Query Performance',
        failureCategory: 'Non-SARGable Predicate',
        tableGrain: 'retail_orders: 1 row = 1 order',
        primaryKey: 'order_id',
        foreignKey: 'customer_id, product_id',
        requiredFilters: "order_date >= '2025-02-01' AND order_date < '2025-03-01' AND status = 'Completed'",
        excludedStatuses: 'Returned, Cancelled',
        metricFormula: 'Monthly Net Revenue',
        expectedTieOut: 'Identical row count & sum to functional filter, with Index Scan instead of Seq Scan',
        aiGeneratedQuery: `SELECT order_id, customer_id, product_id, quantity
FROM retail_orders
WHERE STRFTIME('%Y-%m', order_date) = '2025-02'
  AND LOWER(status) = 'completed';`,
        whyWrong:
          'Wrapping `order_date` and `status` in functions (`STRFTIME`, `LOWER`) prevents the database query planner from using indexes/partitions on `order_date` and `status`.',
        correctedQuery: `SELECT order_id, customer_id, product_id, quantity
FROM retail_orders
WHERE order_date >= '2025-02-01'
  AND order_date < '2025-03-01'
  AND status = 'Completed';`,
        howToVerify:
          'Run `EXPLAIN` to confirm index range scan and confirm output row count equals 15.',
        businessImpact:
          'On 50M+ row warehouse tables, non-SARGable filters slow BI dashboard refreshes from 1 second to timeouts and inflate cloud compute spend.',
      },
      {
        title: '10. SQL Dialect Differences (SQLite, MySQL, PostgreSQL, SQL Server, BigQuery)',
        failureCategory: 'Cross-Dialect Porting Traps',
        tableGrain: 'retail_orders: 1 row = 1 order (DATE/TIMESTAMP, INT, FLOAT)',
        primaryKey: 'order_id',
        foreignKey: 'product_id',
        requiredFilters: "status = 'Completed'",
        excludedStatuses: 'Returned, Cancelled',
        metricFormula: 'Month Truncation + Safe Decimal Rate + Top N',
        expectedTieOut: 'Exact decimal rate (0.333) & identical month bucket across all 5 engines',
        aiGeneratedQuery: `-- Generated for BigQuery, pasted unchanged into PostgreSQL/SQL Server/SQLite:
SELECT DATE_TRUNC(order_date, MONTH) AS order_month,
  COUNTIF(status = 'Completed') / COUNT(*) AS completion_rate
FROM retail_orders
GROUP BY 1
LIMIT 5;`,
        whyWrong:
          '`DATE_TRUNC(col, MONTH)` argument order is BigQuery-only (PostgreSQL uses `DATE_TRUNC(\'month\', col)`, SQL Server uses `DATETRUNC(month, col)`, MySQL uses `DATE_FORMAT`, SQLite uses `STRFTIME`), `COUNTIF` fails outside BigQuery, `LIMIT` fails in SQL Server (`TOP 5`), and `INT/INT` truncates to `0` in SQLite/Postgres/SQL Server!',
        correctedQuery: `-- Portable PostgreSQL / SQLite / MySQL pattern (using standard CASE + * 1.0):
-- PostgreSQL: DATE_TRUNC('month', order_date) | MySQL: DATE_FORMAT(order_date, '%Y-%m-01')
-- SQLite: STRFTIME('%Y-%m-01', order_date)     | SQL Server: DATETRUNC(month, order_date) (TOP 5)
SELECT SUBSTR(CAST(order_date AS VARCHAR(10)), 1, 7) AS order_month,
  ROUND(SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) * 1.0 / NULLIF(COUNT(*), 0), 3) AS completion_rate
FROM retail_orders
GROUP BY SUBSTR(CAST(order_date AS VARCHAR(10)), 1, 7)
ORDER BY order_month;`,
        howToVerify:
          'Check completion_rate = `15 / 18 = 0.833` (not 0) and inspect the month key format (`2025-02`).',
        businessImpact:
          'Blindly pasting dialect-mismatched AI SQL causes pipeline failures or silent integer truncation during cloud migrations.',
      },
    ],
    workedExample: {
      scenario:
        'Reconcile `retail_orders` (18 rows: 15 `Completed`, 2 `Returned`, 1 `Cancelled`) joined with `retail_products` and `retail_customers` to verify segment share of Completed net revenue.',
      steps: [
        {
          stepTitle: '1. CTE 1 isolates Completed order lines at exact order-line grain',
          detail:
            'Filter `o.status = \'Completed\'` inside the first CTE and confirm `COUNT(*) = 15`.',
          codeOrFormula: `WITH completed_lines AS (
  SELECT c.segment,
    o.quantity * p.unit_price * (1 - o.discount_pct) AS net_revenue
  FROM retail_orders o
  INNER JOIN retail_customers c ON o.customer_id = c.customer_id
  INNER JOIN retail_products p ON o.product_id = p.product_id
  WHERE o.status = 'Completed'
),`,
        },
        {
          stepTitle: '2. CTE 2 rolls up to Segment level before computing Window Share %',
          detail:
            'Aggregate to segment grain first, then divide by `SUM(net_revenue) OVER ()` with `NULLIF` guard.',
          codeOrFormula: `segment_totals AS (
  SELECT segment, ROUND(SUM(net_revenue), 2) AS net_revenue
  FROM completed_lines
  GROUP BY segment
)
SELECT segment, net_revenue,
  ROUND(net_revenue * 100.0 / NULLIF(SUM(net_revenue) OVER (), 0), 1) AS rev_share_pct
FROM segment_totals
ORDER BY net_revenue DESC;`,
        },
      ],
      expectedOutput:
        'Enterprise: $2,430 (45.5%) | Consumer: $1,578 (29.6%) | SMB: $1,332 (24.9%) -> Tie-out sum = $5,340 (100.0%).',
      outcome:
        'Modular CTEs make row counts and grand totals trivial to verify at every stage.',
    },
    commonPitfalls: [
      {
        mistake: 'Filtering a LEFT JOIN right-hand table inside WHERE instead of ON',
        whyItBreaks:
          '`WHERE o.status = \'Completed\'` discards NULL right-hand rows, turning a LEFT JOIN into an INNER JOIN and hiding customers with zero Completed orders.',
        fix: 'Put right-table predicates inside `LEFT JOIN retail_orders o ON c.customer_id = o.customer_id AND o.status = \'Completed\'`.',
      },
      {
        mistake: 'Using ROW_NUMBER() when tied top performers should both appear',
        whyItBreaks:
          '`ROW_NUMBER()` arbitrarily drops tied products at the cutoff.',
        fix: 'Specify `DENSE_RANK()` for ties or state deterministic tie-breakers (`ORDER BY net_revenue DESC, product_id ASC`).',
      },
    ],
    verificationChecklist: [
      'Did I check every JOIN key for 1:1 / N:1 / N:M cardinality and fan-out?',
      'Are `Returned`, `Cancelled`, `Declined`, or `In Transit` records explicitly excluded where appropriate?',
      'Do date predicates use half-open `>= start AND < next_start` ranges (SARGable, timestamp-safe)?',
      'Are all integer divisions multiplied by `* 1.0` and denominators wrapped in `NULLIF(..., 0)`?',
      'Do grouped subtotals tie out exactly to single-table baseline totals?',
    ],
    privacyGuidance:
      'Never upload production SQL dump results containing customer names, account IDs, or financial PII when asking AI to optimize a query; share table DDL, index columns, and anonymized row counts only.',
    guidedExercise: {
      prompt:
        'Audit this AI-generated SQL for our Retail dataset and fix ALL analytical and performance bugs: `SELECT c.segment, SUM(o.quantity * p.unit_price * (1 - o.discount_pct)) AS net_revenue, COUNT(o.order_id) / 18 AS pct_of_orders FROM retail_customers c LEFT JOIN retail_orders o ON c.customer_id = o.customer_id JOIN retail_products p ON o.product_id = p.product_id WHERE YEAR(o.order_date) = 2025 AND o.status = "Completed" GROUP BY c.segment`.',
      expectedFormat:
        '3 labeled parts: (1) Bugs Identified, (2) Corrected Portable SQL, (3) Verification Tie-Out Plan.',
      recommendedLength: '8–14 lines',
      requiredConcepts: [
        'Integer division (COUNT / 18 returns 0)',
        'Non-SARGable YEAR(o.order_date) filter',
        'INNER JOIN retail_products + WHERE o.status breaks LEFT JOIN intent (or clarifies Completed-only INNER JOIN)',
        'Denominator should be dynamic window SUM() OVER (), not hardcoded 18',
      ],
      evaluationCriteria: [
        'Catches integer division (`* 100.0 / NULLIF(SUM(...) OVER (), 0)`).',
        'Replaces `YEAR(o.order_date) = 2025` with `>= \'2025-01-01\' AND < \'2026-01-01\'`.',
        'Corrects join/filter placement and specifies Completed tie-out ($5,340 / 15 orders).',
      ],
      commonMistakes: [
        'Leaving `/ 18` hardcoded or omitting `* 1.0`.',
        'Forgetting to check how `WHERE o.status` interacts with `LEFT JOIN`.',
      ],
      hint: 'Check four issues: `COUNT / 18` does integer division and hardcodes denominator 18 instead of Completed total 15; `YEAR(o.order_date)` is non-SARGable; `WHERE o.status` + `INNER JOIN retail_products` cancels `LEFT JOIN`; and check `SUM(net_revenue) = $5,340`.',
      solution: `1) Bugs: (a) COUNT(o.order_id) / 18 performs integer division (= 0) and hardcodes all-status count 18 instead of Completed count; (b) YEAR(o.order_date) = 2025 is non-SARGable; (c) LEFT JOIN retail_orders is neutralized by INNER JOIN retail_products and WHERE o.status = 'Completed'.\n2) Corrected SQL:\nWITH seg AS (\n  SELECT c.segment, COUNT(*) AS completed_orders,\n    ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue\n  FROM retail_orders o\n  INNER JOIN retail_customers c ON o.customer_id = c.customer_id\n  INNER JOIN retail_products p ON o.product_id = p.product_id\n  WHERE o.status = 'Completed'\n    AND o.order_date >= '2025-01-01' AND o.order_date < '2026-01-01'\n  GROUP BY c.segment\n)\nSELECT segment, completed_orders, net_revenue,\n  ROUND(completed_orders * 100.0 / NULLIF(SUM(completed_orders) OVER (), 0), 1) AS order_share_pct\nFROM seg ORDER BY net_revenue DESC;\n3) Verification: Confirm SUM(completed_orders) = 15 and SUM(net_revenue) = $5,340.`,
    },
    interviewTakeaway:
      'Explain that you treat AI SQL like junior-engineer PR code: check table grain and join cardinality first, inspect WHERE vs ON placement and NULL/integer division traps, then reconcile totals back to base tables.',
    jobReadinessTakeaway:
      'Every SQL bug you catch before a stakeholder opens the dashboard builds permanent analytical credibility.',
    cheatSheet: [
      'Always audit: Join Fan-Out, Duplicate Keys, Status Exclusions, Date Bounds, Integer Division, NULLs.',
      'Half-open date ranges (`>= start AND < next_start`) prevent timestamp losses and keep indexes SARGable.',
      'Divide with `* 1.0` and `NULLIF(denominator, 0)`.',
      'Tie out every grouped output to single-table counts and totals.',
    ],
  },

  // =========================================================================
  // LESSON 3: AI FOR EXCEL FORMULAS, POWER QUERY & POWER BI DAX
  // =========================================================================
  {
    id: 'ai-l3',
    moduleId: 'mod-ai',
    order: 3,
    title: 'AI for Excel Formulas, Power Query & Power BI DAX',
    summary:
      'Build resilient range-locked Excel lookups and cleaning formulas, order Power Query M transforms safely, and debug DAX filter context (`CALCULATE`, `ALL`, `ALLSELECTED`, `REMOVEFILTERS`, `DIVIDE`) so dashboard slicers never break.',
    durationMinutes: 35,
    learningObjective:
      'Prompt AI to emit range-locked Excel formulas with missing/duplicate/zero safeguards, correctly ordered Power Query M steps, and slicer-safe Power BI DAX measures verified across filter contexts.',
    whyItMatters:
      'Most business analysts split their week across Excel workbooks, Power Query data-prep pipelines, and Power BI semantic models. AI frequently generates unlocked Excel ranges, approximate `VLOOKUP` calls, inverted Power Query type steps, and `ALL(FactTable)` DAX measures that silently wipe out executive slicers.',
    coreConcepts: [
      {
        heading: 'Excel Reliability: Exact Match, $ Locks & Zero vs Missing Semantics',
        explanation:
          'When asking AI for Excel formulas, always specify exact sheet tabs, data types, `$` absolute range locks, exact-match flags (`XLOOKUP` or `FALSE`/`0`), and `IFERROR` fallback behavior. Crucially, distinguish true zero (`0` discount) from missing/blank cells, `"N/A"`, and pending records (`In Transit`)—never coerce missing or pending values to `0` indiscriminately.',
        keyTakeaway:
          'Exact match, `$` range locks, `IFERROR` guards, and honest NULL/blank distinction keep workbooks trustworthy.',
      },
      {
        heading: 'Power Query (M) Step Ordering',
        explanation:
          'In Power Query, changing column types (`Table.TransformColumnTypes`) BEFORE trimming whitespace, stripping `$`/`,`, and replacing `"N/A"` with `null` triggers `DataFormat.Error` across dirty exports. Always instruct AI to clean text and map invalid tokens to `null` first, then convert data types.',
        keyTakeaway:
          'Clean text -> replace `"N/A"` with `null` -> convert types (`Int64.Type` / `Currency.Type` / `date`) in that strict order.',
      },
      {
        heading: 'Power BI DAX: Row Context vs Filter Context & Slicer Safety',
        explanation:
          'DAX expressions inside `SUMX` or calculated columns iterate in row context, while measures evaluate inside filter context shaped by report visuals and slicers (`Segment`, `Region`, `Date`, `Channel`, `Customer type`). Using `CALCULATE(..., ALL(retail_orders))` removes EVERY filter on the fact table—including active report slicers—producing misleading shares that ignore user selections. Use `ALLSELECTED(retail_products[category])` for slicer-respecting category shares, `REMOVEFILTERS(col)` for surgical clearing, and `DIVIDE(num, denom, 0)` for zero safety.',
        keyTakeaway:
          'Warning: `ALL(FactTable)` wipes out valid report filters like Segment, Region, Date, Channel, and Customer type—prefer `ALLSELECTED` or targeted `REMOVEFILTERS` on the specific dimension column.',
      },
    ],
    practicalWorkflow: [
      '1. Excel/PQ: Supply sheet names, column letters, `$` lock requirements, and sample dirty values (`"$420 "`, `"N/A"`, `"1001"` stored as text).',
      '2. Test Excel formulas on 3 edge rows: a normal row, the last dragged row, and a missing/zero-denominator/duplicate-key row.',
      '3. Power BI/DAX: State star-schema 1:* single-direction relationships (`retail_products` -> `retail_orders`, `retail_customers` -> `retail_orders`, `dim_date` -> `retail_orders`) and base measure `[Completed Net Revenue]`.',
      '4. Test every DAX measure in a Matrix visual under Segment, Region, Date, and Channel slicers to confirm Category Share % totals 100.0%.',
      '5. Document fallback values (`"Unknown"`, `0`, `BLANK()`) so stakeholders know how edge cases behave.',
    ],
    syntaxReference: [
      {
        label: 'Range-Locked Excel & Power Query Prompt Blueprint',
        syntax: `Tool: Microsoft Excel 365 + Power Query (M).
Workbook Layout:
- Orders sheet: C2:C19 = product_id, E2:E19 = raw_price (may have "$ " or "N/A"), F2:F19 = discount_pct, G2:G19 = unit_cost
- Products sheet: $A$2:$A$7 = product_id (unique PK), $D$2:$D$7 = unit_price
Rules:
- Use XLOOKUP (or exact VLOOKUP with FALSE) and $ locks on all lookup arrays.
- Handle missing keys ("Missing SKU"), duplicate keys check, and #DIV/0! via IFERROR(..., BLANK()).
- In Power Query M: TRIM, strip "$"/"," and replace "N/A" with null BEFORE Changed Type.`,
        usage:
          'Produces draggable Excel formulas and error-free Power Query pipelines.',
      },
      {
        label: 'Slicer-Safe Power BI DAX Measure Blueprint',
        syntax: `Star Schema (1:* single direction):
- dim_date[date] -> retail_orders[order_date]
- retail_products[product_id] -> retail_orders[product_id]
- retail_customers[customer_id] -> retail_orders[customer_id]

Base Measure:
[Completed Net Revenue] =
CALCULATE(
    SUMX(retail_orders, retail_orders[quantity] * RELATED(retail_products[unit_price]) * (1 - retail_orders[discount_pct])),
    retail_orders[status] = "Completed"
)

Task: Write [Category Share %] respecting Segment, Region, Date, Channel, and Customer type slicers using ALLSELECTED(retail_products[category]) and DIVIDE().`,
        usage:
          'Prevents AI from stripping active dashboard slicers with bare `ALL(retail_orders)`.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Power BI DAX: Slicer-Safe Category Net Revenue Share %',
        weakTitle: 'Buggy AI DAX Output (Wipes Out Slicers & Leaks Returned/Cancelled)',
        weakContent: `Category Share % =
[Completed Net Revenue] /
CALCULATE(
    SUMX(retail_orders, retail_orders[quantity] * RELATED(retail_products[unit_price]) * (1 - retail_orders[discount_pct])),
    ALL(retail_orders)
)`,
        weakIssue:
          '1) `ALL(retail_orders)` removes Segment, Region, Date, Channel, and Customer type filters; 2) The denominator recomputes raw `SUMX` without `status = "Completed"`, leaking $840 of `Returned`/`Cancelled` orders; 3) Raw `/` errors or shows Infinity when denominator = 0.',
        strongTitle: 'Corrected Slicer-Safe DAX Measure',
        strongContent: `Category Share % =
VAR AllVisibleCategoryRevenue =
    CALCULATE(
        [Completed Net Revenue],
        ALLSELECTED(retail_products[category])
    )
RETURN
DIVIDE([Completed Net Revenue], AllVisibleCategoryRevenue, 0)`,
        strongWhyItWorks:
          '`ALLSELECTED(retail_products[category])` clears only the visual category filter while keeping Segment, Region, Date, Channel, and Customer type slicers intact; reusing `[Completed Net Revenue]` enforces `status = "Completed"` in both numerator and denominator; `DIVIDE(..., 0)` prevents division-by-zero errors.',
      },
    ],
    excelFormulaExamples: [
      {
        title: '1. Exact-Match XLOOKUP vs Unlocked Approximate VLOOKUP',
        conceptsCovered: 'Exact-match XLOOKUP, exact-match VLOOKUP, $ locked ranges, missing lookup keys',
        buggyFormula: `=VLOOKUP(C2, Products!A2:E7, 4)`,
        whyItFails:
          'Omitting `FALSE`/`0` defaults to approximate match (returning wrong prices on unsorted SKUs), and unlocked `A2:E7` shifts down to `A3:E8` when dragged—causing `#N/A` errors on bottom rows.',
        correctedFormula: `=XLOOKUP(C2, Products!$A$2:$A$7, Products!$D$2:$D$7, "Missing SKU")
/* Legacy Excel alternative: =IFERROR(VLOOKUP(C2, Products!$A$2:$E$7, 4, FALSE), "Missing SKU") */`,
        exampleRow: 'Row 2: C2 = "PRD-D" (4K Display Arm, list price $200 in Products!D5)',
        expectedOutput: '200 (or "Missing SKU" if C2 = "PRD-Z")',
        edgeCase:
          'If `C2` has trailing whitespace (`"PRD-D "`), wrap lookup value in `TRIM(C2)`. To detect duplicate lookup keys in `Products!$A$2:$A$7`, add `=IF(COUNTIF(Products!$A$2:$A$7, C2)>1, "Duplicate Key", ...)` because lookups return only the first match silently.',
      },
      {
        title: '2. Safe Gross Margin % with Division-by-Zero & Blank vs Zero Guard',
        conceptsCovered: 'IFERROR, division-by-zero handling, blank vs zero',
        buggyFormula: `=(E2 * (1 - F2) - G2) / (E2 * (1 - F2))`,
        whyItFails:
          'Throws `#DIV/0!` whenever `E2` is blank/0 or `discount_pct` (`F2`) = 1.0 (100% promo). Using `IFERROR(..., 0)` blindly can also misreport a missing price as a `0.0%` margin!',
        correctedFormula: `=IF(OR(ISBLANK(E2), E2*(1-F2)=0), "", IFERROR((E2*(1-F2)-G2)/(E2*(1-F2)), ""))`,
        exampleRow: 'Row 5: E2 = 150, F2 = 0.05 (5% discount -> $142.50 net), G2 = 90 (cost)',
        expectedOutput: '36.8% (0.3684); returns blank "" instead of fake 0% when price is missing or net price = 0',
        edgeCase:
          'Return `""` (blank) for missing/zero-revenue denominators so Excel `AVERAGE()` ignores non-applicable lines rather than dragging average margin downward with artificial zeros.',
      },
      {
        title: '3. Cleaning Dirty Currency Text, Whitespace & "N/A" Strings',
        conceptsCovered: 'Text-number conversion, currency-symbol removal, whitespace trimming, "N/A" handling',
        buggyFormula: `=VALUE(SUBSTITUTE(E2, "$", ""))`,
        whyItFails:
          'Fails with `#VALUE!` on `"N/A"`, `"TBD"`, commas (`"$1,250.00"`), or non-breaking spaces (`CHAR(160)`).',
        correctedFormula: `=IF(OR(TRIM(E2)="", UPPER(TRIM(E2))="N/A"), "", VALUE(TRIM(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(E2, "$", ""), ",", ""), CHAR(160), ""))))`,
        exampleRow: 'Dirty export cell E2 = " $1,250.00 " vs invalid cell E3 = "N/A"',
        expectedOutput: 'E2 -> numeric 1250; E3 -> blank "" (no #VALUE! crash)',
        edgeCase:
          'Leading/trailing spaces or `"1001"` stored as text break downstream `SUMIFS` and `XLOOKUP` joins unless trimmed and converted to numeric type.',
      },
      {
        title: '4. Power Query (M) Step-Ordered Type Conversion',
        conceptsCovered: 'Power Query data-type conversion, correct transformation order, "N/A" to null',
        buggyFormula: `// Wrong M order: Changed Type runs FIRST
Table.TransformColumnTypes(Source, {{"freight_cost", Currency.Type}, {"delivery_days", Int64.Type}})`,
        whyItFails:
          'Throws `DataFormat.Error` on cells containing `"N/A"`, `"$420 "`, or blanks, causing Power BI refresh warnings or dropped values.',
        correctedFormula: `let
  CleanedText = Table.TransformColumns(Source, {{"carrier", each Text.Proper(Text.Trim(_)), type text}, {"freight_raw", each Text.Replace(Text.Replace(Text.Trim(_), "$", ""), ",", ""), type text}}),
  NullInvalid = Table.ReplaceValue(CleanedText, "N/A", null, Replacer.ReplaceValue, {"freight_raw", "delivery_days"}),
  TypedCols = Table.TransformColumnTypes(NullInvalid, {{"freight_raw", Currency.Type}, {"delivery_days", Int64.Type}})
in
  TypedCols`,
        exampleRow: 'Raw row: carrier = " swifthaul ", freight_raw = " $1,250 ", delivery_days = "N/A"',
        expectedOutput: 'carrier = "Swifthaul", freight_raw = 1250 (Currency), delivery_days = null (Int64)',
        edgeCase:
          'Notice `"N/A"` maps to `null` (NOT `0`) so pending `"In Transit"` shipments are excluded cleanly from `List.Average` transit time calculations.',
      },
      {
        title: '5. Duplicate Lookup Key Guard in Multi-Row Reference Tables',
        conceptsCovered: 'Duplicate lookup keys, missing lookup keys, XLOOKUP',
        buggyFormula: `=XLOOKUP(B2, Hubs!$A$2:$A$10, Hubs!$C$2:$C$10)`,
        whyItFails:
          'If `Hubs` accidentally contains two rows for `HUB-W` (e.g., `"West"` and `"West-Legacy"`), `XLOOKUP` silently grabs only the first row while `SUMIFS` or Power BI relationships either sum duplicates or fail 1:* validation.',
        correctedFormula: `=IF(COUNTIF(Hubs!$A$2:$A$10, B2)=0, "Missing Key", IF(COUNTIF(Hubs!$A$2:$A$10, B2)>1, "Duplicate Key", XLOOKUP(B2, Hubs!$A$2:$A$10, Hubs!$C$2:$C$10)))`,
        exampleRow: 'B2 = "HUB-W" in an uncleaned reference sheet containing two HUB-W rows',
        expectedOutput: '"Duplicate Key" warning surfaced immediately instead of silent wrong match',
        edgeCase:
          'Always enforce `1` unique key per dimension row (`Remove Duplicates` in Excel/Power Query) before building relationships.',
      },
    ],
    nullSemanticsGuide: [
      {
        category: 'True Zero',
        meaning: 'An event occurred and its measured quantity or rate is genuinely 0.',
        example: '`discount_pct = 0.0` on full-price order `ORD-501`, or `delinquency_days = 0` for a current account.',
        handlingRule: 'Include in denominators and averages (e.g., average discount across Completed orders includes 0% full-price orders).',
      },
      {
        category: 'Missing Value',
        meaning: 'The true value exists in reality but was not captured or failed ETL ingestion.',
        example: 'Blank `unit_cost` on a newly imported SKU export.',
        handlingRule: 'Keep as `NULL`/blank and flag in a Data Quality audit; NEVER silently replace with 0 (which fakes a 100% margin!).',
      },
      {
        category: 'Not-Applicable Value',
        meaning: 'The metric does not apply to this entity or row state.',
        example: '`return_reason` on a `Completed` order, or margin % on a $0 internal sample.',
        handlingRule: 'Keep as `NULL`/blank or `"N/A"` text; exclude from conditional averages (`AVERAGEIF`, `IF(..., "")`).',
      },
      {
        category: 'Pending / Incomplete Record',
        meaning: 'The operational lifecycle is still in progress, so the final outcome has not happened yet.',
        example: '`delivery_days = NULL` on `"In Transit"` shipments (`SHP-1013`, `SHP-1018`).',
        handlingRule: 'Exclude via `WHERE delivery_days IS NOT NULL` when calculating completed SLA rates; report separately as open backlog.',
      },
    ],
    daxAuditExamples: [
      {
        title: '1. Category Net Revenue Share % (`ALL` vs `ALLSELECTED`)',
        conceptsCovered: 'CALCULATE, ALL, ALLSELECTED, DIVIDE, Filter Context, Slicer Behavior',
        aiGeneratedMeasure: `Category Share % =
[Completed Net Revenue] /
CALCULATE([Completed Net Revenue], ALL(retail_orders))`,
        contextAccidentallyRemoved:
          '`ALL(retail_orders)` wipes out ALL filters on the fact table—removing active Segment, Region, Date, Channel, and Customer type slicers.',
        whyMisleading:
          'When an executive selects `Segment = "Enterprise"` ($2,430 total), Hardware ($1,380) divides by all-segment total ($5,340) and reports `25.8%` instead of its true `56.8%` Enterprise share. Shares no longer sum to 100%.',
        correctedMeasure: `Category Share % =
DIVIDE(
    [Completed Net Revenue],
    CALCULATE([Completed Net Revenue], ALLSELECTED(retail_products[category])),
    0
)`,
        howToTestWithSlicers:
          'Place `retail_products[category]` and `[Category Share %]` in a Matrix visual, then toggle Segment = "Enterprise", Region = "East", and Channel = "Web" slicers.',
        expectedResult:
          'With no slicers: Hardware = 43.6% ($2,330/$5,340), Total = 100.0%. With Segment = "Enterprise" slicer: Hardware = 56.8% ($1,380/$2,430), Total still = 100.0%.',
      },
      {
        title: '2. Reusing Base Measure to Prevent `Returned`/`Cancelled` Leakage',
        conceptsCovered: 'CALCULATE, FILTER, Completed vs Cancelled/Returned, Safe Percentages',
        aiGeneratedMeasure: `Category Share % =
DIVIDE(
    [Completed Net Revenue],
    CALCULATE(
        SUMX(retail_orders, retail_orders[quantity] * RELATED(retail_products[unit_price]) * (1 - retail_orders[discount_pct])),
        ALL(retail_orders)
    )
)`,
        contextAccidentallyRemoved:
          'Drops BOTH `retail_orders[status] = "Completed"` filter in the denominator AND removes external slicers via `ALL(retail_orders)`.',
        whyMisleading:
          'Numerator sums only `Completed` orders ($5,340), while denominator sums `Completed` + `Returned` + `Cancelled` ($6,180), causing category shares to sum to only 86.4%!',
        correctedMeasure: `Category Share % =
VAR VisibleCompletedTotal =
    CALCULATE(
        [Completed Net Revenue],
        ALLSELECTED(retail_products[category])
    )
RETURN
DIVIDE([Completed Net Revenue], VisibleCompletedTotal, 0)`,
        howToTestWithSlicers:
          'Check the Matrix Grand Total row without any category filter selected and inspect numerator vs denominator side-by-side.',
        expectedResult:
          'Grand Total equals exact 100.0% because both numerator and denominator enforce `status = "Completed"`.',
      },
      {
        title: '3. `REMOVEFILTERS` vs `ALL` & Row Context Inside `SUMX`',
        conceptsCovered: 'Row Context vs Filter Context, CALCULATE, REMOVEFILTERS, Relationship Direction',
        aiGeneratedMeasure: `Net Revenue Wrong =
SUM(retail_orders[quantity]) * SUM(retail_products[unit_price]) * (1 - AVERAGE(retail_orders[discount_pct]))`,
        contextAccidentallyRemoved:
          'Fails to evaluate price and discount row-by-row in row context, and relies on aggregate multiplication across mismatched granularities.',
        whyMisleading:
          'Multiplying `SUM(quantity) * SUM(unit_price)` blows up totals astronomically (a classic BI bug), and ignores 1:* relationship direction between `retail_products` and `retail_orders`.',
        correctedMeasure: `Completed Net Revenue =
CALCULATE(
    SUMX(
        retail_orders,
        retail_orders[quantity] * RELATED(retail_products[unit_price]) * (1 - retail_orders[discount_pct])
    ),
    retail_orders[status] = "Completed"
)

-- Optional: Share of All Regions (ignoring Region slicer only, keeping Date/Segment):
Share Across All Regions =
DIVIDE(
    [Completed Net Revenue],
    CALCULATE([Completed Net Revenue], REMOVEFILTERS(retail_customers[region])),
    0
)`,
        howToTestWithSlicers:
          'Ensure 1:* single-direction relationships (`retail_products[product_id]` -> `retail_orders[product_id]`). Filter by Region = "East" and verify `[Share Across All Regions]` keeps East in the numerator and all regions in the denominator.',
        expectedResult:
          '`[Completed Net Revenue]` equals exact `$5,340` unfiltered (`$2,330` Hardware).',
      },
      {
        title: '4. Date Slicers & Safe MoM / Prior-Period Variance %',
        conceptsCovered: 'Date Filters, CALCULATE, DIVIDE, Prior Period Comparison',
        aiGeneratedMeasure: `MoM Growth % =
([Completed Net Revenue] - CALCULATE([Completed Net Revenue], DATEADD(dim_date[date], -1, MONTH))) /
CALCULATE([Completed Net Revenue], DATEADD(dim_date[date], -1, MONTH))`,
        contextAccidentallyRemoved:
          'Does not guard against missing/zero prior month revenue (`/` crash) and fails silently if `retail_orders[order_date]` is used directly instead of a marked contiguous `dim_date` table.',
        whyMisleading:
          'On the first month of available data (e.g., Feb 2025), prior-month revenue is BLANK, causing raw `/` to display `Infinity` or break KPI cards.',
        correctedMeasure: `MoM Net Revenue Growth % =
VAR CurrentRev = [Completed Net Revenue]
VAR PriorRev =
    CALCULATE(
        [Completed Net Revenue],
        DATEADD('dim_date'[date], -1, MONTH)
    )
RETURN
IF(ISBLANK(PriorRev), BLANK(), DIVIDE(CurrentRev - PriorRev, PriorRev))`,
        howToTestWithSlicers:
          'Place `dim_date[Year-Month]` on rows and toggle a Date slicer; verify Feb 2025 displays blank rather than Infinity or fake +100%.',
        expectedResult:
          'Blank when no prior baseline exists; clean percentage whenever prior month has Completed net revenue.',
      },
    ],
    workedExample: {
      scenario:
        'A workbook throws `#VALUE!` in Excel and shows broken Category Share % in Power BI when sliced by `Segment = "Enterprise"`.',
      steps: [
        {
          stepTitle: '1. Fix Excel lookup & margin formulas with locks and error guards',
          detail:
            'Replace unlocked approximate `VLOOKUP` with `$`-locked `XLOOKUP` and wrap division in `IF(net_price=0, "", ...)`.',
          codeOrFormula: `=XLOOKUP(C2, Products!$A$2:$A$7, Products!$D$2:$D$7, "Missing SKU")
=IF(OR(ISBLANK(E2), E2*(1-F2)=0), "", (E2*(1-F2)-G2)/(E2*(1-F2)))`,
        },
        {
          stepTitle: '2. Replace `ALL(retail_orders)` with `ALLSELECTED` + `[Completed Net Revenue]` + `DIVIDE`',
          detail:
            'Test under Segment = "Enterprise" ($2,430) to verify Hardware ($1,380) reports 56.8% and total = 100.0%.',
          codeOrFormula: `Category Share % =
DIVIDE(
    [Completed Net Revenue],
    CALCULATE([Completed Net Revenue], ALLSELECTED(retail_products[category])),
    0
)`,
        },
      ],
      expectedOutput: 'Excel returns zero `#N/A`/`#DIV/0!` errors; Power BI Enterprise Hardware share = 56.8%, Total = 100.0%.',
      outcome:
        'Workbooks and semantic models remain accurate regardless of row dragging, dirty blanks, or active executive slicers.',
    },
    commonPitfalls: [
      {
        mistake: 'Using `ALL(FactTable)` inside a DAX denominator without thinking about report slicers',
        whyItBreaks:
          'Wipes out valid Segment, Region, Date, Channel, and Customer type filters simultaneously.',
        fix: 'Use `ALLSELECTED(Dim[Column])` for visual-level share % or `REMOVEFILTERS(Dim[SpecificColumn])` for targeted benchmark shares.',
      },
      {
        mistake: 'Treating blank/missing/"N/A" cells as zero (`0`) in Excel or Power Query',
        whyItBreaks:
          'Artificial zeros distort averages, margins, and transit times.',
        fix: 'Map missing, `"N/A"`, and pending values to blank/`null`—reserve `0` strictly for true zeros.',
      },
    ],
    verificationChecklist: [
      'Excel: Are all lookup/criteria arrays `$`-locked and using exact match (`XLOOKUP` or `VLOOKUP(..., FALSE)`)?',
      'Excel: Are duplicate keys and missing keys flagged rather than silently returning first/approximate matches?',
      'Nulls: Did I separate true zero vs missing vs not-applicable vs pending?',
      'Power Query: Does cleaning (`TRIM`, `$` removal, `"N/A"` -> `null`) happen BEFORE `Changed Type`?',
      'Power BI DAX: Did I test the measure under Segment, Region, Date, Channel, and Customer type slicers and confirm 100.0% totals?',
    ],
    privacyGuidance:
      'Describe workbook tab layouts, column letters, and star-schema relationships abstractly without uploading real customer spreadsheets or proprietary supplier cost tables.',
    guidedExercise: {
      prompt:
        'An AI generated `=VLOOKUP(C2, Products!A2:E7, 4)` for Excel and `DIVIDE([Completed Net Revenue], CALCULATE([Completed Net Revenue], ALL(retail_orders)), 0)` for Power BI Category Share %. Fix BOTH artifacts and explain how you would verify the Power BI fix.',
      expectedFormat:
        '3 parts: (1) Corrected Excel Formula + why buggy version failed, (2) Corrected DAX Measure + why ALL(retail_orders) failed, (3) Slicer Verification Test.',
      recommendedLength: '7–12 lines',
      requiredConcepts: [
        'Exact match (XLOOKUP or FALSE) + $ range locks + missing-key fallback',
        'ALL(retail_orders) clears Segment/Region/Date/Channel/Customer type slicers',
        'ALLSELECTED(retail_products[category]) preserves active slicers',
        'DIVIDE() zero-safety and Matrix slicer test summing to 100.0%',
      ],
      evaluationCriteria: [
        'Excel fix includes exact match and `$` absolute range locks.',
        'DAX fix replaces `ALL(retail_orders)` with `ALLSELECTED(retail_products[category])`.',
        'Verification explicitly tests Segment/Date slicers in a Matrix visual.',
      ],
      commonMistakes: [
        'Forgetting `$` locks on `Products!$A$2:$E$7`.',
        'Keeping `ALL(retail_orders)` or omitting `DIVIDE`.',
      ],
      hint: 'In Excel, lock ranges with `$` and enforce exact match via `XLOOKUP` or `FALSE`. In DAX, swap `ALL(retail_orders)` for `ALLSELECTED(retail_products[category])` and verify that filtering `Segment = "Enterprise"` still sums Category Share % to 100.0%.',
      solution: `1) Excel Fix: =XLOOKUP(C2, Products!$A$2:$A$7, Products!$D$2:$D$7, "Missing SKU") (prevents approximate mismatch and downward range shift when dragged).\n2) DAX Fix:\nCategory Share % = DIVIDE([Completed Net Revenue], CALCULATE([Completed Net Revenue], ALLSELECTED(retail_products[category])), 0)\n(ALL(retail_orders) stripped Segment, Region, Date, Channel, and Customer type slicers; ALLSELECTED keeps external slicers active while clearing only visual Category).\n3) Verification: Filter report to Segment = "Enterprise" and confirm Hardware ($1,380 / $2,430 = 56.8%) plus remaining categories sum to 100.0%.`,
    },
    interviewTakeaway:
      'Interviewers love hearing candidates explain filter context cleanly: state that `ALL(FactTable)` wipes out valid slicers like Segment, Region, and Date, whereas `ALLSELECTED` or targeted `REMOVEFILTERS` preserves user context.',
    jobReadinessTakeaway:
      'Testing every workbook drag-down and every Power BI slicer prevents embarrassing executive-demo discrepancies.',
    cheatSheet: [
      'Excel: Exact match (`XLOOKUP` / `FALSE`), `$` range locks, `IFERROR`, blank `""` for invalid/missing denominators.',
      'True Zero != Missing Value != Not-Applicable != Pending Record.',
      'Power Query M: Trim/strip/replace `"N/A"` with `null` BEFORE `Changed Type`.',
      'DAX: Beware `ALL(FactTable)` wiping Segment/Region/Date/Channel/Customer type filters—use `ALLSELECTED` + `DIVIDE`.',
    ],
  },

  // =========================================================================
  // LESSON 4: AI-ASSISTED DATA CLEANING & REGEX
  // =========================================================================
  {
    id: 'ai-l4',
    moduleId: 'mod-ai',
    order: 4,
    title: 'AI-Assisted Data Cleaning & Regex',
    summary:
      'Prompt AI for deterministic data-cleaning pipelines and boundary-safe regex patterns, and systematically test them against normal, messy, and adversarial edge cases.',
    durationMinutes: 26,
    learningObjective:
      'Design test-driven cleaning scripts and regular expressions that handle dirty casing, whitespace, hidden characters, inconsistent delimiters, invalid dates, duplicates, and structural NULLs without false positives or false negatives.',
    whyItMatters:
      'Raw exports arrive with trailing spaces, non-breaking whitespace (`CHAR(160)`), `"$1,250.00"` strings, mixed delimiters, invalid dates (`"2025-02-30"`), and duplicate IDs. AI can draft cleaning regex and pandas code in seconds, but trusting regex just because it matched two sample rows is a notorious source of silent data corruption.',
    coreConcepts: [
      {
        heading: 'Systematic Dirty-Data Failure Modes',
        explanation:
          'Real analytical exports exhibit distinct dirtiness patterns: mixed casing (`"ApexFreight"` vs `"apexfreight"`), leading/trailing spaces (`" SwiftHaul "`), hidden characters (`\\u00A0` non-breaking space, `\\r\\n` line breaks), currency symbols (`"$420.00"`), inconsistent delimiters (`"HUB-W"` vs `"HUB_W"` vs `"HUB W"`), invalid dates (`"2025-02-30"` or `"TBD"`), missing values, structural `NULL`s (`delivery_days = NULL` for `"In Transit"`), and duplicate export records.',
        keyTakeaway:
          'Pair every deterministic cleaning rule with an unmapped-row and error audit so unexpected formats surface immediately.',
      },
      {
        heading: 'Regex False Positives vs False Negatives',
        explanation:
          'A regex false positive matches a string it should have rejected (e.g., `ORD-\\d+` falsely matching `"REORD-501"` or `"ORD-50199"`). A regex false negative misses a valid string due to overly rigid assumptions (e.g., `ORD-\\d{3}$` failing when notes wrap `"See (ORD-501)."` or when an ID scales to 4 digits `ORD-1001`).',
        keyTakeaway:
          'Warning: Never trust an AI-generated regex simply because it passes your first two happy-path examples.',
      },
      {
        heading: 'Adversarial & Boundary Test-Driven Prompting',
        explanation:
          'Require AI cleaning code and regex to pass a unit test suite containing BOTH normal valid inputs AND adversarial near-miss inputs (prefixes, extra digits, lowercase variants, empty strings, embedded punctuation, invalid calendar dates) before running on full datasets.',
        keyTakeaway:
          'Test every AI cleaning script against both normal and adversarial examples before production use.',
      },
    ],
    practicalWorkflow: [
      '1. Profile raw column anomalies first (unique raw values, NULL counts, min/max lengths, invalid dates, duplicates).',
      '2. Write a prompt specifying exact normalization order (replace hidden chars -> trim -> lowercase/canonical map -> validate dates/numbers -> deduplicate).',
      '3. For regex, supply 3+ MUST-MATCH examples, 3+ MUST-NOT-MATCH near-miss trap examples, and boundary constraints.',
      '4. Run the generated script against an adversarial test harness containing edge cases before applying it to the dataset.',
      '5. Log row counts before vs after deduplication and inspect every unmapped or coerced-NULL record.',
    ],
    syntaxReference: [
      {
        label: 'Test-Driven Adversarial Regex Prompt',
        syntax: `Write a [Python re / PostgreSQL / Excel] regex to extract exact Order IDs (e.g., ORD-501 or ORD-1001).
MUST MATCH:
- "Order ORD-501 shipped" -> "ORD-501"
- "(ord-518)" (case-insensitive) -> "ORD-518"
- "Ref: ORD-1024." -> "ORD-1024"
MUST NOT MATCH (adversarial near-misses):
- "REORD-501" (wrong prefix)
- "ORD-50" (too few digits)
- "ORD-50199" (too many digits)
- "ORD-501-TEST" (hyphenated suffix)
Explain every token and provide a Python assert test suite.`,
        usage:
          'Forces strict lookaround boundaries instead of greedy .* wildcards.',
      },
      {
        label: 'Comprehensive Cleaning & Deduplication Audit Prompt',
        syntax: `Write a Python pandas cleaning pipeline for raw CSV export:
1. Strip hidden non-breaking spaces (\\u00a0) + standard whitespace, normalize casing, and unify '-'/'_' delimiters.
2. Strip '$'/',' from currency text; map 'N/A', '', 'TBD' to NaN (NEVER 0).
3. Parse dates with pd.to_datetime(..., errors='coerce') and print rows that turned into NaT (invalid dates like 2025-02-30).
4. Deduplicate on primary key keeping latest updated_at, and print exact removed duplicate count.
5. Keep structural NULLs (e.g., In Transit delivery_days) intact.`,
        usage:
          'Prevents silent data loss on invalid dates, hidden spaces, and duplicate exports.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Data Cleaning & Regex: Extracting Hub Codes Safely',
        weakTitle: 'Weak AI Output (Greedy Regex + Blind `.fillna(0)`)',
        weakContent: `pattern = r"HUB-.*"
df["delivery_days"] = df["delivery_days"].fillna(0)`,
        weakIssue:
          '1) `HUB-.*` is greedy and swallows the entire rest of the note (`"HUB-W | Delayed -> ApexFreight"`); 2) `.fillna(0)` turns pending `In Transit` shipments into fake `0-day` deliveries.',
        strongTitle: 'Tested & Safe AI Cleaning Logic',
        strongContent: `pattern = r"(?<![A-Za-z0-9_-])(HUB-(?:NE|MW|W|S))(?![A-Za-z0-9_-])"
# Keep structural NULLs intact; filter completed deliveries explicitly:
completed = df[df["delivery_days"].notna()].copy()`,
        strongWhyItWorks:
          'Negative lookarounds prevent partial matches like `"SUBHUB-W"` or `"HUB-WEST"`, while `notna()` protects completed SLA math from fake 0-day deliveries.',
      },
    ],
    regexTestCases: [
      {
        title: 'Extracting Retail Order IDs (`ORD-###` / `ORD-####`)',
        pattern: `(?<![A-Za-z0-9-])(ORD-\\d{3,4})(?![A-Za-z0-9-])`,
        boundaryNote:
          'Uses negative lookbehinds/lookaheads for alphanumeric and hyphen characters so prefixed (`REORD-501`) and suffixed (`ORD-501-REV2`) codes are cleanly rejected, while parentheses/periods still match.',
        mustMatch: [
          { input: 'Invoice for ORD-501 completed', expected: 'ORD-501' },
          { input: '(ORD-518).', expected: 'ORD-518' },
          { input: 'Batch ORD-1024 processed', expected: 'ORD-1024' },
        ],
        mustNotMatch: [
          { input: 'REORD-501', reason: 'Prefix collision ("REORD" is not "ORD")' },
          { input: 'ORD-50', reason: 'Only 2 digits (false incomplete ID)' },
          { input: 'ORD-50199', reason: '5 digits exceeds valid 3–4 digit format' },
          { input: 'ORD-501-VOID', reason: 'Compound hyphenated token should not partially match' },
        ],
        warning:
          'Never trust a regex simply because it matched the first two clean examples—nearly every broken regex passes happy-path samples while silently failing on near-miss prefixes, whitespace, or extra digits.',
      },
    ],
    workedExample: {
      scenario:
        'A shipping CSV arrives with dirty `carrier` (`" SwiftHaul\\u00a0"`, `"apexfreight"`), dirty `hub_id` (`"hub_w"`), invalid date (`"2025-02-30"`), `"$420.00"` strings, 1 duplicate `SHP-1001` row, and 2 structural `NULL`s in `delivery_days` (`In Transit`).',
      steps: [
        {
          stepTitle: '1. Clean hidden spaces, casing, delimiters & currency safely',
          detail:
            'Replace `\\u00a0`, trim, unify `_` to `-`, strip `$`/`,`, and inspect unmapped labels.',
          codeOrFormula: `df['carrier_clean'] = df['carrier'].astype(str).str.replace('\\u00a0', ' ', regex=False).str.strip().str.lower()
df['hub_clean'] = df['hub_id'].astype(str).str.strip().str.upper().str.replace('_', '-', regex=False)`,
        },
        {
          stepTitle: '2. Catch invalid dates & deduplicate without erasing structural NULLs',
          detail:
            'Use `errors="coerce"` to flag `"2025-02-30"` (`NaT`), drop exact duplicates keeping latest, and keep `In Transit` `NULL`s.',
          codeOrFormula: `df['ship_dt'] = pd.to_datetime(df['ship_date'], errors='coerce')
invalid_dates = df[df['ship_dt'].isna()]
df = df.drop_duplicates(subset=['shipment_id'], keep='last')`,
        },
      ],
      expectedOutput: '1 invalid date flagged for review, 1 duplicate dropped, 0 unmapped carriers, 2 In Transit NULLs preserved.',
      outcome:
        'Adversarial validation prevents silent row drops, fake zero transit times, and split carrier aggregations.',
    },
    commonPitfalls: [
      {
        mistake: 'Using `.fillna(0)` across all numeric columns after cleaning',
        whyItBreaks:
          'Turns structural `NULL`s (`In Transit` `delivery_days`) and missing costs into zeros.',
        fix: 'Audit `isna()` by status first; never fill missing/pending values with 0.',
      },
      {
        mistake: 'Skipping negative MUST-NOT-MATCH regex tests',
        whyItBreaks:
          'Overly broad patterns (`\\bORD-\\d+`) accept malformed IDs (`ORD-50199`) and corrupt joins.',
        fix: 'Write and execute at least 4 adversarial negative test strings per regex.',
      },
    ],
    verificationChecklist: [
      'Did I test for hidden non-breaking spaces (`\\u00a0`), mixed casing, and `_` vs `-` delimiter drift?',
      'Are invalid dates flagged (`errors="coerce"`) rather than crashing or wrapping to March?',
      'Are missing/invalid numeric strings (`"N/A"`, `"TBD"`) mapped to `NULL`/`NaN` instead of `0`?',
      'Did the regex pass both MUST-MATCH and adversarial MUST-NOT-MATCH boundary tests?',
      'Were duplicate rows audited before and after deduplication?',
    ],
    privacyGuidance:
      'Sanitize any dirty text samples (for example, replace real email addresses or names inside support notes with synthetic strings) before testing regex prompts in external tools.',
    guidedExercise: {
      prompt:
        'An AI suggested `r"HUB-\\w+"` to extract warehouse hub codes (`HUB-NE`, `HUB-MW`, `HUB-W`, `HUB-S`) from messy dispatch notes. Write an adversarial test set (3 MUST-MATCH, 3 MUST-NOT-MATCH near-misses), explain why `r"HUB-\\w+"` produces false positives, and write the safer regex.',
      expectedFormat:
        '3 labeled parts: (1) False Positive / Negative Critique, (2) 6-Case Test Table (3 Must-Match, 3 Must-Not-Match), (3) Corrected Bounded Regex.',
      recommendedLength: '6–10 lines',
      requiredConcepts: [
        'Explicit valid hub list (NE|MW|W|S) rather than open \\w+',
        'Lookaround/boundary anchors preventing SUBHUB-W or HUB-WEST matches',
        'Both MUST-MATCH and MUST-NOT-MATCH near-miss examples',
      ],
      evaluationCriteria: [
        'Identifies that `HUB-\\w+` falsely matches `HUB-123` or `SUBHUB-NE`.',
        'Includes 3 valid + 3 invalid near-miss strings.',
        'Provides a bounded, anchored pattern.',
      ],
      commonMistakes: [
        'Only testing happy-path strings like `"HUB-NE"`.',
        'Forgetting prefix boundary checks (`SUBHUB-W`).',
      ],
      hint: '`\\w+` matches ANY word characters like `"HUB-999"` or `"HUB-WEST"`, and without a prefix boundary it matches `"SUBHUB-NE"`. Restrict the suffix to `(NE|MW|W|S)` with negative lookarounds.',
      solution: `1) Critique: r"HUB-\\w+" triggers false positives on invalid codes like "HUB-999", "HUB-WEST", or prefixed tokens like "SUBHUB-NE".\n2) Test Suite:\n- MUST MATCH: "From HUB-NE today" -> "HUB-NE"; "(hub-w)" -> "HUB-W"; "Route: HUB-MW." -> "HUB-MW"\n- MUST NOT MATCH (near-misses): "SUBHUB-W" (prefix), "HUB-WEST" (wrong suffix), "HUB-123" (numeric code)\n3) Safer Regex (case-insensitive): r"(?<![A-Za-z0-9_-])(HUB-(?:NE|MW|W|S))(?![A-Za-z0-9_-])"`,
    },
    interviewTakeaway:
      'When asked about AI-assisted data cleaning in interviews, emphasize test-driven validation: state that you never trust regex on two happy-path examples and always test negative/adversarial boundary cases plus before/after row-count audits.',
    jobReadinessTakeaway:
      'Defensive cleaning and adversarial regex testing ensure messy upstream CSV exports never silently corrupt downstream metrics.',
    cheatSheet: [
      'Clean in order: hidden chars -> whitespace -> casing/delimiters -> currency/`N/A` -> date coercion -> deduplication.',
      'Never coerce structural `NULL`s (`In Transit`) to `0`.',
      'Always test AI regex with MUST-MATCH + adversarial MUST-NOT-MATCH strings.',
      'Audit unmapped categories and dropped duplicates explicitly.',
    ],
  },

  // =========================================================================
  // LESSON 5: EXECUTIVE STORYTELLING & INSIGHT GENERATION
  // =========================================================================
  {
    id: 'ai-l5',
    moduleId: 'mod-ai',
    order: 5,
    title: 'Executive Storytelling & Insight Generation',
    summary:
      'Convert verified KPI summary tables into disciplined Answer-First (BLUF) memos without invented benchmarks, causal overclaims, or unverified metrics.',
    durationMinutes: 24,
    learningObjective:
      'Prompt AI to produce structured BLUF executive summaries strictly grounded in verified output tables—separating observation from interpretation, stating sample sizes and limitations, and proposing quantified next steps.',
    whyItMatters:
      'AI models naturally write confident, polished prose—and will happily invent "industry-standard 25% churn benchmarks" or claim "overtime proves causation" if left unconstrained. One fabricated metric or causal overclaim in a leadership memo undermines an analyst’s entire reputation.',
    coreConcepts: [
      {
        heading: 'Strict Numeric Grounding & Zero Invented Benchmarks',
        explanation:
          'Never ask AI to write insights from memory or general "business context." Supply the exact aggregated summary table (with exact counts, denominators, and sample sizes) and enforce a hard rule: cite ONLY numbers in the supplied table, label any estimate as an explicit assumption, and never invent industry benchmarks.',
        keyTakeaway:
          'Every single number in an executive memo must trace directly to a verified SQL, Excel, or Python table.',
      },
      {
        heading: 'Separating Observation, Interpretation & Causal Caution',
        explanation:
          'Observation is what the data directly shows ("In `credit_card_transactions` (n=16), both `Flagged` transactions ($2,990) were international, while 2 `Approved` Platinum Travel transactions ($2,230) were also international"). Interpretation explains what it might mean ("International alone is too coarse a rule and risks blocking $2,230 in high-tier travel spend"). Never leap from small-sample correlation to proven causation.',
        keyTakeaway:
          'Always state sample size (`n`), key assumptions, data limitations, and what additional analysis is needed before sweeping action.',
      },
      {
        heading: 'The 7-Part BLUF Executive Memo Structure',
        explanation:
          'Use a repeatable Answer-First template so busy stakeholders grasp the headline, driver, limitation, quantified recommendation, and next validation step in under 30 seconds.',
        keyTakeaway:
          'A disciplined BLUF template stops AI from padding executive memos with generic filler.',
      },
    ],
    blufTemplate: `Bottom line:
What changed:
Why it matters:
Evidence:
Limitation:
Recommended action:
Next validation step:`,
    practicalWorkflow: [
      '1. Finalize and tie out your aggregate summary table first (including sample sizes `n` and excluded statuses).',
      '2. Paste ONLY verified summary metrics (never raw PII) into the BLUF prompt with strict zero-invention rules.',
      '3. Audit every number, percentage, and causal verb ("drives", "causes", "proves") in the AI draft against your source output.',
      '4. Verify that observation is clearly separated from interpretation and that sample-size/confounding limitations are explicit.',
      '5. Add a concrete operational recommendation with a guardrail metric and specify what additional analysis is required next.',
    ],
    syntaxReference: [
      {
        label: 'Grounded 7-Line BLUF Executive Prompt',
        syntax: `Role: Senior Data Analyst writing an executive memo to [Stakeholder Title].
STRICT GROUNDING RULES:
1. Cite ONLY numbers explicitly present in the Verified Table below—do NOT invent industry benchmarks or external percentages.
2. State sample size (n) and key assumptions explicitly.
3. Separate factual observation from interpretation—do NOT claim causation from observational data.

Verified Summary Table:
[Paste verified aggregate table with exact n and totals]

Output using this exact 7-part BLUF template:
Bottom line:
What changed:
Why it matters:
Evidence:
Limitation:
Recommended action:
Next validation step:`,
        usage:
          'Generates crisp, non-hallucinated executive summaries anchored directly to your verified numbers.',
      },
      {
        label: 'Skeptical Reviewer Audit Prompt',
        syntax: `Critique my draft executive brief below as a skeptical CFO / Head of Analytics:
1. Highlight any metric not grounded in my verified table or any invented benchmark.
2. Flag any word that overclaims causation ("proves", "causes", "will guarantee").
3. State 2 confounding variables or additional cuts I need before final decision sign-off.`,
        usage:
          'Pressure-test your memo privately before sending it to stakeholders.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Catching Invented Benchmarks & Causal Overclaims',
        weakTitle: 'Unconstrained AI Output (Invents Benchmark + Overstates Causation)',
        weakContent: `"Bottom line: Heavy discounting in Retail Hardware is directly causing margin collapse below the 50% retail industry benchmark. Cutting all Hardware discounts immediately will boost quarterly profit by 22% across all customer segments."`,
        weakIssue:
          '1) Invents a fake "50% retail industry benchmark"; 2) Overstates causation without checking list-price COGS differences (Ergonomic Dock is already 40% margin at 0% discount); 3) Invents an unverified "+22% profit lift" figure; 4) Omits sample size (n=15 Completed orders) and segment mix.',
        strongTitle: 'Corrected Grounded BLUF Memo (Verified Retail Numbers Only)',
        strongContent: `Bottom line: Across 15 Completed retail orders ($5,340 net revenue; $2,282 gross profit; 42.7% gross margin), Hardware generates 43.6% of net revenue ($2,330) at 38.6% gross margin ($900), trailing Accessories (50.0% margin) and Workspace (53.8% margin).
What changed: 4K Display Arm discounts of 15% on Enterprise orders reduced line margin from 45.0% list margin down to 35.3%, while Returned ($520) and Cancelled ($320) orders represented $840 in unrealized order value.
Why it matters: Protecting Hardware unit margin on Enterprise volume (56.8% of Enterprise net revenue) has the largest dollar leverage on total gross profit.
Evidence: Completed category breakdown (n=15 orders): Hardware $2,330 rev / $900 profit (38.6%); Accessories $1,728 / $864 (50.0%); Audio $1,152 / $448 (39.0%); Workspace $130 / $70 (53.8%).
Limitation: Small 18-day sample (n=15 Completed orders in Feb 2025) cannot isolate price elasticity or prove whether Enterprise volume depends on 10–15% discounts.
Recommended action: Cap discretionary Hardware discounts at 10% for orders under 3 units while monitoring Enterprise conversion rate as a guardrail.
Next validation step: Analyze a 6-month order cohort comparing repeat purchase rate and order volume between discounted and full-price Enterprise Hardware accounts.`,
        strongWhyItWorks:
          'Every dollar and percentage matches the embedded Retail dataset (`$5,340`, `$2,282`, `42.7%`, `$2,330`, `$900`, `38.6%`), avoids fake benchmarks, states `n=15` limitation, pairs action with a conversion guardrail, and specifies the next 6-month cohort test.',
      },
    ],
    workedExample: {
      scenario:
        'Convert Banking risk findings (`credit_card_transactions`, n=16 total; 12 Approved = `$4,665` [`$2,435` domestic, `$2,230` international Platinum Travel]; 2 Flagged = `$2,990` international [Standard/Gold]; 2 Declined = `$2,160`) into a BLUF brief.',
      steps: [
        {
          stepTitle: '1. Separate observation from policy interpretation',
          detail:
            'Observe that 100% of Flagged rows (2/2) are international, while noting 2/4 completed international settlements are legitimate Platinum travel worth $2,230.',
          codeOrFormula: `Observation: Flagged intl = $2,990 (2 txns, Standard/Gold); Approved intl = $2,230 (2 txns, Platinum Travel).
Interpretation: Blanket-blocking international swipes creates false-positive friction on high-value Platinum cardholders.`,
        },
        {
          stepTitle: '2. Format into the 7-part BLUF memo with explicit next analysis',
          detail:
            'Recommend tiered step-up authentication rather than blanket international blocks, and specify additional historical data needed.',
          codeOrFormula: `Bottom line: Do not blanket-block international card transactions; route non-Platinum cross-border authorizations above $800 to step-up verification while protecting $2,230 in Approved Platinum travel spend.
Limitation: Small 15-day sample (n=16 txns, only 2 Flagged) does not establish true fraud base rates across tiers.
Next validation step: Audit 90 days of confirmed chargebacks by card_tier, merchant_category, and device/IP mismatch rate.`,
        },
      ],
      expectedOutput: 'Concise 7-part BLUF brief with zero invented stats and an actionable risk-vs-friction trade-off.',
      outcome:
        'Decision makers get a balanced, quantified recommendation with zero hallucinated benchmarks.',
    },
    commonPitfalls: [
      {
        mistake: 'Letting AI insert "typical industry averages" to make a slide look richer',
        whyItBreaks:
          'Unverified benchmarks cannot withstand CFO scrutiny and discredit valid internal numbers.',
        fix: 'Delete every benchmark not sourced from verified internal data or approved reference documents.',
      },
      {
        mistake: 'Reporting a recommendation without a trade-off guardrail or next validation step',
        whyItBreaks:
          'Single-metric actions (e.g., "block all international txns" or "cut all discounts") harm revenue or conversion.',
        fix: 'Always pair an action with its guardrail metric and the follow-up cut needed to confirm impact.',
      },
    ],
    verificationChecklist: [
      'Does every number in the memo trace back to a verified SQL/Excel/Python table?',
      'Are there ZERO invented industry benchmarks or unverified ROI projections?',
      'Are sample size (`n`), time window, and excluded records (`Returned`/`Cancelled`) stated clearly?',
      'Is factual observation clearly separated from causal interpretation?',
      'Does the memo follow the 7-part BLUF template with a quantified action and next validation step?',
    ],
    privacyGuidance:
      'Summarize only aggregate segment/category totals when prompting AI for executive wording—never paste customer names, cardholder IDs, or employee salaries.',
    guidedExercise: {
      prompt:
        'Using ONLY these verified `operations_shipments` stats (n=20 total; 18 completed [12 Delivered, 6 Delayed = 33.3% SLA breach rate, $2,900 delayed freight]; 2 In Transit with NULL delivery_days excluded; SwiftHaul = $3.64/unit, NorthStar = $3.66/unit, ApexFreight = $3.70/unit), write a 7-line BLUF memo rejecting this flawed AI claim: "Switching to SwiftHaul guarantees a 30% freight cost reduction."',
      expectedFormat:
        'Exact 7-line BLUF format (Bottom line / What changed / Why it matters / Evidence / Limitation / Recommended action / Next validation step).',
      recommendedLength: '7–10 sentences (110–170 words)',
      requiredConcepts: [
        'All 7 BLUF headings used cleanly',
        'Corrects 30% exaggeration ($3.70 vs $3.64/unit is ~1.6%, not 30%)',
        'Includes n=18 completed / 2 In Transit excluded + 33.3% SLA delay rate',
        'States sample limitation and next lane/capacity validation step',
      ],
      evaluationCriteria: [
        'Uses ONLY supplied verified figures (zero invented savings).',
        'Separates unit cost parity (~1.6% spread) from SLA delay issue ($2,900 delayed spend).',
        'Includes clear limitation and follow-up analysis step.',
      ],
      commonMistakes: [
        'Repeating the AI’s fake "30% savings" claim.',
        'Forgetting to mention the 2 excluded In Transit shipments or sample size.',
      ],
      hint: 'Compare $3.70 vs $3.64/unit (~1.6% spread, not 30%), highlight the 33.3% SLA delay rate ($2,900 delayed freight across 6 shipments), note n=18 completed rows (2 In Transit excluded), and propose a lane-level SLA + capacity check.',
      solution: `Bottom line: Switching carriers will NOT cut freight costs by 30%—completed unit costs sit within a tight 1.6% band ($3.64–$3.70/unit)—while operational focus should target the 33.3% SLA delay rate ($2,900 in delayed freight).\nWhat changed: Across 18 completed shipments (excluding 2 In Transit rows with NULL delivery_days), 6 shipments missed SLA.\nWhy it matters: Reducing SLA breaches rather than chasing a tiny 6-cent unit-rate spread protects customer delivery reliability.\nEvidence: Completed unit freight rates: SwiftHaul $3.64/unit, NorthStar $3.66/unit, ApexFreight $3.70/unit; Delayed freight = $2,900 across 6 of 18 completed shipments.\nLimitation: Small 20-day sample (n=18 completed) does not measure lane-specific carrier capacity or peak-week volume limits.\nRecommended action: Audit delayed lanes by hub (HUB-W and HUB-MW) before reallocating volume, monitoring unit freight cost as a guardrail.\nNext validation step: Run a carrier-by-hub breakdown over 90 days of dispatches to isolate whether delays are carrier-driven or hub-congestion-driven.`,
    },
    interviewTakeaway:
      'Explain that you use AI strictly to structure verified aggregate tables into BLUF memos, then manually audit every metric, remove invented benchmarks, and enforce explicit sample-size and causal caveats.',
    jobReadinessTakeaway:
      'Executives trust analysts who communicate exact magnitudes, honest limitations, and testable next steps—never exaggerated certainty.',
    cheatSheet: [
      '7-Part BLUF: Bottom line -> What changed -> Why it matters -> Evidence -> Limitation -> Recommended action -> Next validation step.',
      'Cite ONLY verified numbers; never allow invented benchmarks.',
      'Separate observation from interpretation; respect small-sample limits.',
      'Pair every recommendation with a guardrail and follow-up analysis.',
    ],
  },

  // =========================================================================
  // LESSON 6: AI GUARDRAILS, VERIFICATION & DATA PRIVACY
  // =========================================================================
  {
    id: 'ai-l6',
    moduleId: 'mod-ai',
    order: 6,
    title: 'AI Guardrails, Verification & Data Privacy',
    summary:
      'Enforce enterprise data-privacy hygiene (zero PII, credentials, or confidential financials in prompts), treat all AI code as untrusted until tied out, and verify every deliverable systematically.',
    durationMinutes: 25,
    learningObjective:
      'Apply an 8-point data-privacy checklist before sharing context with AI tools and execute a repeatable verification protocol on every AI-assisted analytical artifact.',
    whyItMatters:
      'Pasting production customer tables, employee salaries, or database credentials into external AI tools creates severe legal, security, and compliance risk. Meanwhile, shipping unverified AI code risks board-level reporting errors. Responsible analysts protect both data security and analytical accuracy.',
    coreConcepts: [
      {
        heading: 'Zero-PII & Zero-Secret Prompt Hygiene',
        explanation:
          'Never paste production customer records, employee names, salaries, email addresses, phone numbers, payment-card numbers, or account identifiers (`ACC-101`, `CUST-01`) into external AI tools. Never share database passwords, API keys, connection strings, or access tokens, and do not upload confidential business logic or proprietary pricing/cost tables unless explicitly authorized by company policy. Use anonymized schemas and synthetic sample rows instead.',
        keyTakeaway:
          'Mask or strip direct and indirect identifiers—and verify company AI policy—before writing a single prompt.',
      },
      {
        heading: 'Treat AI-Generated Code as Untrusted Until Verified',
        explanation:
          'AI assistants predict plausible syntax, not guaranteed truth. Even after a minor follow-up edit, AI can silently drop `WHERE status = "Completed"`, introduce join fan-out, swap `ALLSELECTED` for `ALL`, or coerce `NULL` to `0`. Every AI output must pass row-count, grand-total tie-out, edge-case, and slicer checks.',
        keyTakeaway:
          'Never skip re-verification after "quick" follow-up edits to AI code.',
      },
      {
        heading: 'End-to-End Verification Protocol',
        explanation:
          'Verify across four layers: (1) Single-table baseline tie-out (`COUNT(*)` and `SUM`), (2) Grain & join audit (confirm parent attributes like `credit_limit` or `annual_payroll_budget` did not multiply), (3) Edge-case spot check (`Returned`, `Cancelled`, `NULL`, `$0` denominator), and (4) Peer/documentation trail recording assumptions and test results.',
        keyTakeaway:
          'You—not the AI tool—sign your name on the accuracy and interpretation of the final deliverable.',
      },
    ],
    privacyChecklist: [
      '[ ] No names or direct identifiers',
      '[ ] No emails or phone numbers',
      '[ ] No payment-card or account information',
      '[ ] No credentials or connection strings',
      '[ ] No confidential financial figures',
      '[ ] Schema and grain are documented',
      '[ ] Sample rows are synthetic or anonymized',
      '[ ] Company policy permits the use of the tool',
    ],
    practicalWorkflow: [
      '1. Check company policy: confirm whether the AI tool is approved for your data classification tier.',
      '2. Run the 8-item Privacy Checklist before copying any context—strip real names, emails, phones, card/account IDs, salaries, pricing, and credentials.',
      '3. Replace real data with anonymized DDL schemas + 2–3 synthetic dummy rows.',
      '4. Treat returned SQL/Excel/DAX/Python as an untrusted draft: inspect joins, exclusions, NULLs, and `/` guards.',
      '5. Execute grand-total tie-outs and edge-case spot checks; record your verification results before sharing with stakeholders.',
    ],
    syntaxReference: [
      {
        label: 'Privacy-Safe Anonymized Schema Template',
        syntax: `-- SAFE FOR EXTERNAL AI (Schema + Synthetic Dummy Rows ONLY):
Table: fact_orders (grain: 1 row = 1 order line; PK: order_id; FK: acct_id, sku_id)
Columns: order_dt DATE, qty INT, disc_pct FLOAT (0.00-0.25), status TEXT ('Completed','Returned','Cancelled')
Synthetic Sample: ('O-001', '2025-01-01', 'A-01', 'S-01', 2, 0.10, 'Completed')

-- STRICTLY PROHIBITED:
-- Real customer names, emails, phones, card numbers, account_ids, employee salaries,
-- proprietary unit costs/margins, DB passwords, API keys, or connection strings.`,
        usage:
          'Get complete technical help on joins, DAX, or regex without ever exposing real company records.',
      },
      {
        label: 'Mandatory 4-Gate AI Verification Protocol',
        syntax: `Gate 1 (Grain & Count): Does joined row count match expected base grain? (e.g., 15 Completed retail orders)
Gate 2 (Grand Total Tie-Out): Does SUM(category_metric) equal single-table baseline? (e.g., $5,340 net revenue)
Gate 3 (Edge-Case Spot Check): Check 1 Returned/Cancelled row, 1 NULL row, and 1 0-denominator row.
Gate 4 (Slicer / Boundary Test): Test active slicers in BI and negative cases in regex.`,
        usage:
          'Run all four gates on every AI-assisted deliverable before stakeholder sign-off.',
      },
    ],
    beforeAfterExamples: [
      {
        label: 'Data Privacy & Budget Join Guardrail (HR Payroll vs Budget)',
        weakTitle: 'Unsafe Prompt + Buggy AI Join',
        weakContent: `Prompt: "Here is my HR CSV: EMP-01, Elena Rostova, Engineering, Senior, $138,000... EMP-02, Marcus Vance, Sales, $82,000... Compare payroll to budget."
AI SQL: SELECT d.department, SUM(d.annual_payroll_budget), SUM(e.annual_salary)
FROM hr_department_budgets d JOIN hr_employees e ON d.department = e.department GROUP BY d.department;`,
        weakIssue:
          '1) Privacy breach: leaked employee names, IDs, and salaries into an external tool; 2) Join fan-out: Operations has 4 employee rows (1 active + 3 departed), inflating `$320,000` budget 4x to `$1,280,000`; 3) Missing `attrition = "No"` filter mixes departed salaries ($204,000) into active payroll ($96,000).',
        strongTitle: 'Privacy-Safe Prompt + Audited SQL',
        strongContent: `Prompt uses schema metadata ONLY (no employee names/salaries).
Audited SQL:
WITH active_dept_payroll AS (
  SELECT department, COUNT(*) AS active_headcount, SUM(annual_salary) AS active_payroll
  FROM hr_employees
  WHERE attrition = 'No'
  GROUP BY department
)
SELECT d.department, d.annual_payroll_budget,
  COALESCE(p.active_payroll, 0) AS active_payroll,
  d.annual_payroll_budget - COALESCE(p.active_payroll, 0) AS budget_headroom
FROM hr_department_budgets d
LEFT JOIN active_dept_payroll p ON d.department = p.department;`,
        strongWhyItWorks:
          'Zero PII shared; pre-aggregates active employees (`attrition = \'No\'`) to department level before joining `hr_department_budgets`, returning Operations budget = `$320,000`, active payroll = `$96,000`, headroom = `$224,000`.',
      },
    ],
    workedExample: {
      scenario:
        'Before turning in an AI-assisted HR department payroll analysis (`hr_employees` + `hr_department_budgets`), audit both privacy compliance and query correctness.',
      steps: [
        {
          stepTitle: '1. Run the 8-item Privacy Checklist before opening any AI assistant',
          detail:
            'Remove employee names (`Elena Rostova`), `emp_id`s, real salaries (`$138,000`), and department budget amounts (`$320,000`); pass column names + types + synthetic numbers (`$100`) instead.',
          codeOrFormula: `-- Anonymized prompt schema:
hr_employees (grain: 1 row = 1 employee; cols: emp_id TEXT, dept TEXT, salary INT, attrition TEXT 'Yes'/'No')
hr_budgets (grain: 1 row = 1 dept; PK: dept; cols: annual_budget INT)`,
        },
        {
          stepTitle: '2. Tie out SQL output against single-table baselines',
          detail:
            'Confirm total `annual_payroll_budget` across 4 departments sums to `$1,620,000` (not inflated by employee row count) and active headcount sums to `11`.',
          codeOrFormula: `-- Tie-out check:
SELECT SUM(annual_payroll_budget) FROM hr_department_budgets; -- Expected: $1,620,000
SELECT COUNT(*), SUM(annual_salary) FROM hr_employees WHERE attrition = 'No'; -- Expected: 11 active, $1,132,000`,
        },
      ],
      expectedOutput: 'Zero PII exposed; Operations headroom = $224,000; Finance headroom = $24,000; total budget = $1,620,000.',
      outcome:
        'Protecting privacy and verifying totals turns AI into a safe, enterprise-ready productivity multiplier.',
    },
    commonPitfalls: [
      {
        mistake: 'Masking only names while leaving email, phone, account_id, or exact salary strings intact',
        whyItBreaks:
          'Indirect identifiers and unique salary/transaction combinations can still re-identify individuals or expose confidential financials.',
        fix: 'Follow all 8 checklist items and pass synthetic placeholder values instead of partial redactions.',
      },
      {
        mistake: 'Skipping verification after a small AI refactor',
        whyItBreaks:
          'Follow-up edits often silently drop `WHERE` exclusions or alter join types.',
        fix: 'Re-run all 4 verification gates after every code revision.',
      },
    ],
    verificationChecklist: [
      'Did I confirm company policy permits this AI tool for my task?',
      'Did I pass all 8 Privacy Checklist items (no names, emails, phones, cards, accounts, salaries, confidential financials, or credentials)?',
      'Did I treat the AI code as untrusted and check join grain, exclusions, NULLs, and `/` guards?',
      'Did I tie out totals against single-table baselines after the final edit?',
    ],
    privacyGuidance:
      'Treat every external AI text box as a public log unless your organization explicitly provides an enterprise zero-retention workspace approved by Security and Legal.',
    guidedExercise: {
      prompt:
        'A colleague plans to paste 50 rows of `cardholder_accounts` (containing `account_id`, `credit_limit`, `current_balance`, `delinquency_days`) plus their database connection string into an external AI chat to debug a slow DAX query. Write an actionable AI Guardrails & Verification checklist they must follow instead.',
      expectedFormat:
        '2 sections: (1) Privacy Violations & Safe Replacement Steps (6+ bullets), (2) 4-Step Verification Checklist before shipping the DAX.',
      recommendedLength: '8–12 lines',
      requiredConcepts: [
        'Remove connection strings, credentials, and account_ids',
        'No production customer/financial rows in external AI',
        'Follow company AI policy + use anonymized schema & synthetic rows',
        'Verify DAX totals, exclusions, slicers, and DIVIDE() before delivery',
      ],
      evaluationCriteria: [
        'Flags both the database connection string (credential breach) and production account records.',
        'Explains exact safe alternative (schema + grain + synthetic dummy values).',
        'Includes concrete verification steps (tie-out, slicer test, edge-case check).',
      ],
      commonMistakes: [
        'Forgetting to flag the database connection string.',
        'Skipping verification steps once the DAX parses cleanly.',
      ],
      hint: 'Cover credentials/connection strings, account_ids & customer balances, company policy check, anonymized schema + synthetic rows, and tie-out/slicer/DIVIDE verification.',
      solution: `1) Privacy Fixes:\n- Check company AI policy before using any external tool.\n- NEVER paste the database connection string, credentials, or production account records (account_ids, credit limits, balances, delinquency days).\n- Share ONLY anonymized table schema + star-schema relationships (1:* single direction) and 2 synthetic dummy rows.\n2) Verification Checklist Before Shipping:\n- Tie out total Approved spend ($4,665) and total Credit Limit ($87,000) to source SQL.\n- Confirm Declined/Flagged transactions stay excluded from Approved spend.\n- Verify DIVIDE() handles zero denominators safely.\n- Test Matrix totals under Card Tier and Date slicers to confirm shares sum to 100.0%.`,
    },
    interviewTakeaway:
      'Hiring managers want assurance that you will never leak PII, financial tables, or credentials into unapproved tools—and that you personally verify every metric before presenting.',
    jobReadinessTakeaway:
      'Security discipline and verification rigor are non-negotiable prerequisites for using AI in real Data Analyst roles.',
    cheatSheet: [
      '8-Point Privacy Check: No names, emails, phones, cards/accounts, credentials, confidential financials; document schema/grain; use synthetic rows; obey company policy.',
      'Treat all AI code as untrusted until tied out to source totals.',
      'Re-verify after every AI edit—never only on the first draft.',
      'Analysts own final accuracy, security, and business interpretation.',
    ],
  },
];
