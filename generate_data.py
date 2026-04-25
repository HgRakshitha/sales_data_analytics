import pandas as pd
import numpy as np
from datetime import datetime, timedelta

# Set seed for reproducibility
np.random.seed(42)

# Parameters
n_rows = 1000
start_date = datetime(2023, 1, 1)

# Generate data
data = {
    'order_id': [f'ORD-{1000+i}' for i in range(n_rows)],
    'order_date': [(start_date + timedelta(days=np.random.randint(0, 450))).strftime('%Y-%m-%d') for i in range(n_rows)],
    'customer_id': [f'CUST-{np.random.randint(1, 200)}' for i in range(n_rows)],
    'product_id': [f'PROD-{np.random.randint(1, 50)}' for i in range(n_rows)],
    'category': np.random.choice(['Electronics', 'Furniture', 'Clothing', 'Beauty', 'Home Decor'], n_rows),
    'region': np.random.choice(['North', 'South', 'East', 'West', 'Central'], n_rows),
    'units_sold': np.random.randint(1, 10, n_rows),
    'unit_price': np.random.uniform(20, 500, n_rows).round(2)
}

df = pd.DataFrame(data)
df['revenue'] = (df['units_sold'] * df['unit_price']).round(2)
df['profit'] = (df['revenue'] * np.random.uniform(0.1, 0.4, n_rows)).round(2)

# Save to CSV
df.to_csv('data/sales_data.csv', index=False)
print("Generated data/sales_data.csv")
