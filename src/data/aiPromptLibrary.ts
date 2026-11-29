export type AiPromptCategory =
  | 'SQL'
  | 'Excel'
  | 'Power BI / DAX'
  | 'Data Cleaning'
  | 'Case Study Storytelling';

export interface AiPromptTemplate {
  id: string;
  category: AiPromptCategory;
  title: string;
  useCase: string;
  inputsRequired: string[];
  promptTemplate: string;
  verificationCheck: string;
}

export const AI_PROMPT_CATEGORIES: AiPromptCategory[] = [
  'SQL',
  'Excel',
  'Power BI / DAX',
  'Data Cleaning',
  'Case Study Storytelling',
];

export const AI_PROMPT_LIBRARY: AiPromptTemplate[] = [
  // ============================================================
  // SQL
  // ============================================================
  {
    id: 'prompt-sql-cte',
    category: 'SQL',
    title: 'Schema-First CTE Pipeline & Window Share',
    useCase:
      'Generate multi-step aggregations, cohort shares, or Top-N rankings without join fan-out.',
    inputsRequired: ['SQL dialect', 'Table schemas & row grain', 'Status/NULL exclusions'],
    promptTemplate: `Act as a senior Analytics Engineer writing [PostgreSQL / BigQuery / SQLite].
Business Question: [Compute metric X by segment Y and each segment's % share of total].

Schema & Row Grain:
- [fact_table] (1 row = [grain]; PK: [pk_col]; FK: [fk_col]): [numeric_cols], [status_col]
- [dim_table] (1 row = [grain]; PK: [fk_col]): [segment_col]

Rules & Edge Cases:
- Include ONLY [status_col = 'Completed'].
- Pre-aggregate fact metrics before joining any 1:many tables so totals never duplicate.
- Write modular CTEs (1 step per CTE) and use 100.0 * num / NULLIF(SUM(num) OVER (), 0) for share %.
- Below the SQL, give me 1 tie-out query to confirm subtotals equal the grand total.`,
    verificationCheck:
      'Run the tie-out query separately and confirm SUM(segment_metric) matches the single-table grand total.',
  },
  {
    id: 'prompt-sql-optimize',
    category: 'SQL',
    title: 'Query Optimizer & SARGable Refactor',
    useCase:
      'Speed up slow queries by removing functions from WHERE clauses and replacing correlated subqueries.',
    inputsRequired: ['Current slow SQL query', 'Target warehouse', 'Indexed/partitioned columns'],
    promptTemplate: `Optimize this [PostgreSQL / Snowflake / BigQuery] query without changing its output grain or numbers:

[PASTE SQL HERE]

Indexed / Partitioned columns: [order_date, customer_id]
Refactoring constraints:
1. Replace non-SARGable WHERE expressions (like YEAR(date_col) or COALESCE(col, '')) with index-friendly half-open ranges (>= start AND < next_start).
2. Replace correlated subqueries in SELECT with a CTE + JOIN or single-pass Window Function.
3. Eliminate SELECT * and redundant DISTINCT calls.
4. List every semantic difference (e.g., NULL handling or boundary inclusivity) so I can verify equivalence.`,
    verificationCheck:
      'Compare row count and SUM of key numeric columns between original and refactored queries on a sample date window.',
  },
  {
    id: 'prompt-sql-dialect',
    category: 'SQL',
    title: 'Safe SQL Dialect Translator & Audit',
    useCase:
      'Port queries across SQLite, PostgreSQL, BigQuery, and Snowflake without breaking dates or division.',
    inputsRequired: ['Source dialect', 'Target dialect', 'SQL query'],
    promptTemplate: `Translate this query from [Source Dialect] to [Target Dialect]:

[PASTE SQL HERE]

Mandatory translation checks:
- Preserve exact decimal vs integer division semantics (* 1.0 or CAST AS FLOAT).
- Translate date truncation, interval math, and string case-sensitivity accurately.
- Highlight any functions that behave differently on NULLs or tie-breaking (e.g., ORDER BY NULLS LAST, QUALIFY, STRING_AGG).`,
    verificationCheck:
      'Spot-check 1 date boundary row (last day of month) and 1 integer ratio column after porting.',
  },

  // ============================================================
  // EXCEL
  // ============================================================
  {
    id: 'prompt-excel-lookup-sumifs',
    category: 'Excel',
    title: 'Locked XLOOKUP / SUMIFS Formula Builder',
    useCase:
      'Create draggable Excel 365 lookup and multi-condition aggregation formulas without range drift.',
    inputsRequired: ['Exact sheet names', 'Column letters & row bounds', 'Missing-key fallback'],
    promptTemplate: `Write a Microsoft Excel 365 formula (no legacy VLOOKUP) for Row 2 that I can drag cleanly down through Row [N]:

Workbook layout:
- Main sheet '[Sheet1]': Lookup key in [B2], numeric value in [$H$2:$H$21], filter criteria in [$I$2:$I$21]
- Reference sheet '[Sheet2]': Key column in [$A$2:$A$5], return column in [$C$2:$C$5]

Requirements:
- Use $ absolute locks on every lookup/sum/criteria range.
- Handle missing keys or divide-by-zero cleanly with "Unknown" or 0 (IFERROR / XLOOKUP 4th arg).
- Confirm all SUMIFS ranges share the exact same start and end row numbers.`,
    verificationCheck:
      'Drag the formula down to the bottom row and click the cell to verify $ range bounds did not shift.',
  },
  {
    id: 'prompt-excel-debug',
    category: 'Excel',
    title: 'Spreadsheet Formula Error Debugger',
    useCase:
      'Diagnose #N/A, #VALUE!, #DIV/0!, and #SPILL! errors in financial or operational workbooks.',
    inputsRequired: ['Broken formula', 'Observed Excel error', '2-3 sample cell values & types'],
    promptTemplate: `Debug this Excel formula and explain the root cause before giving the fixed version:

Formula in cell [J2]: [PASTE FORMULA]
Observed error / wrong output: [#N/A / #VALUE! / #SPILL! / wrong total]
Sample inputs:
- Lookup cell value & type: [e.g., "HUB-W " as text with trailing space, or 1001 stored as text]
- Target column values: [e.g., "HUB-W", numeric 1001]

Return:
1. Exact root cause of the error.
2. Corrected formula using XLOOKUP / SUMIFS / TRIM / VALUE as needed.
3. One quick check (e.g., ISTEXT vs ISNUMBER) to catch similar dirty rows across the sheet.`,
    verificationCheck:
      'Test the fixed formula on both a normal row and the failing edge-case row.',
  },
  {
    id: 'prompt-excel-model',
    category: 'Excel',
    title: 'Unit Economics & Cohort Variance Formula',
    useCase:
      'Build clean Gross Margin %, Net Revenue, and MoM Variance % formulas with zero-guards.',
    inputsRequired: ['Column map (List Price, Discount, COGS, Units)', 'Period columns'],
    promptTemplate: `Write clean Excel formulas for a unit-economics summary table with columns:
- A: Category, B: Units, C: List_Price, D: Discount_Pct (decimal 0.15), E: Unit_COGS
- Calculate F: Net_Revenue, G: Gross_Profit, H: Gross_Margin_Pct, I: Prior_Month_Margin_Pct, J: Margin_Change_pp

Constraints:
- Guard Gross_Margin_Pct against 0 Net Revenue using IFERROR(..., 0).
- Report Margin Change in percentage points (pp) separately from relative % change.
- Include a Totals row check showing why Gross Margin % total MUST sum profit / sum revenue (never AVERAGE(H2:H5)).`,
    verificationCheck:
      'Confirm the Totals row calculates Total Gross Profit / Total Net Revenue rather than averaging row margins.',
  },

  // ============================================================
  // POWER BI / DAX
  // ============================================================
  {
    id: 'prompt-dax-calculate',
    category: 'Power BI / DAX',
    title: 'Filter-Context-Safe CALCULATE & Share %',
    useCase:
      'Write slicer-respecting DAX share-of-total and filtered KPI measures using star schemas.',
    inputsRequired: ['Star schema relationships', 'Base measure', 'Slicer retention rule'],
    promptTemplate: `Model Schema (Star Schema, 1:* single direction):
- dim_date[date] -> [fact_table][order_date]
- dim_products[product_id] -> [fact_table][product_id]
- dim_customers[customer_id] -> [fact_table][customer_id]

Base measure: [Completed Net Revenue] = SUMX(FILTER([fact_table], [fact_table][status] = "Completed"), [fact_table][quantity] * RELATED(dim_products[unit_price]) * (1 - [fact_table][discount_pct]))

Write a DAX measure for [Category Share %] that:
1. Keeps external Date and Customer Segment slicers active (use ALLSELECTED on dim_products[category], NOT bare ALL(fact_table)).
2. Uses DIVIDE(numerator, denominator, 0) instead of raw '/'.
3. Includes a 2-sentence explanation of how filter context evaluates numerator vs denominator.`,
    verificationCheck:
      'Place the measure in a matrix by Category and verify the Total row equals 100.0% even when a Segment slicer is applied.',
  },
  {
    id: 'prompt-dax-time',
    category: 'Power BI / DAX',
    title: 'Time Intelligence (YoY / MoM / Rolling 3M)',
    useCase:
      'Create safe Prior Period, YoY Variance %, and Trailing-N-Day DAX measures tied to dim_date.',
    inputsRequired: ['Date table & column', 'Base additive measure', 'Comparison window'],
    promptTemplate: `Date table: 'dim_date'[date] (marked as Date Table, contiguous dates, 1:* single relationship to fact_orders[order_date]).
Base measure: [Completed Net Revenue]

Write DAX measures for:
1. [Prior Year Revenue] using SAMEPERIODLASTYEAR('dim_date'[date])
2. [YoY Revenue Growth %] using VAR + DIVIDE(..., [Prior Year Revenue], BLANK())
3. [Rolling 3-Month Revenue] using DATESINPERIOD

Explain what happens on partial current months so stakeholders do not misread an incomplete MTD comparison.`,
    verificationCheck:
      'Validate one completed prior-year month side-by-side in a table visual before computing YoY %.',
  },
  {
    id: 'prompt-pbi-pq-m',
    category: 'Power BI / DAX',
    title: 'Power Query (M) Step-Ordered Cleaning Script',
    useCase:
      'Clean dirty CSV imports in Power Query before Changed Type throws DataFormat.Error.',
    inputsRequired: ['Raw column names & sample dirty values', 'Target data types'],
    promptTemplate: `Write clean Power Query (M) transformation steps for a raw CSV table loaded as Source:
- Column '[carrier]': contains leading/trailing spaces and mixed case (" swifthaul ", "ApexFreight") -> trim + standardize canonical names.
- Column '[freight_cost]': contains "$1,250.00" and "N/A" -> strip "$"/"," and replace "N/A" with null BEFORE changing type to Currency/number.
- Column '[delivery_days]': contains blanks/nulls for "In Transit" -> keep as null (do NOT replace with 0) and convert type to Int64.Type.

Comment each M step so it is readable inside Applied Steps.`,
    verificationCheck:
      'Click the final step in Power Query Editor and confirm 0 Error cells appear in Column Quality.',
  },

  // ============================================================
  // DATA CLEANING
  // ============================================================
  {
    id: 'prompt-clean-regex',
    category: 'Data Cleaning',
    title: 'Test-Driven Regex Builder (Positive + Negative Cases)',
    useCase:
      'Extract IDs, SKUs, or codes cleanly without false-positive substring matches.',
    inputsRequired: ['Target environment (Python / SQL / Excel)', '3 must-match examples', '3 must-not-match traps'],
    promptTemplate: `Write a [Python re / PostgreSQL / Excel REGEXEXTRACT] regular expression to extract [target identifier].

MUST MATCH (extract exact token):
1. "[Sample match 1]" -> "[Expected 1]"
2. "[Sample match 2]" -> "[Expected 2]"

MUST NOT MATCH (must return empty / NULL):
3. "[Trap string 1, e.g., prefix collision]"
4. "[Trap string 2, e.g., wrong digit count]"

Constraints:
- Enforce strict boundaries (word boundaries or lookarounds).
- Explain every token in the pattern line by line.
- Provide a 5-line test snippet I can run immediately.`,
    verificationCheck:
      'Run the test snippet across both MUST MATCH and MUST NOT MATCH strings to verify 0 false positives.',
  },
  {
    id: 'prompt-clean-audit',
    category: 'Data Cleaning',
    title: '5-Check Pre-Analysis Data Quality Profiler',
    useCase:
      'Audit primary keys, NULL rates, dirty casing, impossible numbers, and orphan FKs on new datasets.',
    inputsRequired: ['Tool (SQL or pandas)', 'Table name & PK/FK columns', 'Expected value bounds'],
    promptTemplate: `Write a compact 5-check Data Quality Audit script in [SQL / pandas] for table [table_name] (PK: [pk_col], FK: [fk_col] -> [dim_table]):
1. Duplicate PK check (COUNT(*) vs COUNT(DISTINCT pk_col)).
2. Missingness report (count & % NULL per column).
3. Categorical drift check (compare raw DISTINCT count vs LOWER(TRIM(col)) count).
4. Numeric sanity bounds (flag negative quantities, discounts < 0 or > 0.5, future dates).
5. Orphan FK check (LEFT JOIN dim_table WHERE dim_table.pk IS NULL).

Format the output as one concise diagnostic summary.`,
    verificationCheck:
      'Investigate every flagged NULL or orphan FK to confirm whether it is structural (In Transit) or corrupted.',
  },
  {
    id: 'prompt-clean-dedup',
    category: 'Data Cleaning',
    title: 'Deterministic Deduplication (Latest Record Wins)',
    useCase:
      'Collapse duplicate export rows safely without arbitrary aggregation losses.',
    inputsRequired: ['Natural key columns', 'Tie-breaker timestamp/priority column', 'Tool (SQL / pandas)'],
    promptTemplate: `Write a deduplication step in [SQL using ROW_NUMBER() / pandas sort_values + drop_duplicates] for [table_name]:
- Natural unique key: ([business_key_cols])
- Survivor priority rule: Keep the row with the latest [updated_at] timestamp; if tied, prefer [status = 'Completed'] and higher [record_id].
- Include an audit query/snippet that outputs: (a) raw row count, (b) deduplicated row count, and (c) sample duplicate keys removed for spot inspection.`,
    verificationCheck:
      'Inspect 2 removed duplicate keys manually to verify the survivor rule kept the right version.',
  },

  // ============================================================
  // CASE STUDY STORYTELLING
  // ============================================================
  {
    id: 'prompt-story-bluf',
    category: 'Case Study Storytelling',
    title: 'Grounded Answer-First (BLUF) Executive Memo',
    useCase:
      'Turn a verified summary table into a concise stakeholder memo with zero hallucinated metrics.',
    inputsRequired: ['Audience role', 'Verified summary table', 'Decision needed'],
    promptTemplate: `Act as a Senior Data Analyst writing a 130–160 word executive memo for [VP of Operations / CFO].

STRICT GROUNDING RULE: Cite ONLY numbers explicitly present in the verified table below. Do NOT invent growth rates, external benchmarks, or unverified causes.

Verified Data Table:
[PASTE AGGREGATED SUMMARY TABLE HERE]

Output Format:
1. Headline (BLUF): Answer + largest quantified dollar or rate driver in 1 sentence.
2. Evidence: 2–3 tight bullets comparing key segments against baseline.
3. Quantified Recommendation & Trade-Off: Specific operational action + guardrail/risk to monitor.
4. Caveat & Next Step: 1 honest data limitation (e.g., sample size or confounding factor) + 1 follow-up cut.`,
    verificationCheck:
      'Highlight every number in the AI memo and confirm each one matches a cell in your verified table.',
  },
  {
    id: 'prompt-story-skeptic',
    category: 'Case Study Storytelling',
    title: 'Skeptical Stakeholder & Causal Stress-Test',
    useCase:
      'Pressure-test your case study conclusions for confounding variables and causal overclaims before presenting.',
    inputsRequired: ['Draft conclusion', 'Sample size & dataset context'],
    promptTemplate: `Review my draft analytical conclusion as a skeptical [CFO / VP of Product]:

Draft Conclusion: "[PASTE YOUR 3-4 SENTENCE FINDING & RECOMMENDATION]"
Sample Context: [e.g., observational data, n=16 employees / n=20 shipments]

Identify:
1. Any wording that overclaims causation from observational correlation.
2. Top 2 confounding variables or denominator traps that could explain the same pattern.
3. One realistic guardrail metric or trade-off (e.g., false-positive customer friction or budget cap) I should add to sound balanced and senior.`,
    verificationCheck:
      'Ensure your final slide deck replaces words like "proves/guarantees" with scoped, testable language.',
  },
  {
    id: 'prompt-story-readme',
    category: 'Case Study Storytelling',
    title: 'Portfolio Case Study Action Titles & README Polish',
    useCase:
      'Turn technical SQL/Python project notes into recruiter-ready GitHub READMEs and slide headlines.',
    inputsRequired: ['Dataset scope', 'Verified findings', 'Tools used'],
    promptTemplate: `Turn my verified project notes below into (A) 3 Answer-First chart titles and (B) a concise GitHub README "Key Findings & Business Impact" section:

Verified Notes (use ONLY these facts):
- Dataset & Grain: [e.g., retail_orders + retail_products, 20 rows, 15 Completed]
- Key Metrics: [e.g., Net Revenue $5,340, Gross Margin 42.7%, Enterprise 45.5% revenue share]
- Business Risk Found: [e.g., Hardware discounts above 15% compressed margin]

Rules:
- Keep every bullet crisp, quantified, and free of hype or fabricated ROI claims.
- Explicitly mention data-cleaning edge cases handled (e.g., Excluded Cancelled/Returned orders, normalized casing).`,
    verificationCheck:
      'Confirm every metric and tool listed matches what is actually reproducible in your project queries.',
  },
];
