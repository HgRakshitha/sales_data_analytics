import sqlite3
import pandas as pd
import os

# Paths
csv_path = 'data/sales_data.csv'
db_path = 'data/sales_analytics.db'

def setup_database():
    print(f"Connecting to {db_path}...")
    conn = sqlite3.connect(db_path)
    
    # 1. Load Sales Data
    print("Loading sales data from CSV...")
    df = pd.read_csv(csv_path)
    df.to_sql('sales_data', conn, if_exists='replace', index=False)
    
    # 2. Create Regional Performance Table (for variance analysis)
    print("Creating regional performance targets...")
    regional_data = {
        'region': ['North', 'South', 'East', 'West', 'Central'],
        'target_revenue': [60000, 50000, 65000, 58000, 40000]
    }
    rdf = pd.DataFrame(regional_data)
    rdf.to_sql('regional_performance', conn, if_exists='replace', index=False)
    
    print("Database setup complete! Tables created: sales_data, regional_performance")
    conn.close()

if __name__ == "__main__":
    if not os.path.exists('data'):
        os.makedirs('data')
    setup_database()
