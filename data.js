// ============================================================================
// TEJAS PORTFOLIO — SINGLE EDITABLE CONFIG FILE
// Edit the values below to personalize your entire website!
// No build step required: save this file, refresh your browser, and push to GitHub.
// ============================================================================

window.PORTFOLIO_DATA = {
  profile: {
    name: "Tejas",
    monogram: "T.",
    role: "Data Analyst",
    location: "Your City, Country", // Replace with your city (e.g., "Pune, India")
    availability: "Open to Data Analyst Opportunities",
    headline: "Turning raw data into clear, actionable decisions.",
    subheadline:
      "I’m Tejas, a Data Analyst focused on SQL modeling, Python analysis, and intuitive BI dashboards that help teams spot trends, reduce friction, and measure what matters.",
    aboutTitle: "Analytical rigor meets clear business storytelling.",
    aboutParagraphs: [
      "I enjoy working at the intersection of messy real-world datasets and practical business questions—structuring data cleanly, validating assumptions, and translating findings into visuals stakeholders can act on immediately.",
      "Replace this paragraph with a quick note about your background, favorite industries (e.g., e-commerce, fintech, SaaS, healthcare), or the type of data problems you love solving most."
    ],
    email: "your.email@example.com", // Replace with your public contact email
    github: "https://github.com/Tejas142005",
    linkedin: "https://linkedin.com/in/your-linkedin-handle", // Replace with your LinkedIn URL
    resumeUrl: "", // Optional: add "assets/Tejas_Resume.pdf" after placing your PDF in /assets
    // Optional free form endpoint (e.g. Formspree "https://formspree.io/f/xxxxxxx").
    // When empty, submitting the form opens a pre-filled email draft via mailto:.
    contactFormEndpoint: ""
  },

  // 4 quick highlight cards below the hero
  highlights: [
    { label: "Primary Focus", value: "SQL & BI", note: "Querying, modeling & dashboards" },
    { label: "Core Toolkit", value: "Excel + SQL", note: "Excel, SQL, Python, Power BI / Tableau" },
    { label: "Live Repo Linked", value: "₹32.25L", note: "Net sales analyzed (Excel Dashboard)" },
    { label: "Availability", value: "Open", note: "Full-time, internship & freelance" }
  ],

  // 4-step analytical workflow shown in the About section
  processSteps: [
    {
      step: "01",
      title: "Frame the Question",
      description: "Align on the business goal, key KPIs, constraints, and what decision the analysis needs to support."
    },
    {
      step: "02",
      title: "Clean & Model Data",
      description: "Extract, audit missing values, validate joins, and build reliable tables with SQL and Python."
    },
    {
      step: "03",
      title: "Analyze & Visualize",
      description: "Uncover patterns, segments, and drivers using statistics and clear, executive-ready dashboards."
    },
    {
      step: "04",
      title: "Communicate Impact",
      description: "Deliver concise takeaways, prioritized recommendations, and metrics to track post-launch results."
    }
  ],

  // Skills filter categories: "Languages", "BI & Visualization", "Databases & Tools", "Analytics & Stats"
  skills: [
    { name: "SQL", category: "Languages", level: 92, detail: "CTEs, window functions, joins, optimization" },
    { name: "Python", category: "Languages", level: 86, detail: "Pandas, NumPy, Matplotlib, Seaborn" },
    { name: "Excel / Sheets", category: "BI & Visualization", level: 94, detail: "Pivot tables, XLOOKUP, Power Query, modeling" },
    { name: "Power BI", category: "BI & Visualization", level: 88, detail: "DAX, data modeling, interactive KPI reports" },
    { name: "Tableau", category: "BI & Visualization", level: 82, detail: "Calculated fields, stories, executive views" },
    { name: "Looker Studio", category: "BI & Visualization", level: 76, detail: "Automated stakeholder reporting" },
    { name: "PostgreSQL / MySQL", category: "Databases & Tools", level: 88, detail: "Schema design, views, query tuning" },
    { name: "BigQuery", category: "Databases & Tools", level: 75, detail: "Cloud SQL, partitioned datasets" },
    { name: "Git & GitHub", category: "Databases & Tools", level: 80, detail: "Version control, documentation, Pages" },
    { name: "Cohort & Retention", category: "Analytics & Stats", level: 86, detail: "Lifecycle tracking & churn diagnostics" },
    { name: "A/B Testing", category: "Analytics & Stats", level: 80, detail: "Hypothesis testing, confidence intervals" },
    { name: "EDA & Data Cleaning", category: "Analytics & Stats", level: 90, detail: "Anomaly checks, imputation, feature prep" }
  ],

  // Hero interactive dashboard widget datasets (illustrative demo data)
  heroDashboard: {
    revenue: {
      label: "Revenue Trend",
      kpi: "$148.4K",
      delta: "+14.2%",
      period: "Demo • Trailing 6 Months",
      unit: "$K",
      labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      values: [98, 108, 104, 121, 134, 148],
      sql: `SELECT
  DATE_TRUNC('month', order_date) AS month,
  ROUND(SUM(net_revenue) / 1000.0, 1) AS revenue_k
FROM fct_orders
WHERE order_status = 'completed'
GROUP BY 1
ORDER BY 1;`
    },
    retention: {
      label: "Retention Rate",
      kpi: "64.8%",
      delta: "+6.4 pts",
      period: "Demo • 90-Day Cohort",
      unit: "%",
      labels: ["M1", "M2", "M3", "M4", "M5", "M6"],
      values: [100, 81, 74, 70, 67, 65],
      sql: `SELECT
  months_since_signup,
  ROUND(100.0 * active_users / cohort_size, 1) AS retention_pct
FROM mart_cohort_retention
WHERE cohort_quarter = '2026-Q2'
ORDER BY 1;`
    },
    conversion: {
      label: "Funnel Rate",
      kpi: "4.6%",
      delta: "+0.9 pts",
      period: "Demo • Checkout Funnel",
      unit: "%",
      labels: ["Visit", "View", "Cart", "Start", "Pay", "Repeat"],
      values: [100, 62, 28, 14, 4.6, 2.1],
      sql: `SELECT
  funnel_step,
  ROUND(100.0 * users / FIRST_VALUE(users) OVER (ORDER BY step_order), 1) AS conv_pct
FROM mart_checkout_funnel
ORDER BY step_order;`
    }
  },

  // Projects: features Tejas's real GitHub project first, plus 3 editable starter templates.
  // Set isSample: false once you update a card with your real project details.
  projects: [
    {
      id: "excel-sales-performance",
      title: "Excel Sales Performance Analysis Dashboard",
      category: "BI Dashboards",
      tags: ["Excel", "Dashboard", "Data Cleaning"],
      isSample: false,
      chartType: "bars",
      chartSeries: [32.25, 23.27, 8.98],
      chartLabels: ["Net Sales ₹L", "Cost ₹L", "Profit ₹L"],
      metricHighlight: "27.85% profit margin",
      summary:
        "Analyzed 150 sales transactions across 12 products (2025 dataset) in Excel/WPS Office to track ₹32.25L net sales, ₹8.98L profit, and top-performing categories.",
      problem:
        "Needed a structured, repeatable view of 2025 sales transactions across 12 products and regions to compare revenue leaders, profit contributors, and underperforming SKUs.",
      approach:
        "Cleaned the raw transaction sheet, built formula-driven summary tables and KPI trackers (Total Net Sales, Profit, Orders, Profit Margin), and designed an interactive Excel dashboard in Sales_Performance_Analysis_Professional.xlsx.",
      insights: [
        "Total Net Sales: ₹32,25,456.40 | Total Profit: ₹8,98,421.40 across 150 orders (27.85% profit margin).",
        "South led all regions in total sales; 27-inch Monitor was the highest-revenue product.",
        "Office Chair generated the highest profit, while Gel Pen Set had the lowest sales."
      ],
      codeLang: "Excel",
      codeSnippet: `// Core KPI summary formulas used in the dashboard model
=SUM(Sales[Net_Sales])            // ₹32,25,456.40 Total Net Sales
=SUM(Sales[Profit])               // ₹8,98,421.40  Total Profit
=COUNTA(Sales[Order_ID])          // 150           Total Orders
=Total_Profit / Total_Net_Sales   // 27.85%        Profit Margin`,
      repoUrl: "https://github.com/Tejas142005/Excel-Sales-Performance-Analysis",
      demoUrl: ""
    },
    {
      id: "ecommerce-sales",
      title: "E-Commerce Sales & Margin Analysis",
      category: "SQL",
      tags: ["SQL", "PostgreSQL", "Excel"],
      isSample: true,
      chartType: "line",
      chartSeries: [42, 48, 46, 59, 66, 74, 71, 86],
      chartLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
      metricHighlight: "+18% margin insight",
      summary:
        "Analyzed multi-category order, discount, and return tables to uncover which product tiers drove profit versus revenue dilution.",
      problem:
        "Top-line revenue looked healthy, yet gross margin dipped during promotional periods. Leadership needed visibility into discount leakage and return-heavy SKUs.",
      approach:
        "Built reusable SQL CTEs to unify orders, line items, discounts, and refunds; segmented profit margin by category, customer type, and discount band.",
      insights: [
        "Discounts above 25% lifted unit volume slightly but reduced contribution margin sharply on low-ticket items.",
        "Repeat buyers generated stronger net margin with fewer returns than first-time promo buyers.",
        "Flagging the top 5 return-prone SKUs enabled a focused product-page quality review."
      ],
      codeLang: "SQL",
      codeSnippet: `WITH order_profit AS (
  SELECT
    o.order_id,
    p.category,
    CASE WHEN o.discount_pct >= 0.25 THEN 'High (25%+)'
         WHEN o.discount_pct >= 0.10 THEN 'Medium (10-24%)'
         ELSE 'Low (<10%)' END AS discount_band,
    o.net_revenue - o.cogs - COALESCE(r.refund_amount, 0) AS profit
  FROM orders o
  JOIN products p ON o.product_id = p.product_id
  LEFT JOIN returns r ON o.order_id = r.order_id
)
SELECT
  category,
  discount_band,
  COUNT(*) AS orders,
  ROUND(AVG(profit), 2) AS avg_profit_per_order
FROM order_profit
GROUP BY 1, 2
ORDER BY category, avg_profit_per_order DESC;`,
      repoUrl: "https://github.com/Tejas142005",
      demoUrl: ""
    },
    {
      id: "customer-churn",
      title: "Customer Churn & Retention Study",
      category: "Python",
      tags: ["Python", "Pandas", "Statistics"],
      isSample: true,
      chartType: "heatmap",
      chartSeries: [
        [100, 82, 74, 68, 63],
        [100, 79, 69, 61, 56],
        [100, 85, 78, 72, 68],
        [100, 88, 81, 76, 72]
      ],
      chartLabels: ["Q1", "Q2", "Q3", "Q4"],
      metricHighlight: "Cohort retention model",
      summary:
        "Performed exploratory data analysis and cohort segmentation in Python to pinpoint early-lifecycle signals tied to customer churn.",
      problem:
        "Subscription cancellations were tracked only as a monthly aggregate, masking when and why customers disengaged after onboarding.",
      approach:
        "Cleaned billing and activity logs in Pandas, created monthly cohort retention matrices, and compared engagement frequency across retained vs. churned users.",
      insights: [
        "Most drop-off occurred within the first 45 days for accounts that completed fewer than 2 core actions in week one.",
        "Users engaged on 3+ features retained at notably higher rates through month six.",
        "Recommended an automated onboarding nudge triggered at day 7 of inactivity."
      ],
      codeLang: "Python",
      codeSnippet: `import pandas as pd

# Build monthly cohort retention matrix
df["order_month"] = df["event_date"].dt.to_period("M")
df["cohort_month"] = df.groupby("user_id")["order_month"].transform("min")
df["cohort_index"] = (df["order_month"] - df["cohort_month"]).apply(lambda p: p.n)

cohort_counts = (
    df.groupby(["cohort_month", "cohort_index"])["user_id"]
      .nunique()
      .unstack(fill_value=0)
)
retention = cohort_counts.divide(cohort_counts.iloc[:, 0], axis=0).round(3)
print(retention.head())`,
      repoUrl: "https://github.com/Tejas142005",
      demoUrl: ""
    },
    {
      id: "ab-test-eval",
      title: "Checkout Funnel & A/B Test Evaluation",
      category: "Statistics",
      tags: ["Statistics", "SQL", "Python"],
      isSample: true,
      chartType: "funnel",
      chartSeries: [100, 68, 39, 21, 9.4],
      chartLabels: ["Session", "Product", "Cart", "Checkout", "Order"],
      metricHighlight: "95% CI evaluation",
      summary:
        "Evaluated a simplified checkout flow experiment using sample-size validation, two-proportion z-tests, and segment guardrails.",
      problem:
        "Before rolling out a redesigned checkout form, the team needed to confirm whether lift in completion rate was statistically reliable across devices.",
      approach:
        "Verified randomization balance (SRM check), calculated conversion rate and 95% confidence intervals per variant, and audited mobile vs. desktop guardrail metrics.",
      insights: [
        "Checked sample ratio mismatch first to rule out instrumentation or traffic-split bias.",
        "Separated mobile and desktop segments to uncover device-specific UX gains.",
        "Documented clear launch vs. iterate recommendations backed by effect-size intervals."
      ],
      codeLang: "Python",
      codeSnippet: `from statsmodels.stats.proportion import proportions_ztest, proportion_confint

conversions = [482, 421]   # Variant B vs. Control A
sessions    = [5120, 5095]

z_stat, p_value = proportions_ztest(conversions, sessions)
ci_b = proportion_confint(conversions[0], sessions[0], alpha=0.05)

print(f"z = {z_stat:.2f}, p = {p_value:.4f}")
print(f"Variant B 95% CI: ({ci_b[0]:.3%}, {ci_b[1]:.3%})")`,
      repoUrl: "https://github.com/Tejas142005",
      demoUrl: ""
    }
  ],

  // Interactive SQL playground snippets (demo illustrative outputs)
  sqlPlayground: [
    {
      id: "segments",
      label: "Top Revenue Segments",
      description: "Aggregates order revenue and margin by customer segment (illustrative dataset).",
      query: `SELECT
  segment,
  COUNT(DISTINCT order_id) AS orders,
  ROUND(SUM(net_revenue), 0) AS revenue_usd,
  ROUND(100.0 * SUM(gross_profit) / SUM(net_revenue), 1) AS margin_pct
FROM fct_orders
WHERE order_date >= '2026-01-01'
GROUP BY segment
ORDER BY revenue_usd DESC;`,
      columns: ["segment", "orders", "revenue_usd", "margin_pct"],
      rows: [
        ["Enterprise", "412", "$184,200", "41.8%"],
        ["Mid-Market", "738", "$129,650", "36.2%"],
        ["SMB", "1,290", "$88,410", "31.5%"],
        ["Self-Serve", "2,104", "$54,900", "48.1%"]
      ],
      barColumnIndex: 2,
      barValues: [100, 70, 48, 30]
    },
    {
      id: "retention",
      label: "Monthly Retention",
      description: "Computes repeat-active user rate across onboarding cohorts (illustrative dataset).",
      query: `WITH cohort AS (
  SELECT user_id, MIN(DATE_TRUNC('month', active_date)) AS cohort_mo
  FROM user_activity
  GROUP BY user_id
)
SELECT
  TO_CHAR(c.cohort_mo, 'YYYY-MM') AS cohort,
  COUNT(DISTINCT c.user_id) AS users,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN m_diff = 1 THEN a.user_id END)
        / COUNT(DISTINCT c.user_id), 1) AS m1_ret_pct,
  ROUND(100.0 * COUNT(DISTINCT CASE WHEN m_diff = 3 THEN a.user_id END)
        / COUNT(DISTINCT c.user_id), 1) AS m3_ret_pct
FROM cohort c
JOIN activity_lags a USING (user_id)
GROUP BY 1
ORDER BY 1;`,
      columns: ["cohort", "users", "m1_ret_pct", "m3_ret_pct"],
      rows: [
        ["2026-06", "1,180", "76.4%", "54.2%"],
        ["2026-07", "1,245", "78.1%", "57.8%"],
        ["2026-08", "1,310", "81.2%", "61.5%"],
        ["2026-09", "1,402", "83.6%", "64.8%"]
      ],
      barColumnIndex: 3,
      barValues: [54, 58, 62, 65]
    },
    {
      id: "churn",
      label: "Churn Risk Signals",
      description: "Flags active accounts with declining session frequency (illustrative dataset).",
      query: `SELECT
  account_tier,
  COUNT(*) AS flagged_accounts,
  AVG(days_since_login)::int AS avg_idle_days,
  risk_level
FROM mart_account_health
WHERE session_trend_30d < -0.35
GROUP BY account_tier, risk_level
ORDER BY avg_idle_days DESC;`,
      columns: ["account_tier", "flagged_accounts", "avg_idle_days", "risk_level"],
      rows: [
        ["Starter", "64", "24 days", "High"],
        ["Growth", "29", "17 days", "Medium"],
        ["Pro", "11", "12 days", "Watch"],
        ["Enterprise", "3", "9 days", "Watch"]
      ],
      barColumnIndex: 2,
      barValues: [100, 71, 50, 38]
    }
  ]
};
