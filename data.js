// ============================================================================
// TEJAS MANOHAR THOTAM — PORTFOLIO DATA CONFIG
// Edit this file anytime to update your live site on GitHub Pages.
// ============================================================================

window.PORTFOLIO_DATA = {
  profile: {
    name: "Tejas Manohar Thotam",
    brandName: "Tejas Thotam",
    monogram: "T.",
    role: "Data Analyst • B.Sc. IT",
    location: "Devgad, Maharashtra",
    availability: "B.Sc. IT Graduate (2026) • Open to Data Analyst Roles",
    headline: "Turning raw data into clear, actionable decisions.",
    subheadline:
      "I’m Tejas Manohar Thotam, a B.Sc. IT graduate (May 2026) from S.H. Kelkar College, Devgad (University of Mumbai, 8.40 CGPA) — focused on Data Analytics with Excel, SQL, MySQL, Python, NumPy, Pandas, Matplotlib, and Seaborn.",
    aboutTitle: "Detail-oriented analytical rigor & clean technical execution.",
    aboutParagraphs: [
      "I am a B.Sc. IT graduate (May 2026) from S.H. Kelkar College, Devgad, University of Mumbai (8.40 CGPA) with a strong interest in Data Analytics and Information Technology. I have practical knowledge of Microsoft Excel, SQL, MySQL, and Python (NumPy, Pandas, Matplotlib, Seaborn).",
      "Alongside data analysis and reporting, I build clean web interfaces with HTML5, CSS3, and JavaScript, manage version control with Git and GitHub, and stay eager to learn new technologies and contribute meaningfully to an organization."
    ],
    languages: ["English", "Marathi", "Hindi"],
    email: "tejasthotam1222@gmail.com",
    github: "https://github.com/Tejas142005",
    linkedin: "", // Paste your LinkedIn URL here anytime to show the link automatically
    resumeUrl: "assets/Tejas_Thotam_Resume.pdf",
    resumeDownloadName: "Tejas_Thotam_Resume.pdf",
    // Optional free form endpoint (e.g. Formspree "https://formspree.io/f/xxxxxxx").
    // When empty, submitting the form opens a pre-filled email draft via mailto:.
    contactFormEndpoint: ""
  },

  // 4 quick highlight cards below the hero (real details from resume & GitHub)
  highlights: [
    { label: "Qualification", value: "B.Sc. IT", note: "S.H. Kelkar College • May 2026" },
    { label: "Academic Score", value: "8.40 CGPA", note: "S.S.C. 86.30% (Distinction)" },
    { label: "Sales Analyzed", value: "₹32.25L", note: "Live Excel Dashboard repo" },
    { label: "Location", value: "Devgad, MH", note: "Open to opportunities" }
  ],

  // Academic qualifications from resume
  education: [
    {
      degree: "Bachelor of Science (Information Technology)",
      institution: "S.H. Kelkar College, Devgad • University of Mumbai",
      year: "May 2026",
      score: "8.40 / 10 CGPA",
      highlight: true,
      note: "Focused on Data Analytics, programming, relational databases, and web technologies."
    },
    {
      degree: "Higher Secondary Certificate (H.S.C.)",
      institution: "Maharashtra State Board",
      year: "2023",
      score: "54.20%",
      highlight: false,
      note: ""
    },
    {
      degree: "Secondary School Certificate (S.S.C.)",
      institution: "Maharashtra State Board",
      year: "2021",
      score: "86.30% (Distinction)",
      highlight: true,
      note: ""
    }
  ],

  // Core technical competencies from resume
  processSteps: [
    {
      step: "01",
      title: "Quantitative Data Analysis & Reporting",
      description: "Applying foundational statistical concepts and Microsoft Excel tools to clean datasets, analyze patterns, and prepare clear reports across the MS Office suite."
    },
    {
      step: "02",
      title: "Relational Database Administration",
      description: "Writing SQL queries, designing normalized database schemas, and managing structured records in MySQL for reliable data storage and retrieval."
    },
    {
      step: "03",
      title: "Application & Web Development",
      description: "Building structured, responsive web pages with semantic HTML5 and CSS3, implementing client-side interactivity in JavaScript, and writing clean Python scripts."
    },
    {
      step: "04",
      title: "Source Code & Version Control",
      description: "Maintaining clean code repositories, tracking revision history, and managing collaborative workflows using Git and GitHub."
    }
  ],

  // Technical skills matching Tejas's resume accurately
  skills: [
    { name: "SQL", category: "Database Management", detail: "Queries, joins, filtering, aggregation, and reporting" },
    { name: "MySQL", category: "Database Management", detail: "Normalized schema design and structured record management" },
    { name: "Microsoft Excel", category: "Data Analysis", detail: "Data cleaning, formulas, summary tables, KPI dashboards" },
    { name: "Statistics", category: "Data Analysis", detail: "Quantitative methods, distributions, and pattern analysis" },
    { name: "Microsoft Office Suite", category: "Data Analysis", detail: "Structured documentation, reporting, and presentations" },
    { name: "Python", category: "Programming & Web", detail: "Clean scripting for problem-solving and data processing" },
    { name: "JavaScript", category: "Programming & Web", detail: "Client-side interactivity and dynamic UI logic" },
    { name: "HTML5", category: "Programming & Web", detail: "Semantic, structured, accessible web markup" },
    { name: "CSS3", category: "Programming & Web", detail: "Responsive layouts, theming, and modern styling" },
    { name: "Git", category: "Tools & Version Control", detail: "Branching, commits, and clean revision history" },
    { name: "GitHub", category: "Tools & Version Control", detail: "Repository hosting, collaboration, and GitHub Pages" },
    { name: "NumPy", category: "Python Libraries", detail: "Numerical arrays, vectorized math, and data prep" },
    { name: "Pandas", category: "Python Libraries", detail: "DataFrames, cleaning, grouping, and exploratory analysis" },
    { name: "Matplotlib", category: "Python Libraries", detail: "Charts, plots, and data visualization" },
    { name: "Seaborn", category: "Python Libraries", detail: "Statistical plotting and distribution visuals" }
  ],

  // Hero interactive dashboard widget datasets (illustrative demo data)
  heroDashboard: {
    revenue: {
      label: "Excel Sales Breakdown",
      kpi: "₹32.25L",
      delta: "27.85% Margin",
      period: "Excel Repo • 150 Orders (2025)",
      unit: "₹L",
      labels: ["Net Sales", "Total Cost", "Profit"],
      values: [32.25, 23.27, 8.98],
      sql: `SELECT
  COUNT(*) AS total_orders,
  ROUND(SUM(net_sales) / 100000.0, 2) AS net_sales_lakhs,
  ROUND(SUM(profit) / 100000.0, 2) AS profit_lakhs,
  ROUND(100.0 * SUM(profit) / SUM(net_sales), 2) AS margin_pct
FROM sales_2025;`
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

  // Projects: features Tejas's real GitHub projects first, plus editable starter templates.
  projects: [
    {
      id: "excel-sales-performance",
      title: "Excel Sales Performance Analysis Dashboard",
      category: "Excel & BI",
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
      id: "todo-list-app",
      title: "Interactive To-Do List Web App",
      category: "Web & JS",
      tags: ["HTML5", "CSS3", "JavaScript"],
      isSample: false,
      chartType: "line",
      chartSeries: [25, 42, 58, 70, 84, 92],
      chartLabels: ["Plan", "Markup", "Style", "Logic", "Polish", "Ship"],
      metricHighlight: "GitHub Repo",
      summary:
        "Built and published a clean client-side task management application demonstrating semantic HTML5, responsive CSS3, and interactive JavaScript DOM logic.",
      problem:
        "Wanted a straightforward browser-based tool to organize daily tasks quickly with clean responsiveness and zero external framework overhead.",
      approach:
        "Structured semantic HTML5 views, styled a responsive layout with CSS3, and implemented interactive task state handling in vanilla JavaScript, versioned on GitHub.",
      insights: [
        "Public repository hosted under github.com/Tejas142005/todo-list.",
        "Applies core web fundamentals directly matching B.Sc. IT coursework.",
        "Demonstrates clean Git version control and repository organization."
      ],
      codeLang: "JavaScript",
      codeSnippet: `// Example task creation handler pattern
function addTask(list, title) {
  const cleanTitle = title.trim();
  if (!cleanTitle) return list;
  return [...list, { id: Date.now(), title: cleanTitle, done: false }];
}`,
      repoUrl: "https://github.com/Tejas142005/todo-list",
      demoUrl: ""
    },
    {
      id: "ecommerce-sales",
      title: "E-Commerce Sales & Margin Analysis",
      category: "SQL",
      tags: ["SQL", "MySQL", "Excel"],
      isSample: true,
      chartType: "line",
      chartSeries: [42, 48, 46, 59, 66, 74, 71, 86],
      chartLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
      metricHighlight: "+18% margin insight",
      summary:
        "Starter SQL template showing how multi-category order, discount, and return tables can be analyzed to isolate profit versus revenue dilution.",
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
      id: "ab-test-eval",
      title: "Checkout Funnel & Statistics Study",
      category: "Statistics",
      tags: ["Statistics", "SQL", "Python"],
      isSample: true,
      chartType: "funnel",
      chartSeries: [100, 68, 39, 21, 9.4],
      chartLabels: ["Session", "Product", "Cart", "Checkout", "Order"],
      metricHighlight: "95% CI evaluation",
      summary:
        "Starter statistics template evaluating a simplified checkout flow using sample-size validation, two-proportion z-tests, and confidence intervals.",
      problem:
        "Before rolling out a redesigned checkout form, a team needs to confirm whether conversion lift is statistically reliable across user devices.",
      approach:
        "Verify randomization balance, compute conversion rates with 95% confidence intervals per variant, and audit mobile vs. desktop guardrail metrics.",
      insights: [
        "Check sample ratio mismatch first to rule out traffic-split bias.",
        "Separate mobile and desktop segments to uncover device-specific gains.",
        "Document clear launch vs. iterate recommendations backed by effect-size intervals."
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
