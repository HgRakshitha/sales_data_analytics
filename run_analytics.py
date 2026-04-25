import sqlite3
import pandas as pd
import sys

def run_queries():
    try:
        conn = sqlite3.connect('data/sales_analytics.db')
        
        with open('data/analytics_queries.sql', 'r') as f:
            sql_content = f.read()
        
        # Split queries by semicolon, handling comments
        queries = sql_content.split(';')
        
        for i, query in enumerate(queries):
            query = query.strip()
            if not query:
                continue
                
            print("\n" + "="*60)
            # Find the comment above the query for a title
            title = "Result"
            # Execute
            try:
                df = pd.read_sql_query(query, conn)
                print(f"OUTPUT FOR QUERY {i+1}:")
                if df.empty:
                    print("Query returned no results.")
                else:
                    print(df.head(15).to_string(index=False))
            except Exception as e:
                # If it's just a comment block, skip it quietly
                if "SELECT" in query.upper():
                    print(f"Error executing Query {i+1}: {e}")
                
        conn.close()
    except Exception as e:
        print(f"Fatal error: {e}")

if __name__ == "__main__":
    run_queries()
