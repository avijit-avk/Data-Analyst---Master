import { LmsLab } from '../types/academy';

export const LMS_LABS: LmsLab[] = [
  {
    id: 'lab-operations',
    moduleIds: ['mod-1', 'mod-2'],
    title: 'Logistics SLA & Spreadsheet Modeling Lab',
    domain: 'Operations',
    datasetId: 'ds-operations',
    overview:
      'Audit dispatch quality, build Excel lookup/SUMIFS formulas, normalize dirty carrier names, and benchmark regional warehouse unit economics.',
    businessBrief:
      'Operations leadership suspects carrier delays in the West and Midwest are inflating unit freight cost. Use the embedded Operations tables (and SQL sandbox or CSV download) to isolate SLA breaches and verify unit costs.',
    supportsSqlSandbox: true,
    defaultSqlQuery: `SELECT LOWER(TRIM(carrier)) AS carrier_clean,
  COUNT(*) AS completed_shipments,
  SUM(CASE WHEN status = 'Delayed' THEN 1 ELSE 0 END) AS delayed_count,
  ROUND(AVG(delivery_days), 2) AS avg_delivery_days,
  ROUND(SUM(freight_cost) / SUM(units), 2) AS cost_per_unit
FROM operations_shipments
WHERE delivery_days IS NOT NULL
GROUP BY LOWER(TRIM(carrier))
ORDER BY delayed_count DESC;`,
    exercises: [
      {
        id: 'lab-ops-1',
        labId: 'lab-operations',
        order: 1,
        kind: 'metric',
        title: 'Data Quality & Overall SLA Breach Rate',
        prompt:
          'Excluding the 2 "In Transit" shipments (NULL delivery_days), how many completed shipments were Delayed out of the 18 completed rows, and what is the Delayed Freight Spend ($)?',
        hint: 'Run a SQL filter WHERE delivery_days IS NOT NULL and sum freight_cost where status = "Delayed".',
        starterSql: `SELECT COUNT(*) AS completed_cnt,
  SUM(CASE WHEN status = 'Delayed' THEN 1 ELSE 0 END) AS delayed_cnt,
  SUM(CASE WHEN status = 'Delayed' THEN freight_cost ELSE 0 END) AS delayed_freight
FROM operations_shipments
WHERE delivery_days IS NOT NULL;`,
        validationRule: {
          expectedNumbers: [{ value: 6 }, { value: 2900, tolerance: 1 }],
          nudge: 'Include both the delayed shipment count (out of 18) and total delayed freight cost ($).',
        },
        solutionSteps: [
          'Exclude SHP-1013 and SHP-1018 (status = "In Transit", delivery_days IS NULL) leaving 18 completed rows.',
          'Count rows where status = "Delayed": 6 shipments (33.3% breach rate).',
          'Sum freight_cost across those 6 delayed rows: $360 + $390 + $680 + $410 + $720 + $340 = $2,900.',
        ],
        referenceAnswer: '6 delayed shipments totaling $2,900 in delayed freight cost (33.3% SLA breach rate).',
      },
      {
        id: 'lab-ops-2',
        labId: 'lab-operations',
        order: 2,
        kind: 'formula',
        title: 'Excel XLOOKUP Hub Region Enrichment',
        prompt:
          'Write an Excel formula in operations_shipments (hub_id in B2) to pull the matching region (Column C) from warehouse_hubs (hub_id in Hubs!$A$2:$A$5, region in Hubs!$C$2:$C$5), returning "Unknown" if missing.',
        hint: 'Use XLOOKUP(lookup_value, lookup_array, return_array, if_not_found) or IFERROR(INDEX(..., MATCH(..., 0)), ...).',
        validationRule: {
          requiredKeywordGroups: [
            ['xlookup', 'index'],
            ['$a$2:$a$5', 'a2:a5'],
            ['$c$2:$c$5', 'c2:c5'],
          ],
          nudge: 'Write a complete XLOOKUP or INDEX/MATCH formula referencing Hubs!$A$2:$A$5 and Hubs!$C$2:$C$5.',
        },
        solutionSteps: [
          'Anchor the lookup array Hubs!$A$2:$A$5 and return array Hubs!$C$2:$C$5 with $ locks.',
          'Provide "Unknown" as the 4th argument of XLOOKUP (or wrap INDEX/MATCH in IFERROR).',
        ],
        referenceAnswer: '=XLOOKUP(B2, Hubs!$A$2:$A$5, Hubs!$C$2:$C$5, "Unknown")',
      },
      {
        id: 'lab-ops-3',
        labId: 'lab-operations',
        order: 3,
        kind: 'formula',
        title: 'Excel SUMIFS Delayed Freight by Hub',
        prompt:
          'Write an Excel SUMIFS formula summing freight_cost ($H$2:$H$21) where hub_id ($B$2:$B$21) equals "HUB-W" AND status ($I$2:$I$21) equals "Delayed". Also state the dollar total for HUB-W.',
        hint: 'Remember SUMIFS puts the sum_range FIRST, and HUB-W has 2 delayed shipments (SHP-1007 and SHP-1015).',
        validationRule: {
          expectedNumbers: [{ value: 1400, tolerance: 1 }],
          requiredKeywordGroups: [['sumifs']],
          nudge: 'Include both your =SUMIFS(...) formula and the dollar result ($680 + $720).',
        },
        solutionSteps: [
          'Formula: =SUMIFS($H$2:$H$21, $B$2:$B$21, "HUB-W", $I$2:$I$21, "Delayed")',
          'Matching rows: SHP-1007 ($680) + SHP-1015 ($720) = $1,400.',
        ],
        referenceAnswer: '=SUMIFS($H$2:$H$21, $B$2:$B$21, "HUB-W", $I$2:$I$21, "Delayed") -> $1,400',
      },
      {
        id: 'lab-ops-4',
        labId: 'lab-operations',
        order: 4,
        kind: 'sql',
        title: 'Normalized Carrier Unit Cost Benchmark',
        prompt:
          'Using the SQL sandbox, normalize carrier casing with LOWER() on completed rows (delivery_days IS NOT NULL). What is SwiftHaul’s cost_per_unit ($/unit) rounded to 2 decimals?',
        hint: 'Group by LOWER(TRIM(carrier)) and compute ROUND(SUM(freight_cost) / SUM(units), 2).',
        starterSql: `SELECT LOWER(TRIM(carrier)) AS carrier_clean,
  ROUND(SUM(freight_cost) / SUM(units), 2) AS cost_per_unit
FROM operations_shipments
WHERE delivery_days IS NOT NULL
GROUP BY LOWER(TRIM(carrier));`,
        validationRule: {
          expectedNumbers: [{ value: 3.64, tolerance: 0.02 }],
          nudge: 'Run the carrier grouping query with LOWER(carrier) and delivery_days IS NOT NULL, then check SwiftHaul cost_per_unit.',
        },
        solutionSteps: [
          'Merge "SwiftHaul" and "swifthaul" using LOWER(carrier), excluding In Transit row SHP-1018.',
          'SwiftHaul completed freight = $2,530 across 695 units -> $3.64/unit.',
        ],
        referenceAnswer: '$3.64 per unit (ApexFreight $3.70, NorthStar $3.66, SwiftHaul $3.64).',
      },
    ],
  },
  {
    id: 'lab-retail',
    moduleIds: ['mod-3', 'mod-4'],
    title: 'Omnichannel Retail SQL & BI Margin Lab',
    domain: 'Retail Sales',
    datasetId: 'ds-retail',
    overview:
      'Join star-schema retail tables in SQL, audit order fallout, compute segment gross margin, and translate revenue logic into DAX measures.',
    businessBrief:
      'The Commercial Retail team wants a verified breakdown of Completed Net Revenue, COGS, Gross Profit, and Customer Segment mix across retail_orders, retail_customers, and retail_products.',
    supportsSqlSandbox: true,
    defaultSqlQuery: `SELECT c.segment,
  COUNT(*) AS completed_orders,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue,
  ROUND(SUM(o.quantity * p.unit_cost), 2) AS total_cogs,
  ROUND(SUM(o.quantity * (p.unit_price * (1 - o.discount_pct) - p.unit_cost)), 2) AS gross_profit
FROM retail_orders o
INNER JOIN retail_customers c ON o.customer_id = c.customer_id
INNER JOIN retail_products p ON o.product_id = p.product_id
WHERE o.status = 'Completed'
GROUP BY c.segment
ORDER BY net_revenue DESC;`,
    exercises: [
      {
        id: 'lab-ret-1',
        labId: 'lab-retail',
        order: 1,
        kind: 'sql',
        title: 'Total Completed Net Revenue & Gross Profit',
        prompt:
          'Join retail_orders and retail_products for status = "Completed" orders. Report total Completed Net Revenue ($) and total Gross Profit ($).',
        hint: 'Net Revenue = quantity * unit_price * (1 - discount_pct). Gross Profit = Net Revenue - (quantity * unit_cost).',
        starterSql: `SELECT ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue,
  ROUND(SUM(o.quantity * (p.unit_price * (1 - o.discount_pct) - p.unit_cost)), 2) AS gross_profit
FROM retail_orders o
INNER JOIN retail_products p ON o.product_id = p.product_id
WHERE o.status = 'Completed';`,
        validationRule: {
          expectedNumbers: [
            { value: 5340, tolerance: 1 },
            { value: 2282, tolerance: 1 },
          ],
          nudge: 'Filter WHERE o.status = "Completed" and report both Net Revenue ($5,340) and Gross Profit ($2,282).',
        },
        solutionSteps: [
          'Join retail_orders o to retail_products p on o.product_id = p.product_id.',
          'Filter o.status = "Completed" (15 orders).',
          'Net Revenue = $5,340; COGS = $3,058; Gross Profit = $2,282 (42.7% margin).',
        ],
        referenceAnswer: 'Net Revenue = $5,340 and Gross Profit = $2,282 (42.73% Gross Margin).',
      },
      {
        id: 'lab-ret-2',
        labId: 'lab-retail',
        order: 2,
        kind: 'sql',
        title: 'Customer Segment Mix & Window Share %',
        prompt:
          'Which customer segment generates the highest Completed Net Revenue, and what is Enterprise’s Gross Profit ($)?',
        hint: 'Join retail_customers c and GROUP BY c.segment WHERE o.status = "Completed".',
        starterSql: `WITH seg AS (
  SELECT c.segment,
    ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_rev,
    ROUND(SUM(o.quantity * (p.unit_price * (1 - o.discount_pct) - p.unit_cost)), 2) AS gross_profit
  FROM retail_orders o
  JOIN retail_customers c ON o.customer_id = c.customer_id
  JOIN retail_products p ON o.product_id = p.product_id
  WHERE o.status = 'Completed'
  GROUP BY c.segment
)
SELECT segment, net_rev, gross_profit,
  ROUND(net_rev * 100.0 / SUM(net_rev) OVER (), 1) AS rev_share_pct
FROM seg
ORDER BY net_rev DESC;`,
        validationRule: {
          expectedNumbers: [{ value: 972, tolerance: 1 }],
          requiredKeywordGroups: [['enterprise']],
          nudge: 'Name the top segment ("Enterprise") and state its Completed Gross Profit ($).',
        },
        solutionSteps: [
          'Enterprise: $2,430 Net Revenue (45.5% share), $972 Gross Profit.',
          'Consumer: $1,578 Net Revenue, $674 Gross Profit.',
          'SMB: $1,332 Net Revenue, $636 Gross Profit.',
        ],
        referenceAnswer: 'Enterprise leads with $2,430 Net Revenue and $972 Gross Profit.',
      },
      {
        id: 'lab-ret-3',
        labId: 'lab-retail',
        order: 3,
        kind: 'formula',
        title: 'DAX Safe Gross Margin & Segment Share',
        prompt:
          'Write a DAX measure for [Gross Margin %] using safe division over [Net Revenue] and [Total COGS], returning 0 if revenue is zero.',
        hint: 'Use DIVIDE(numerator, denominator, alternate_result) instead of the "/" operator.',
        validationRule: {
          requiredKeywordGroups: [
            ['divide'],
            ['net revenue'],
            ['cogs'],
          ],
          nudge: 'Use DIVIDE([Net Revenue] - [Total COGS], [Net Revenue], 0).',
        },
        solutionSteps: [
          'Subtract [Total COGS] from [Net Revenue] in the numerator.',
          'Divide safely with DIVIDE(..., [Net Revenue], 0) so empty filter slices return 0 instead of Infinity.',
        ],
        referenceAnswer: 'Gross Margin % = DIVIDE([Net Revenue] - [Total COGS], [Net Revenue], 0)',
      },
      {
        id: 'lab-ret-4',
        labId: 'lab-retail',
        order: 4,
        kind: 'metric',
        title: 'Order Fallout Rate (Returned + Cancelled)',
        prompt:
          'Across all 18 rows in retail_orders, how many orders were Returned or Cancelled combined, and what is the Fallout Rate % (to 1 decimal place)?',
        hint: 'Count rows where status IN ("Returned", "Cancelled") and divide by 18 total orders.',
        starterSql: `SELECT COUNT(*) AS total_orders,
  SUM(CASE WHEN status IN ('Returned', 'Cancelled') THEN 1 ELSE 0 END) AS fallout_orders,
  ROUND(SUM(CASE WHEN status IN ('Returned', 'Cancelled') THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 1) AS fallout_pct
FROM retail_orders;`,
        validationRule: {
          expectedNumbers: [
            { value: 3 },
            { value: 16.7, tolerance: 0.2, allowPercentRatio: true },
          ],
          nudge: 'Count Returned + Cancelled orders out of 18 total orders and calculate the percentage.',
        },
        solutionSteps: [
          '2 Returned (ORD-503, ORD-511) + 1 Cancelled (ORD-506) = 3 fallout orders.',
          '3 / 18 = 16.7% order fallout rate.',
        ],
        referenceAnswer: '3 fallout orders out of 18 total (16.7% fallout rate).',
      },
    ],
  },
  {
    id: 'lab-banking',
    moduleIds: ['mod-5'],
    title: 'Banking Credit Card Risk & Fraud Lab',
    domain: 'Banking & Credit Cards',
    datasetId: 'ds-banking',
    overview:
      'Audit credit card utilization exposure, delinquent accounts, approved interchange revenue, and cross-border fraud flags.',
    businessBrief:
      'Consumer Card Risk needs a pre-committee brief sizing high-utilization accounts (>= 75% utilization), total Approved interchange revenue, and blocked international spend.',
    supportsSqlSandbox: true,
    defaultSqlQuery: `SELECT a.account_id, a.card_tier, a.credit_limit, a.current_balance,
  ROUND(a.current_balance * 100.0 / a.credit_limit, 1) AS utilization_pct,
  a.delinquency_days
FROM cardholder_accounts a
ORDER BY utilization_pct DESC;`,
    exercises: [
      {
        id: 'lab-bnk-1',
        labId: 'lab-banking',
        order: 1,
        kind: 'sql',
        title: 'Approved Spend & Interchange Fee Revenue',
        prompt:
          'Filter credit_card_transactions to status = "Approved". What is the total Approved spend ($) and total interchange_fee ($)?',
        hint: 'Group or filter WHERE status = "Approved" and sum amount + interchange_fee.',
        starterSql: `SELECT COUNT(*) AS approved_cnt,
  ROUND(SUM(amount), 2) AS approved_spend,
  ROUND(SUM(interchange_fee), 2) AS total_interchange
FROM credit_card_transactions
WHERE status = 'Approved';`,
        validationRule: {
          expectedNumbers: [
            { value: 4665, tolerance: 1 },
            { value: 105.15, tolerance: 0.1 },
          ],
          nudge: 'Sum amount and interchange_fee strictly for status = "Approved" (12 transactions).',
        },
        solutionSteps: [
          '12 Approved transactions total $4,665.00 in settled spend.',
          'Total interchange_fee across Approved transactions = $105.15.',
        ],
        referenceAnswer: '$4,665.00 Approved spend and $105.15 interchange fee revenue.',
      },
      {
        id: 'lab-bnk-2',
        labId: 'lab-banking',
        order: 2,
        kind: 'metric',
        title: 'High-Utilization Delinquency Watchlist',
        prompt:
          'Which account has the highest credit utilization % (current_balance / credit_limit) in cardholder_accounts, what is its utilization %, and how many delinquency_days does it carry?',
        hint: 'Sort cardholder_accounts by current_balance * 100.0 / credit_limit DESC.',
        validationRule: {
          expectedNumbers: [
            { value: 90, tolerance: 0.5, allowPercentRatio: true },
            { value: 62 },
          ],
          requiredKeywordGroups: [['acc-105']],
          nudge: 'Identify account ACC-105, its utilization % (90%), and delinquency_days (62).',
        },
        solutionSteps: [
          'ACC-105 (Standard): $2,700 / $3,000 = 90.0% utilization, 62 days past due.',
          'ACC-103 (Standard): $3,200 / $4,000 = 80.0% utilization, 35 days past due.',
        ],
        referenceAnswer: 'ACC-105 with 90.0% utilization and 62 delinquency days.',
      },
      {
        id: 'lab-bnk-3',
        labId: 'lab-banking',
        order: 3,
        kind: 'sql',
        title: 'Cross-Border Flagged Transaction Exposure',
        prompt:
          'How much total transaction volume ($) was Flagged, and are all Flagged transactions international (is_international = 1)?',
        hint: 'Filter WHERE status = "Flagged" and inspect is_international and SUM(amount).',
        starterSql: `SELECT txn_id, account_id, merchant_category, amount, is_international
FROM credit_card_transactions
WHERE status = 'Flagged';`,
        validationRule: {
          expectedNumbers: [{ value: 2990, tolerance: 1 }],
          requiredKeywordGroups: [['yes', 'all', '100', 'international']],
          nudge: 'Sum amount for Flagged transactions ($890 + $2,100) and confirm whether is_international = 1 on all of them.',
        },
        solutionSteps: [
          'TXN-903 ($890, Electronics, is_international = 1) + TXN-909 ($2,100, Travel, is_international = 1).',
          'Total Flagged exposure = $2,990; Yes, 100% of Flagged transactions are international.',
        ],
        referenceAnswer: '$2,990 total Flagged exposure; Yes, 100% (2 of 2) are international.',
      },
      {
        id: 'lab-bnk-4',
        labId: 'lab-banking',
        order: 4,
        kind: 'sql',
        title: 'Approved Spend by Card Tier (JOIN)',
        prompt:
          'Join credit_card_transactions to cardholder_accounts. How much Approved spend ($) came from Platinum cardholders?',
        hint: 'Join on account_id, filter t.status = "Approved", and group by a.card_tier.',
        starterSql: `SELECT a.card_tier,
  COUNT(*) AS approved_txns,
  ROUND(SUM(t.amount), 2) AS approved_spend
FROM credit_card_transactions t
INNER JOIN cardholder_accounts a ON t.account_id = a.account_id
WHERE t.status = 'Approved'
GROUP BY a.card_tier
ORDER BY approved_spend DESC;`,
        validationRule: {
          expectedNumbers: [{ value: 2615, tolerance: 1 }],
          nudge: 'Join transactions to cardholder_accounts on account_id with status = "Approved" and check Platinum spend.',
        },
        solutionSteps: [
          'Platinum: 4 approved transactions totaling $2,615 ($1,250 + $210 + $175 + $980).',
          'Gold: $1,570 | Standard: $480.',
        ],
        referenceAnswer: '$2,615 Approved spend from Platinum cardholders (56.1% of approved volume).',
      },
    ],
  },
  {
    id: 'lab-hr',
    moduleIds: ['mod-6'],
    title: 'HR Attrition, Payroll & SQL Debugging Lab',
    domain: 'Human Resources',
    datasetId: 'ds-hr',
    overview:
      'Investigate overtime-driven employee attrition, audit active payroll vs. department budgets using CTEs, and compute window salary ranks.',
    businessBrief:
      'People Analytics & Finance are preparing next quarter’s retention and hiring plan. Validate turnover cohorts, department budget headroom, and salary distribution.',
    supportsSqlSandbox: true,
    defaultSqlQuery: `WITH active_dept AS (
  SELECT department,
    COUNT(*) AS active_headcount,
    SUM(annual_salary) AS active_payroll
  FROM hr_employees
  WHERE attrition = 'No'
  GROUP BY department
)
SELECT b.department,
  a.active_headcount,
  b.target_headcount,
  a.active_payroll,
  b.annual_payroll_budget,
  b.annual_payroll_budget - a.active_payroll AS budget_headroom
FROM hr_department_budgets b
LEFT JOIN active_dept a ON b.department = a.department
ORDER BY budget_headroom ASC;`,
    exercises: [
      {
        id: 'lab-hr-1',
        labId: 'lab-hr',
        order: 1,
        kind: 'metric',
        title: 'Overall vs. Overtime Attrition Rate',
        prompt:
          'Across hr_employees (16 employees), what is the overall attrition rate (%) and what is the attrition rate (%) specifically among employees with overtime = "Yes"?',
        hint: 'Group by overtime and compute SUM(CASE WHEN attrition="Yes" THEN 1 ELSE 0 END) * 100.0 / COUNT(*).',
        starterSql: `SELECT overtime,
  COUNT(*) AS headcount,
  SUM(CASE WHEN attrition = 'Yes' THEN 1 ELSE 0 END) AS departures,
  ROUND(SUM(CASE WHEN attrition = 'Yes' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 1) AS attrition_pct
FROM hr_employees
GROUP BY overtime;`,
        validationRule: {
          expectedNumbers: [
            { value: 31.25, tolerance: 0.3, allowPercentRatio: true },
            { value: 83.3, tolerance: 0.3, allowPercentRatio: true },
          ],
          nudge: 'Report both overall attrition (5/16 = 31.25%) and overtime="Yes" attrition (5/6 = 83.3%).',
        },
        solutionSteps: [
          'Overall: 5 departed out of 16 = 31.25%.',
          'Overtime = "Yes": 5 departed out of 6 = 83.3% (vs. 0.0% among 10 non-overtime staff).',
        ],
        referenceAnswer: '31.25% overall attrition; 83.3% attrition among overtime = "Yes" workers.',
      },
      {
        id: 'lab-hr-2',
        labId: 'lab-hr',
        order: 2,
        kind: 'sql',
        title: 'Active Payroll Budget Headroom (CTE + JOIN)',
        prompt:
          'Using a CTE for active employees (attrition = "No") joined to hr_department_budgets, which department has the tightest remaining budget headroom ($), and how much headroom remains?',
        hint: 'Headroom = annual_payroll_budget - active_payroll (only counting attrition = "No").',
        validationRule: {
          expectedNumbers: [{ value: 24000, tolerance: 10 }],
          requiredKeywordGroups: [['finance']],
          nudge: 'Identify the department with the smallest (annual_payroll_budget - active_payroll) and give the dollar headroom.',
        },
        solutionSteps: [
          'Finance: $290,000 budget - $266,000 active payroll = $24,000 headroom.',
          'Engineering: $62,000 headroom | Sales: $178,000 | Operations: $224,000.',
        ],
        referenceAnswer: 'Finance has the tightest headroom at $24,000.',
      },
      {
        id: 'lab-hr-3',
        labId: 'lab-hr',
        order: 3,
        kind: 'sql',
        title: 'Window Function: Top Earner Share of Department Pay',
        prompt:
          'Among active employees (attrition = "No"), what percentage (%) of Engineering active payroll does the highest-paid Engineer (Tessa Morales, $142,000) represent?',
        hint: 'Use ROUND(annual_salary * 100.0 / SUM(annual_salary) OVER (PARTITION BY department), 1).',
        starterSql: `SELECT emp_id, full_name, department, annual_salary,
  DENSE_RANK() OVER (PARTITION BY department ORDER BY annual_salary DESC) AS dept_rank,
  ROUND(annual_salary * 100.0 / SUM(annual_salary) OVER (PARTITION BY department), 1) AS pct_of_dept_pay
FROM hr_employees
WHERE attrition = 'No'
ORDER BY department, dept_rank;`,
        validationRule: {
          expectedNumbers: [{ value: 24.1, tolerance: 0.2, allowPercentRatio: true }],
          nudge: 'Divide Tessa Morales’s $142,000 salary by total active Engineering payroll ($588,000).',
        },
        solutionSteps: [
          'Active Engineering payroll = $142,000 + $138,000 + $112,000 + $108,000 + $88,000 = $588,000.',
          '$142,000 / $588,000 = 24.1%.',
        ],
        referenceAnswer: '24.1% of active Engineering payroll ($142,000 / $588,000).',
      },
      {
        id: 'lab-hr-4',
        labId: 'lab-hr',
        order: 4,
        kind: 'metric',
        title: 'Interview Case Sizing: Retention Cost Savings',
        prompt:
          'If reducing overtime cuts annual departures by 3 employees and each replacement hire costs $18,000 in recruiting and ramp loss, what are the annual replacement savings ($)?',
        hint: 'Multiply prevented departures by replacement cost per hire.',
        validationRule: {
          expectedNumbers: [{ value: 54000, tolerance: 1 }],
          nudge: 'Multiply 3 prevented departures × $18,000 replacement cost.',
        },
        solutionSteps: [
          '3 prevented departures × $18,000 = $54,000 annual recruiting and onboarding savings.',
        ],
        referenceAnswer: '$54,000 annual replacement cost savings.',
      },
    ],
  },
  {
    id: 'lab-python',
    moduleIds: ['mod-python'],
    title: 'Python & pandas Data Wrangling Lab',
    domain: 'Retail Sales',
    datasetId: 'ds-retail',
    overview:
      'Practice cleaning text columns, merging relational CSV tables, deriving Net Revenue/Profit metrics, and summarizing DataFrames in the Constrained Python & pandas Simulator.',
    businessBrief:
      'Replicate the Retail margin pipeline using pandas DataFrames instead of SQL—validating that your Python script reconciles 1:1 with Commercial Retail ($5,340 Completed Net Revenue). Note: Executes in the browser-local Constrained Python & pandas Simulator.',
    supportsSqlSandbox: true,
    supportsPythonSimulator: true,
    defaultSqlQuery: `SELECT p.category,
  COUNT(*) AS completed_orders,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_orders o
JOIN retail_products p ON o.product_id = p.product_id
WHERE o.status = 'Completed'
GROUP BY p.category
ORDER BY net_revenue DESC;`,
    defaultPythonCode: `import pandas as pd

orders = pd.read_csv('retail_orders.csv')
products = pd.read_csv('retail_products.csv')
customers = pd.read_csv('retail_customers.csv')

merged = orders.merge(products, on='product_id', how='inner').merge(customers, on='customer_id', how='inner')
comp = merged[merged['status'] == 'Completed'].copy()
comp['net_rev'] = comp['quantity'] * comp['unit_price'] * (1 - comp['discount_pct'])
comp['gross_profit'] = comp['net_rev'] - (comp['quantity'] * comp['unit_cost'])

summary = comp.groupby('category').agg({'net_rev': 'sum', 'gross_profit': 'sum'}).reset_index()
summary.sort_values('net_rev', ascending=False)`,
    exercises: [
      {
        id: 'lab-py-1',
        labId: 'lab-python',
        order: 1,
        kind: 'python',
        title: 'Channel Net Revenue Aggregation (pandas groupby)',
        prompt:
          'Using the Python Simulator on retail_orders.csv + retail_products.csv (status == "Completed"), group Net Revenue by `channel`. What is Web’s Completed Net Revenue ($) and how many Completed orders came from Web?',
        hint: 'Merge retail_orders and retail_products, filter status == "Completed", compute net_rev, then groupby("channel").agg({"net_rev": "sum", "order_id": "count"}).',
        starterPython: `import pandas as pd
orders = pd.read_csv('retail_orders.csv')
products = pd.read_csv('retail_products.csv')
m = orders.merge(products, on='product_id', how='inner')
comp = m[m['status'] == 'Completed'].copy()
comp['net_rev'] = comp['quantity'] * comp['unit_price'] * (1 - comp['discount_pct'])
comp.groupby('channel').agg({'net_rev': 'sum', 'order_id': 'count'}).reset_index()`,
        validationRule: {
          expectedNumbers: [{ value: 2172, tolerance: 1 }, { value: 8 }],
          requiredKeywordGroups: [['web']],
          nudge: 'State Web Completed Net Revenue ($2,172) and its Completed order count (8).',
        },
        solutionSteps: [
          'Merge orders with products on product_id and filter status == "Completed".',
          'Compute net_rev = quantity * unit_price * (1 - discount_pct).',
          'Group by channel: Web = $2,172 (8 orders), In-Store = $1,830 (4 orders), Mobile App = $1,338 (3 orders).',
        ],
        referenceAnswer: 'Web leads with $2,172 Net Revenue across 8 Completed orders.',
      },
      {
        id: 'lab-py-2',
        labId: 'lab-python',
        order: 2,
        kind: 'python',
        title: 'Product Category Gross Profit & Margin',
        prompt:
          'In the same Completed Retail pipeline, which product `category` generates the highest Gross Profit ($), and what is its Gross Profit ($)?',
        hint: 'Check the default Python script output or group gross_profit by category.',
        starterPython: `import pandas as pd
orders = pd.read_csv('retail_orders.csv')
products = pd.read_csv('retail_products.csv')
m = orders.merge(products, on='product_id', how='inner')
comp = m[m['status'] == 'Completed'].copy()
comp['net_rev'] = comp['quantity'] * comp['unit_price'] * (1 - comp['discount_pct'])
comp['gross_profit'] = comp['net_rev'] - (comp['quantity'] * comp['unit_cost'])
comp.groupby('category')['gross_profit'].sum().reset_index().sort_values('gross_profit', ascending=False)`,
        validationRule: {
          expectedNumbers: [{ value: 900, tolerance: 1 }],
          requiredKeywordGroups: [['hardware']],
          nudge: 'Identify the top category by Gross Profit ("Hardware") and its Gross Profit ($900).',
        },
        solutionSteps: [
          'Hardware: $2,330 net_rev, $900 gross_profit.',
          'Accessories: $1,728 net_rev, $864 gross_profit.',
          'Audio: $1,152 net_rev, $448 gross_profit; Workspace: $130 net_rev, $70 gross_profit.',
        ],
        referenceAnswer: 'Hardware leads with $900 Gross Profit ($2,330 Net Revenue).',
      },
      {
        id: 'lab-py-3',
        labId: 'lab-python',
        order: 3,
        kind: 'python',
        title: 'Cross-Dataset Cleaning: Carrier Normalization',
        prompt:
          'Using pandas in the simulator on `operations_shipments.csv`, normalize `carrier` with `.str.strip().str.lower()` on completed rows (`delivery_days.notna()`). How many completed rows belong to `apexfreight` and what is its total freight_cost ($)?',
        hint: 'Filter df[df["delivery_days"].notna()], create carrier_clean = df["carrier"].str.strip().str.lower(), then groupby("carrier_clean").',
        starterPython: `import pandas as pd
df = pd.read_csv('operations_shipments.csv')
comp = df[df['delivery_days'].notna()].copy()
comp['carrier_clean'] = comp['carrier'].str.strip().str.lower()
comp.groupby('carrier_clean').agg({'shipment_id': 'count', 'freight_cost': 'sum'}).reset_index()`,
        validationRule: {
          expectedNumbers: [{ value: 8 }, { value: 3755, tolerance: 1 }],
          requiredKeywordGroups: [['apexfreight']],
          nudge: 'Normalize carrier with .str.strip().str.lower() on non-null delivery_days rows and report apexfreight count (8) and freight_cost ($3,755).',
        },
        solutionSteps: [
          'Exclude 2 In Transit rows leaving 18 completed shipments.',
          'Normalize "ApexFreight" + "apexfreight" -> apexfreight: 8 shipments, $3,755 freight_cost.',
        ],
        referenceAnswer: 'apexfreight has 8 completed shipments totaling $3,755 freight_cost.',
      },
      {
        id: 'lab-py-4',
        labId: 'lab-python',
        order: 4,
        kind: 'python',
        title: 'Percentile Outlier Check with NumPy',
        prompt:
          'Load `operations_shipments.csv` in the Python simulator and run `np.percentile(df["freight_cost"], 75)`. What is the 75th percentile freight cost ($)?',
        hint: 'Call np.percentile(df["freight_cost"], 75) on all 20 shipment rows.',
        starterPython: `import pandas as pd
import numpy as np
df = pd.read_csv('operations_shipments.csv')
print(np.percentile(df['freight_cost'], 75))`,
        validationRule: {
          expectedNumbers: [{ value: 517.5, tolerance: 0.5 }],
          nudge: 'Run np.percentile(df["freight_cost"], 75) in the Python simulator (expected ~517.5).',
        },
        solutionSteps: [
          'Sorted 20 freight costs place the 75th percentile (linear interpolation) at $517.50.',
        ],
        referenceAnswer: '$517.50 (75% of shipments cost <= $517.50).',
      },
    ],
  },
  {
    id: 'lab-statistics',
    moduleIds: ['mod-stats'],
    title: 'Statistics, Skewness & Uncertainty Lab',
    domain: 'Banking & Credit Cards',
    datasetId: 'ds-banking',
    overview:
      'Analyze skewed card spend distributions, calculate mean vs. median gaps, verify sample variability, and frame justified vs. non-causal business conclusions.',
    businessBrief:
      'Risk and Product teams need statistically grounded benchmarks on transaction size and utilization before setting velocity thresholds. Practice separating small-sample signals from causal overclaims.',
    supportsSqlSandbox: true,
    supportsPythonSimulator: true,
    defaultSqlQuery: `SELECT status,
  COUNT(*) AS txn_count,
  ROUND(AVG(amount), 2) AS mean_amount,
  MIN(amount) AS min_amount,
  MAX(amount) AS max_amount
FROM credit_card_transactions
GROUP BY status
ORDER BY mean_amount DESC;`,
    defaultPythonCode: `import pandas as pd
import numpy as np

txns = pd.read_csv('credit_card_transactions.csv')
print("All transactions mean:", np.mean(txns['amount']))
print("All transactions median:", np.median(txns['amount']))
txns['amount'].describe()`,
    exercises: [
      {
        id: 'lab-st-1',
        labId: 'lab-statistics',
        order: 1,
        kind: 'statistics',
        title: 'Mean vs. Median Skewness Check',
        prompt:
          'Using the Python Simulator on `credit_card_transactions.csv`, compute the mean ($) and median ($) of `amount` across all 16 transactions. Explain in 1 short sentence why they differ.',
        hint: 'Use np.mean(txns["amount"]) and np.median(txns["amount"]) or txns["amount"].describe().',
        starterPython: `import pandas as pd
import numpy as np
txns = pd.read_csv('credit_card_transactions.csv')
print(np.mean(txns['amount']))
print(np.median(txns['amount']))`,
        validationRule: {
          expectedNumbers: [
            { value: 613.44, tolerance: 0.5 },
            { value: 420, tolerance: 1 },
          ],
          requiredKeywordGroups: [['skew', 'outlier', 'high', 'travel', 'tail', 'right']],
          nudge: 'Include both mean ($613.44) and median ($420) plus why high outliers pull the mean up (right skew).',
        },
        solutionSteps: [
          'Mean = $9,815 / 16 = $613.44.',
          'Median = average of 8th ($320) and 9th ($520) sorted values = $420.00.',
          'Right-skewed high travel/electronics values ($1,250, $1,420, $2,100) pull the mean 46% above the median.',
        ],
        referenceAnswer: 'Mean = $613.44, Median = $420.00; high-value travel/electronics outliers create strong right skew.',
      },
      {
        id: 'lab-st-2',
        labId: 'lab-statistics',
        order: 2,
        kind: 'statistics',
        title: 'Approved Spend Typical vs. Mean Benchmark',
        prompt:
          'Filter `credit_card_transactions.csv` to `status == "Approved"` (12 rows). What are the Approved mean ($) and median ($) transaction amounts?',
        hint: 'Filter app = txns[txns["status"] == "Approved"] and run np.mean(app["amount"]) and np.median(app["amount"]).',
        starterPython: `import pandas as pd
import numpy as np
txns = pd.read_csv('credit_card_transactions.csv')
app = txns[txns['status'] == 'Approved']
print(np.mean(app['amount']))
print(np.median(app['amount']))`,
        validationRule: {
          expectedNumbers: [
            { value: 388.75, tolerance: 0.5 },
            { value: 195, tolerance: 1 },
          ],
          nudge: 'Filter to status == "Approved" and report both mean ($388.75) and median ($195).',
        },
        solutionSteps: [
          'Approved spend = $4,665 across 12 transactions -> Mean = $388.75.',
          'Middle two sorted Approved values ($180 and $210) average to Median = $195.00.',
        ],
        referenceAnswer: 'Approved Mean = $388.75; Approved Median = $195.00.',
      },
      {
        id: 'lab-st-3',
        labId: 'lab-statistics',
        order: 3,
        kind: 'statistics',
        title: 'IQR vs. Mean ± SD on Skewed Data',
        prompt:
          'Inspect `txns["amount"].describe()` in the simulator. What is the Interquartile Range (IQR = 75% minus 25%) for all 16 transaction amounts ($)?',
        hint: 'Run txns["amount"].describe() and subtract the 25% quartile ($167.50) from the 75% quartile ($912.50).',
        starterPython: `import pandas as pd
txns = pd.read_csv('credit_card_transactions.csv')
txns['amount'].describe()`,
        validationRule: {
          expectedNumbers: [{ value: 745, tolerance: 1 }],
          nudge: 'Compute Q3 (912.5) minus Q1 (167.5) from txns["amount"].describe().',
        },
        solutionSteps: [
          'Q3 (75%) = $912.50, Q1 (25%) = $167.50.',
          'IQR = $912.50 - $167.50 = $745.00.',
        ],
        referenceAnswer: '$745.00 IQR ($912.50 Q3 minus $167.50 Q1).',
      },
      {
        id: 'lab-st-4',
        labId: 'lab-statistics',
        order: 4,
        kind: 'statistics',
        title: 'Observational Caution & Causal Framing',
        prompt:
          'In `credit_card_transactions`, 100% of Flagged rows (2 of 2) have `is_international = 1`. Why would it be statistically flawed to claim "being international causes fraud" and block all cross-border card swipes?',
        hint: 'Reference small sample size (n=2 flagged), legitimate Approved international spend ($2,230), and confounding/false-positive risk.',
        validationRule: {
          requiredKeywordGroups: [
            ['small', 'sample', 'only 2', 'n=2', 'n = 2'],
            ['approved', 'false positive', 'legitimate', 'confound', 'caus'],
          ],
          nudge: 'Address both the tiny observational sample (n=2 flagged) and false-positive/confounding impact on legitimate Approved international transactions.',
        },
        solutionSteps: [
          'Only 2 transactions were Flagged (tiny observational sample, not a causal proof).',
          '2 legitimate Platinum Travel transactions ($1,250 + $980 = $2,230) were Approved internationally; blanket blocking harms high-value customers.',
        ],
        referenceAnswer: 'Observational correlation on n=2 flagged rows does not prove causation; blocking all international swipes creates costly false positives against $2,230 in legitimate Platinum travel spend.',
      },
    ],
  },
  {
    id: 'lab-ai-bugs',
    moduleIds: ['mod-ai'],
    title: 'AI Audit Lab: Spot & Fix the AI Bug',
    domain: 'Retail Sales',
    datasetId: 'ds-retail',
    overview:
      'Audit 3 realistic AI-generated analytical artifacts (SQL query, Excel formulas, Power BI DAX measure) containing hidden correctness bugs, fix them cleanly, and reconcile against the embedded Commercial Retail dataset.',
    businessBrief:
      'An AI coding assistant drafted three deliverables for the Commercial Retail reporting pack (`retail_orders`, `retail_products`, `retail_customers`). Each artifact runs or parses cleanly at first glance—but contains hidden grain, filter, or formula bugs that silently distort net revenue and margin KPIs. Inspect each bug scenario, test SQL fixes live in the sandbox, and submit your verified correction.',
    supportsSqlSandbox: true,
    defaultSqlQuery: `-- Buggy AI Draft: run to observe inflated category net revenue ($5,460 Hardware, $10,758 total)
SELECT p.category,
  COUNT(*) AS dataset_rows,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_products p
INNER JOIN retail_orders o ON p.product_id = o.product_id
INNER JOIN retail_products p2 ON p.category = p2.category
GROUP BY p.category
ORDER BY net_revenue DESC;`,
    exercises: [
      {
        id: 'lab-ai-1',
        labId: 'lab-ai-bugs',
        order: 1,
        kind: 'ai-bug',
        title: 'Spot & Fix the AI Bug #1: SQL Join Fan-Out & Missing Status Filter',
        prompt:
          'Load the buggy AI SQL into the sandbox and run it. Diagnose WHY the `p2` self-join creates fan-out and why `Returned`/`Cancelled` orders must be excluded, run your corrected SQL in the sandbox to reconcile to the completed-order total, and report: (1) both bugs you fixed, (2) verified Hardware `Completed` net revenue ($), and (3) verified total `Completed` net revenue ($).',
        hint: 'Check why joining `retail_products p2 ON p.category = p2.category` multiplies every Hardware and Accessories order line by 2 (2 SKUs per category), and verify `WHERE o.status = "Completed"` excludes the 2 `Returned` and 1 `Cancelled` orders.',
        starterSql: `SELECT p.category,
  COUNT(*) AS dataset_rows,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_products p
INNER JOIN retail_orders o ON p.product_id = o.product_id
INNER JOIN retail_products p2 ON p.category = p2.category
GROUP BY p.category
ORDER BY net_revenue DESC;`,
        aiBugScenario: {
          aiToolType: 'SQL',
          businessScenario:
            'Commercial Retail leadership requested `Completed` net revenue by product category from the Omnichannel Retail dataset (`retail_orders` + `retail_products`).',
          datasetGrain:
            '`retail_orders`: 1 dataset row = 1 single-SKU order / order line (`order_id`, 18 rows: 15 `Completed`, 2 `Returned`, 1 `Cancelled`) | `retail_products`: 1 dataset row = 1 product/SKU (`product_id`, 6 SKUs).',
          aiAssistantPrompt:
            '"Write SQL to show order count and total net revenue by product category from retail_orders and retail_products."',
          buggyArtifactLabel: 'Buggy AI-Generated SQL',
          buggyArtifactCode: `SELECT p.category,
  COUNT(*) AS dataset_rows,
  ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) AS net_revenue
FROM retail_products p
INNER JOIN retail_orders o ON p.product_id = o.product_id
INNER JOIN retail_products p2 ON p.category = p2.category
GROUP BY p.category
ORDER BY net_revenue DESC;`,
          observedSymptom:
            'Hardware shows 14 rows and $5,460 net revenue (total across all categories = $10,758), which is more than double the verified completed-order net revenue ($5,340).',
          sampleContext:
            'Hardware and Accessories each contain 2 distinct SKUs in `retail_products`; `retail_orders` includes `Returned` ($520) and `Cancelled` ($320) orders alongside `Completed` ($5,340).',
          requiredLearnerOutput:
            'Identify both bugs (p2 category self-join fan-out + missing Completed status filter), provide the corrected SQL approach, and state Hardware ($2,330) and Total Completed net revenue ($5,340).',
          expectedConcepts: [
            'Why `p.category = p2.category` creates a many-to-many join fan-out (2x duplication on 2-SKU categories)',
            'Why `Returned` and `Cancelled` orders must be excluded via `WHERE o.status = \'Completed\'`',
            'Reconciling grouped output back to the single-table completed-order total ($5,340 across 15 orders)',
          ],
          verificationMethod:
            'Run `SELECT COUNT(*), ROUND(SUM(o.quantity * p.unit_price * (1 - o.discount_pct)), 2) FROM retail_orders o JOIN retail_products p ON o.product_id = p.product_id WHERE o.status = \'Completed\'` and confirm 15 orders and $5,340.00 match the sum of category rows.',
          businessImpact:
            'Shipping the $10,758 figure overstates realized retail net revenue by +101% ($5,418 phantom revenue), corrupting category budgets and inventory replenishment.',
        },
        validationRule: {
          expectedNumbers: [
            { value: 2330, tolerance: 1 },
            { value: 5340, tolerance: 1 },
          ],
          requiredKeywordGroups: [
            ['fan-out', 'fan out', 'self-join', 'self join', 'p2', 'category', 'duplicate', 'multiply'],
            ['completed', 'status'],
          ],
          nudge:
            'State both bugs (why the p2 category self-join causes fan-out + why Returned/Cancelled must be excluded with WHERE o.status = "Completed") AND report Hardware ($2,330) and Total Completed net revenue ($5,340).',
        },
        solutionSteps: [
          'Bug 1 (Join Fan-Out): Joining `retail_products p2 ON p.category = p2.category` joins on non-unique `category` instead of unique `product_id`, multiplying every Hardware and Accessories order line by 2x (since each has 2 SKUs).',
          'Bug 2 (Status Leakage): Omitting `WHERE o.status = \'Completed\'` leaks 2 `Returned` orders ($520) and 1 `Cancelled` order ($320) into realized net revenue.',
          'Tie-Out Reconciliation: Removing `p2` and filtering `WHERE o.status = \'Completed\'` produces 15 Completed orders summing to exact $5,340.00 (Hardware $2,330 [6 orders], Accessories $1,728 [5], Audio $1,152 [2], Workspace $130 [2]).',
        ],
        referenceAnswer:
          'Bugs: (1) Removed redundant self-join `p2 ON p.category = p2.category` which caused 2x join fan-out across 2-SKU categories; (2) Added `WHERE o.status = "Completed"` to exclude Returned and Cancelled orders. Reconciled to completed-order total: Hardware = $2,330; Total Completed net revenue = $5,340.',
      },
      {
        id: 'lab-ai-2',
        labId: 'lab-ai-bugs',
        order: 2,
        kind: 'ai-bug',
        title: 'Spot & Fix the AI Bug #2: Brittle AI Excel Lookup & Margin Formulas',
        prompt:
          'Inspect the two AI-generated Excel formulas for the Retail workbook below. Explain why omitted exact-match mode is dangerous, why an unlocked range shifts when dragged down, and why `IFERROR` (or an explicit zero-denominator guard) is required—then write the corrected Excel 365 formulas.',
        hint: 'Check the omitted 4th match argument in `VLOOKUP`, the missing `$` absolute locks on `Products!A2:E7`, and what happens if discounted net price `E2 * (1 - F2)` equals 0 or price is missing.',
        aiBugScenario: {
          aiToolType: 'Excel',
          businessScenario:
            'A retail pricing workbook pulls SKU `unit_price` into `retail_orders` (Column E) from the `Products` tab (`A2:E7`, 6 SKUs) and computes order-line Gross Margin % in Column H.',
          datasetGrain:
            '`retail_orders` sheet: 1 row = 1 single-SKU order (`C2:C19` = `product_id`, `F2:F19` = `discount_pct`, `G2:G19` = `unit_cost`) | `Products` sheet: 1 row = 1 product/SKU (`$A$2:$A$7` = `product_id`, `$D$2:$D$7` = `unit_price`).',
          aiAssistantPrompt:
            '"Give me an Excel formula to pull unit_price from Products!A2:E7 (column 4) by product_id in C2, and compute Gross Margin % using unit_price (E2), discount_pct (F2), and unit_cost (G2)."',
          buggyArtifactLabel: 'Buggy AI-Generated Excel Formulas',
          buggyArtifactCode: `Unit Price Lookup (Col E): =VLOOKUP(C2, Products!A2:E7, 4)
Gross Margin % (Col H):    =(E2 * (1 - F2) - G2) / (E2 * (1 - F2))`,
          observedSymptom:
            'Works on Row 2 only. Dragging down to Row 3+ shifts `Products!A2:E7` downward causing `#N/A` errors, unsorted SKUs trigger wrong approximate-match prices, and 100%-discounted promo lines or missing prices throw `#DIV/0!`.',
          sampleContext:
            'Products lookup table has 6 SKUs in `Products!$A$2:$E$7` (`PRD-A` .. `PRD-F`, `unit_price` in column D).',
          requiredLearnerOutput:
            'Explain exact-match risk, unlocked-range drift, and division-by-zero / IFERROR protection, plus provide corrected Excel formulas.',
          expectedConcepts: [
            'Why omitting `FALSE`/`0` in `VLOOKUP` triggers dangerous approximate matches on unsorted SKU codes',
            'Why unlocked `Products!A2:E7` shifts downward (`A3:E8`) when dragged across rows unless locked with `$`',
            'Why `IFERROR` (or zero-denominator check) is needed to prevent `#DIV/0!` errors',
          ],
          verificationMethod:
            'Drag both formulas from Row 2 to Row 19, inspect the bottom cell to confirm `Products!$A$2:$A$7` did not shift, test on `ORD-504` (`PRD-D`, 15% discount -> 35.3% margin), and test with a dummy missing SKU (`"PRD-Z"`) and `discount_pct = 1.0`.',
          businessImpact:
            'Approximate lookups assign wrong SKU prices silently (corrupting invoice totals and margin reports), while unguarded `#N/A` and `#DIV/0!` cells break downstream `SUM`/`AVERAGE` executive KPI cards.',
        },
        validationRule: {
          requiredKeywordGroups: [
            ['xlookup', 'false', ', 0', ',0', 'exact'],
            ['$', 'lock', 'anchor', 'absolute'],
            ['iferror', 'div/0', 'divide by zero', 'division by zero', 'zero'],
          ],
          nudge:
            'Explain exact-match mode (XLOOKUP or FALSE/0), $ absolute range locks, and IFERROR zero-division protection, and write the corrected formulas.',
        },
        solutionSteps: [
          'Bug 1 (Approximate Match Risk): Omitting `FALSE`/`0` in `VLOOKUP` uses approximate match (assuming ascending sorted IDs), which silently returns the nearest lower SKU price instead of flagging a missing key.',
          'Bug 2 (Unlocked Range Drift): Without `$` locks, dragging `Products!A2:E7` down to Row 10 shifts the array to `Products!A10:E15`, missing top SKUs and returning `#N/A`.',
          'Bug 3 (Unguarded Division): Raw `/ (E2 * (1 - F2))` crashes with `#DIV/0!` on 100%-discounted promos or blank prices; wrapping in `IFERROR` keeps summary sheets clean.',
          'Fix: `=XLOOKUP(C2, Products!$A$2:$A$7, Products!$D$2:$D$7, "Missing SKU")` and `=IFERROR((E2*(1-F2)-G2)/(E2*(1-F2)), "")`.',
        ],
        referenceAnswer:
          'Fixes: Enforce exact match (XLOOKUP defaults to exact match; VLOOKUP requires FALSE/0), lock lookup ranges with `$` so dragging does not shift rows, and wrap division in IFERROR -> =XLOOKUP(C2, Products!$A$2:$A$7, Products!$D$2:$D$7, "Missing SKU") and =IFERROR((E2 * (1 - F2) - G2) / (E2 * (1 - F2)), "").',
      },
      {
        id: 'lab-ai-3',
        labId: 'lab-ai-bugs',
        order: 3,
        kind: 'ai-bug',
        title: 'Spot & Fix the AI Bug #3: Power BI DAX Filter Context Wipeout',
        prompt:
          'Inspect the AI-generated Power BI DAX measure below. Explain: (1) why `ALL(retail_orders)` strips valid report filters (`Segment`, `Region`, `Date`, `Channel`), (2) why the denominator must reuse `[Completed Net Revenue]`, (3) why `ALLSELECTED` is appropriate for category share, and (4) why `DIVIDE` is safer than `/`, then write the corrected DAX measure.',
        hint: 'Replace `ALL(retail_orders)` with `ALLSELECTED(retail_products[category])`, reuse `[Completed Net Revenue]` in the denominator so `status = "Completed"` applies cleanly, and wrap with `DIVIDE(..., 0)`.',
        aiBugScenario: {
          aiToolType: 'Power BI DAX',
          businessScenario:
            'The Commercial Retail Power BI report displays Category Share % in a Matrix visual alongside `Segment`, `Region`, `Date`, and `Channel` report slicers.',
          datasetGrain:
            'Star schema (1:* single direction): `retail_products[product_id]` -> `retail_orders[product_id]`; `retail_customers[customer_id]` -> `retail_orders[customer_id]`. Base measure `[Completed Net Revenue]` already filters `retail_orders[status] = "Completed"`.',
          aiAssistantPrompt:
            '"Write a Power BI DAX measure for Category Share % that respects report Segment, Region, Channel, and Date slicers and includes only Completed orders."',
          buggyArtifactLabel: 'Buggy AI-Generated DAX Measure',
          buggyArtifactCode: `Category Share % =
[Completed Net Revenue] /
CALCULATE(
    SUMX(
        retail_orders,
        retail_orders[quantity] * RELATED(retail_products[unit_price]) * (1 - retail_orders[discount_pct])
    ),
    ALL(retail_orders)
)`,
          observedSymptom:
            'When a stakeholder slices `Segment = "Enterprise"` ($2,430 Completed net revenue), Hardware ($1,380) reports `22.3%` instead of `56.8%`, Category Shares do not sum to 100%, `Returned`/`Cancelled` orders leak into the denominator ($6,180), and zero-revenue periods show Infinity.',
          sampleContext:
            'Unfiltered `Completed` net revenue = `$5,340` (`Hardware` `$2,330`); All-status net revenue = `$6,180`; `Enterprise` `Completed` net revenue = `$2,430` (`Hardware` `$1,380`).',
          requiredLearnerOutput:
            'Explain all 4 DAX concepts (`ALL(retail_orders)` slicer wipeout, reusing `[Completed Net Revenue]`, `ALLSELECTED` for category share, and `DIVIDE` zero-safety) and provide the corrected DAX measure.',
          expectedConcepts: [
            '`ALL(retail_orders)` removes valid report filters (Segment, Region, Date, Channel, Customer type)',
            'Reusing `[Completed Net Revenue]` keeps `status = "Completed"` consistent in numerator and denominator',
            '`ALLSELECTED(retail_products[category])` clears only category inside the visual while preserving active slicers',
            '`DIVIDE()` handles zero/blank denominators safely without Infinity errors',
          ],
          verificationMethod:
            'In a Matrix by `retail_products[category]`, verify Grand Total = `100.0%` both unfiltered (Hardware = `43.6%`) AND with `Segment = "Enterprise"` selected (Hardware = `56.8%`, Total = `100.0%`).',
          businessImpact:
            'Executives filtering by Enterprise or a regional campaign see severely understated category shares (22.3% vs 56.8%) that fail to sum to 100%, leading to misallocated marketing and merchandising spend.',
        },
        validationRule: {
          requiredKeywordGroups: [
            ['allselected', 'removefilters', 'slicer'],
            ['completed', '[completed net revenue]'],
            ['divide'],
          ],
          nudge:
            'Explain why ALL(retail_orders) removes Segment/Region/Date/Channel slicers, why the denominator must reuse [Completed Net Revenue], why ALLSELECTED fits category share, and why DIVIDE is safer than /, then write the fixed DAX.',
        },
        solutionSteps: [
          'Bug 1 (`ALL(retail_orders)` Slicer Wipeout): Removing all filters on the fact table strips valid report slicers (`Segment`, `Region`, `Date`, `Channel`, `Customer type`).',
          'Bug 2 (Denominator Status Leakage): Rewriting `SUMX(retail_orders, ...)` instead of reusing `[Completed Net Revenue]` omits `status = "Completed"`, inflating the denominator from $5,340 to $6,180 with `Returned` and `Cancelled` orders.',
          'Bug 3 (Why `ALLSELECTED`): `ALLSELECTED(retail_products[category])` clears only the category row context inside the visual while respecting every active slicer on the page.',
          'Bug 4 (`DIVIDE` Safety): `DIVIDE(num, denom, 0)` safely returns `0` (or `BLANK()`) when denominator is zero instead of throwing `Infinity`.',
          'Fixed DAX: `Category Share % = DIVIDE([Completed Net Revenue], CALCULATE([Completed Net Revenue], ALLSELECTED(retail_products[category])), 0)`.',
        ],
        referenceAnswer:
          'Fixes: (1) `ALL(retail_orders)` removes valid Segment, Region, Date, Channel, and Customer type filters; (2) Reusing `[Completed Net Revenue]` keeps `status = "Completed"` consistent across numerator and denominator; (3) `ALLSELECTED(retail_products[category])` preserves external slicers while summing visible categories; (4) `DIVIDE(..., 0)` prevents division-by-zero errors. Fixed DAX: Category Share % = DIVIDE([Completed Net Revenue], CALCULATE([Completed Net Revenue], ALLSELECTED(retail_products[category])), 0).',
      },
    ],
  },
];

export function getLabById(id: string): LmsLab | undefined {
  return LMS_LABS.find((l) => l.id === id);
}

export function getLabForModule(moduleId: string): LmsLab | undefined {
  return LMS_LABS.find((l) => l.moduleIds.includes(moduleId));
}
