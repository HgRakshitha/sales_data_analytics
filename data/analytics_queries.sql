-- Sales Data Analytics SQL Queries (SQLite Compatible)
-- Purpose: Technical round preparation and data insights

-- 1. Revenue Trends (Monthly)
SELECT 
    strftime('%Y-%m', order_date) AS month,
    SUM(revenue) AS total_revenue,
    SUM(profit) AS total_profit
FROM sales_data
GROUP BY 1
ORDER BY 1;

-- 2. Top 20% Products Generating 80% Revenue (Pareto Principle)
WITH ProductRevenue AS (
    SELECT 
        product_id,
        SUM(revenue) as revenue,
        PERCENT_RANK() OVER (ORDER BY SUM(revenue) DESC) as revenue_rank
    FROM sales_data
    GROUP BY product_id
)
SELECT * FROM ProductRevenue
WHERE revenue_rank <= 0.20;

-- 3. Region-wise Performance vs Target
SELECT 
    s.region,
    SUM(s.revenue) AS actual_revenue,
    rp.target_revenue AS target,
    ((SUM(s.revenue) - rp.target_revenue) / rp.target_revenue) * 100 AS variance_pct
FROM sales_data s
JOIN regional_performance rp ON s.region = rp.region
GROUP BY s.region;

-- 4. Customer Segmentation (RFM Analysis)
WITH RFM AS (
    SELECT 
        customer_id,
        MAX(order_date) as last_order,
        COUNT(order_id) as frequency,
        SUM(revenue) as monetary
    FROM sales_data
    GROUP BY customer_id
)
SELECT 
    customer_id,
    CASE 
        WHEN frequency > 7 AND monetary > 3000 THEN 'Champions'
        WHEN frequency > 4 THEN 'Loyal Customers'
        WHEN monetary > 1500 THEN 'High Spenders'
        ELSE 'At Risk'
    END as segment
FROM RFM
LIMIT 10; -- Limit for display

-- 5. Monthly Growth Rate
WITH MonthlyRev AS (
    SELECT 
        strftime('%Y-%m', order_date) as month,
        SUM(revenue) as rev
    FROM sales_data
    GROUP BY 1
)
SELECT 
    month,
    rev,
    LAG(rev) OVER (ORDER BY month) as prev_rev,
    ((rev - LAG(rev) OVER (ORDER BY month)) / LAG(rev) OVER (ORDER BY month)) * 100 as growth_pct
FROM MonthlyRev;
