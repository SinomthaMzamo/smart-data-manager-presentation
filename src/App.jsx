import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, Github, Database, Zap, BarChart3, Code, CheckCircle, Upload } from 'lucide-react';

const SmartDataManagerPresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [powerAppFile, setPowerAppFile] = useState(null);

  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.name.endsWith(".msapp")) {
      setPowerAppFile(file);
    }
  };

  const slides = [
    // Slide 1: Title
    {
      title: "Smart Data Manager",
      component: () => (
        <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800">
          <div className="text-center space-y-8">
            <h1 className="text-7xl font-bold text-white mb-4">
              Smart Data Manager
            </h1>
            <p className="text-3xl text-blue-200">
              Low-Code Data Engineering & Analytics Platform
            </p>
            <div className="mt-12 space-y-4">
              <p className="text-2xl text-white font-semibold">
                Team: Ctrl + Alt + Elite
              </p>
              <div className="flex justify-center gap-8 text-xl text-blue-200">
                <p>Sinomtha Mzamo</p>
                <p>•</p>
                <p>Derek Gwekwerere</p>
              </div>
            </div>
            <div className="mt-12 flex items-center justify-center gap-3 text-blue-200">
              <Github size={24} />
              <a
                href="https://github.com/sinomthamzamo/smart-data-manager"
                className="hover:text-white transition-colors"
              >
                github.com/sinomthamzamo/smart-data-manager
              </a>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 2: Problem Statement
    {
      title: "The Challenge",
      component: () => (
        <div className="p-12 space-y-8">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            The Business Challenge
          </h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-red-900 mb-4">Problems</h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li>• Manual data entry prone to errors</li>
                <li>• Disconnected systems and spreadsheets</li>
                <li>• Time-consuming report generation</li>
                <li>• No real-time business insights</li>
                <li>• Data quality issues</li>
              </ul>
            </div>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-green-900 mb-4">
                Our Solution
              </h3>
              <ul className="space-y-3 text-lg text-gray-700">
                <li>• Low-code Power App for data management</li>
                <li>• Centralized Azure SQL database</li>
                <li>• Automated ETL pipeline with Python</li>
                <li>• Real-time Power BI dashboards</li>
                <li>• Built-in data validation & cleaning</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 bg-blue-50 p-6 rounded-lg">
            <p className="text-xl text-gray-700 italic">
              "A complete data management ecosystem that combines the speed of
              low-code development with the power of data engineering
              automation."
            </p>
          </div>
        </div>
      ),
    },

    // Slide 3: System Architecture
    {
      title: "Architecture",
      component: () => (
        <div className="p-12 space-y-6 h-full overflow-y-auto">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            System Architecture
          </h2>
          <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-blue-200">
            <div className="flex flex-col space-y-8">
              {/* Layer 1: Front End */}
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-purple-900 mb-4">
                  Presentation Layer
                </h3>
                <div className="flex justify-around">
                  <div className="text-center">
                    <div className="bg-white p-4 rounded-lg shadow mb-2">
                      <p className="font-semibold">Power App</p>
                    </div>
                    <p className="text-sm text-gray-600">CRUD Operations</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-white p-4 rounded-lg shadow mb-2">
                      <p className="font-semibold">Power BI</p>
                    </div>
                    <p className="text-sm text-gray-600">
                      Analytics & Reporting
                    </p>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center">
                <div className="text-4xl text-blue-500">↓</div>
              </div>

              {/* Layer 2: Data Layer */}
              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  Data Layer
                </h3>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                  <Database className="inline-block mb-2" size={32} />
                  <p className="font-semibold">Azure SQL Database</p>
                  <p className="text-sm text-gray-600">
                    Customers • Products • Orders • OrderItems
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex justify-center">
                <div className="text-4xl text-blue-500">↓</div>
              </div>

              {/* Layer 3: ETL Pipeline */}
              <div className="bg-gradient-to-r from-green-100 to-teal-100 p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-green-900 mb-4">
                  ETL Pipeline
                </h3>
                <div className="flex justify-around">
                  <div className="bg-white p-3 rounded-lg shadow text-center">
                    <p className="font-semibold text-sm">Extract</p>
                    <p className="text-xs text-gray-600">SQLAlchemy</p>
                  </div>
                  <div className="text-2xl text-green-600">→</div>
                  <div className="bg-white p-3 rounded-lg shadow text-center">
                    <p className="font-semibold text-sm">Transform</p>
                    <p className="text-xs text-gray-600">Pandas</p>
                  </div>
                  <div className="text-2xl text-green-600">→</div>
                  <div className="bg-white p-3 rounded-lg shadow text-center">
                    <p className="font-semibold text-sm">Load</p>
                    <p className="text-xs text-gray-600">Star Schema</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 4: Database Schema
    {
      title: "Database Schema",
      component: () => (
        <div className="p-12 space-y-6">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            Database Schema
          </h2>
          <div className="grid grid-cols-2 gap-6">
            {/* Customers */}
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                <Database size={24} />
                Customers
              </h3>
              <div className="bg-white rounded p-4 space-y-2 text-sm font-mono">
                <div className="flex justify-between">
                  <span className="text-purple-600">customer_id</span>
                  <span className="text-gray-500">PK</span>
                </div>
                <div>first_name</div>
                <div>last_name</div>
                <div>email (UNIQUE)</div>
                <div>phone</div>
                <div>created_at</div>
              </div>
            </div>

            {/* Products */}
            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-green-900 mb-4 flex items-center gap-2">
                <Database size={24} />
                Products
              </h3>
              <div className="bg-white rounded p-4 space-y-2 text-sm font-mono">
                <div className="flex justify-between">
                  <span className="text-purple-600">product_id</span>
                  <span className="text-gray-500">PK</span>
                </div>
                <div>product_name</div>
                <div>description</div>
                <div>price</div>
                <div>stock_quantity</div>
                <div>category</div>
                <div>created_at</div>
              </div>
            </div>

            {/* Orders */}
            <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-purple-900 mb-4 flex items-center gap-2">
                <Database size={24} />
                Orders
              </h3>
              <div className="bg-white rounded p-4 space-y-2 text-sm font-mono">
                <div className="flex justify-between">
                  <span className="text-purple-600">order_id</span>
                  <span className="text-gray-500">PK</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-600">customer_id</span>
                  <span className="text-gray-500">FK</span>
                </div>
                <div>order_date</div>
                <div>total_amount</div>
                <div>status</div>
              </div>
            </div>

            {/* OrderItems */}
            <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-6">
              <h3 className="text-2xl font-bold text-orange-900 mb-4 flex items-center gap-2">
                <Database size={24} />
                OrderItems
              </h3>
              <div className="bg-white rounded p-4 space-y-2 text-sm font-mono">
                <div className="flex justify-between">
                  <span className="text-purple-600">order_item_id</span>
                  <span className="text-gray-500">PK</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-600">order_id</span>
                  <span className="text-gray-500">FK</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-600">product_id</span>
                  <span className="text-gray-500">FK</span>
                </div>
                <div>quantity</div>
                <div>price</div>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 5: Power App Demo
    {
      title: "Power App",
      component: () => (
        <div className="p-12 space-y-6">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            Power App - CRUD Interface
          </h2>

          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mb-6">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">
              Features Implemented
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-600 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-lg">Create Records</p>
                  <p className="text-gray-600">
                    Form-based data entry with validation
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-600 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-lg">Read & Search</p>
                  <p className="text-gray-600">
                    Browse and filter existing records
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-600 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-lg">Update Entries</p>
                  <p className="text-gray-600">
                    Edit existing customer and order data
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-600 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-lg">
                    Delete with Confirmation
                  </p>
                  <p className="text-gray-600">
                    Safe deletion with user prompts
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-gray-300 rounded-lg p-8 text-center">
            {powerAppFile ? (
              <div className="space-y-4">
                <CheckCircle
                  className="inline-block text-green-600"
                  size={48}
                />
                <p className="text-xl font-semibold text-gray-700">
                  Power App Loaded: {powerAppFile.name}
                </p>
                {/* <p className="text-gray-500">
                  Screenshot or demo would appear here
                </p> */}
                <a
                  href="https://apps.powerapps.com/play/e/6c977ef8-0f7a-e281-a2f5-107e22d9a243/a/945e41ae-77dc-4c2e-ba2b-e9217090244f?tenantId=a3f14f21-237f-4028-b978-425eb768a716&hint=89c0da63-2217-4ecd-b3d4-0f52be17fb46&sourcetime=1764754478426"
                  class="inline-block px-4 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition"
                >
                  View Power App Demo
                </a>
              </div>
            ) : (
              <div className="space-y-4">
                <Upload className="inline-block text-blue-600" size={48} />
                <p className="text-xl font-semibold text-gray-700">
                  Upload Power App File (.msapp)
                </p>
                <input
                  type="file"
                  accept=".msapp"
                  onChange={handleFileUpload}
                  className="block mx-auto mt-4 text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                <p className="text-gray-500 mt-4">
                  Placeholder: Add screenshots of your Power App here
                </p>
              </div>
            )}
          </div>
        </div>
      ),
    },

    // Slide 6: ETL Pipeline - Extract
    {
      title: "ETL - Extract",
      component: () => (
        <div className="p-12 space-y-6">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            ETL Pipeline: Extract
          </h2>
          <div className="bg-gray-900 rounded-lg p-6 text-sm font-mono text-green-400 overflow-auto max-h-96">
            <pre>{`# extract.py - Database Extraction Layer

import pandas as pd
from sqlalchemy import text
from .db import get_engine

def extract_table(table_name, preview_rows=5):
    """
    Extracts data from Azure SQL Server into pandas DataFrame.
    
    Args:
        table_name (str): Name of the table to extract
        preview_rows (int): Number of rows to preview
    
    Returns:
        pd.DataFrame: Extracted data
    """
    engine = get_engine()
    
    try:
        query = text(f"SELECT * FROM {table_name}")
        df = pd.read_sql(query, engine)

        if df.empty:
            print(f"⚠️ Table '{table_name}' is empty.")
        else:
            print(f"✅ Table '{table_name}' extracted successfully")
        
        return df

    except Exception as e:
        print(f"❌ Failed to extract table '{table_name}': {e}")
        return pd.DataFrame()

# Usage Example:
customers_df = extract_table("Customers")
products_df = extract_table("Products")
orders_df = extract_table("Orders")
order_items_df = extract_table("OrderItems")`}</pre>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-lg">
              <strong>Key Features:</strong>
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mt-2">
              <li>Secure connection using SQLAlchemy ORM</li>
              <li>Environment variables for credentials (.env file)</li>
              <li>Error handling with graceful fallbacks</li>
              <li>Preview logging for debugging</li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 7: ETL Pipeline - Clean & Transform
    {
      title: "ETL - Transform",
      component: () => (
        <div className="p-12 space-y-6">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            ETL Pipeline: Clean & Transform
          </h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-2xl font-bold text-purple-900 mb-4">
                Data Cleaning
              </h3>
              <div className="bg-gray-900 rounded-lg p-4 text-xs font-mono text-green-400 overflow-auto max-h-64">
                <pre>{`def clean_customers(df):
    # Remove duplicates
    df = df.drop_duplicates(
        subset=["email"], 
        keep="first"
    )
    
    # Normalize email
    df["email"] = df["email"]
        .str.strip()
        .str.lower()
    
    # Validate email format
    pattern = r"^[\\w\\.-]+@[\\w\\.-]+\\.\\w+$"
    df = df[df["email"]
        .str.match(pattern, na=False)]
    
    # Derived field
    df["full_name"] = 
        df["first_name"] + " " + 
        df["last_name"]
    
    return df`}</pre>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-purple-900 mb-4">
                Star Schema Transform
              </h3>
              <div className="bg-gray-900 rounded-lg p-4 text-xs font-mono text-green-400 overflow-auto max-h-64">
                <pre>{`def build_dim_date(orders_df):
    """Date dimension from orders"""
    dates = pd.to_datetime(
        orders_df["order_date"]
    ).dt.date.dropna().unique()
    
    df = pd.DataFrame({
        "date": pd.to_datetime(dates)
    })
    
    df["date_key"] = df["date"]
        .dt.strftime("%Y%m%d")
        .astype(int)
    df["year"] = df["date"].dt.year
    df["quarter"] = df["date"].dt.quarter
    df["month"] = df["date"].dt.month
    df["day_name"] = df["date"]
        .dt.day_name()
    
    return df`}</pre>
              </div>
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg mt-4">
            <p className="text-lg">
              <strong>Cleaning Operations:</strong>
            </p>
            <div className="grid grid-cols-3 gap-4 mt-2">
              <div className="text-center">
                <p className="font-semibold text-purple-900">
                  Email Validation
                </p>
                <p className="text-sm text-gray-600">
                  Dropped 10 invalid emails
                </p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-purple-900">
                  Price Correction
                </p>
                <p className="text-sm text-gray-600">Fixed negative values</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-purple-900">
                  Date Normalization
                </p>
                <p className="text-sm text-gray-600">Standardized formats</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 8: ETL Pipeline - Load
    {
      title: "ETL - Load",
      component: () => (
        <div className="p-12 space-y-6">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            ETL Pipeline: Load to Star Schema
          </h2>
          <div className="bg-gray-900 rounded-lg p-6 text-sm font-mono text-green-400 overflow-auto max-h-80">
            <pre>{`# load.py - Loading to Star Schema

def load_transformed_schema(
    dim_customers, dim_products, dim_date,
    fact_orders, fact_order_items,
    mode="replace"
):
    """
    Loads all transformed tables into Azure SQL Server 
    in correct foreign key dependency order.
    
    Args:
        mode (str): "replace" or "append"
    """
    logger.info("=== Starting Load Phase ===")

    # Load Dimensions first (no FK dependencies)
    load_table(dim_customers, "DimCustomers", if_exists=mode)
    load_table(dim_products, "DimProducts", if_exists=mode)
    load_table(dim_date, "DimDate", if_exists=mode)

    # Load Facts afterwards (depend on dimensions)
    load_table(fact_orders, "FactOrders", if_exists=mode)
    load_table(fact_order_items, "FactOrderItems", if_exists=mode)

    logger.info("=== Load Phase Complete ===")


# Actual Log Output:
# 2025-11-24 17:39:06 - INFO - Loading 'DimCustomers' (40 rows)...
# 2025-11-24 17:39:07 - INFO - Successfully loaded table: DimCustomers
# 2025-11-24 17:39:07 - INFO - Loading 'DimProducts' (18 rows)...
# 2025-11-24 17:39:08 - INFO - Successfully loaded table: DimProducts
# 2025-11-24 17:39:08 - INFO - Loading 'FactOrders' (300 rows)...
# 2025-11-24 17:39:09 - INFO - Successfully loaded table: FactOrders
# 2025-11-24 17:39:09 - INFO - Loading 'FactOrderItems' (921 rows)...
# 2025-11-24 17:39:10 - INFO - Successfully loaded table: FactOrderItems`}</pre>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-lg">
              <strong>Loading Strategy:</strong>
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2 mt-2">
              <li>Dimensions loaded first (no foreign key violations)</li>
              <li>Comprehensive logging to file and console</li>
              <li>Support for both replace and incremental append modes</li>
              <li>Transaction safety with SQLAlchemy</li>
            </ul>
          </div>
        </div>
      ),
    },

    // Slide 9: Dashboard Insights
    {
      title: "Dashboard",
      component: () => (
        <div className="p-12 space-y-6">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            Daily Sales Dashboard - Key Insights
          </h2>
          <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-blue-200">
            <div className="grid grid-cols-3 gap-6 mb-6">
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6 rounded-lg text-center">
                <p className="text-4xl font-bold">62%</p>
                <p className="text-lg mt-2">Mobile Revenue Share</p>
                <p className="text-sm opacity-90 mt-1">
                  R2.24M in category sales
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-6 rounded-lg text-center">
                <p className="text-4xl font-bold">R3.6M</p>
                <p className="text-lg mt-2">Total Revenue (Q2 2025)</p>
                <p className="text-sm opacity-90 mt-1">Across all categories</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-700 text-white p-6 rounded-lg text-center">
                <p className="text-4xl font-bold">iPhone 13</p>
                <p className="text-lg mt-2">Top Product</p>
                <p className="text-sm opacity-90 mt-1">
                  Highest revenue generator
                </p>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg space-y-4">
              <h3 className="text-2xl font-bold text-blue-900">
                Strategic Insights
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-lg text-purple-900 mb-2">
                    📱 Mobile Dominance
                  </h4>
                  <p className="text-gray-700">
                    Mobile devices drive 62% of total revenue. Focus inventory
                    and marketing efforts here.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-purple-900 mb-2">
                    📊 Category Balance
                  </h4>
                  <p className="text-gray-700">
                    Appliances (16%) and Computing (13%) show growth potential -
                    consider promotional strategies.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-purple-900 mb-2">
                    📈 Revenue Trends
                  </h4>
                  <p className="text-gray-700">
                    Peak sales observed mid-month. Optimize stock levels and
                    staffing accordingly.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-purple-900 mb-2">
                    🎯 Product Performance
                  </h4>
                  <p className="text-gray-700">
                    Premium products (iPhone, Samsung) outperform budget options
                    - quality over quantity strategy validated.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 10: Automation Strategy
    //     {
    //       title: "Automation",
    //       component: () => (
    //         <div className="p-12 space-y-6 h-full overflow-y-auto">
    //           <h2 className="text-5xl font-bold text-blue-900 mb-8">
    //             Automation Implementation
    //           </h2>
    //           <div className="grid grid-cols-2 gap-6">
    //             {/* Option 1: Python Scheduled Scripts */}
    //             <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-400 rounded-lg p-6">
    //               <div className="flex items-center gap-3 mb-4">
    //                 <Zap className="text-green-700" size={32} />
    //                 <h3 className="text-2xl font-bold text-green-900">
    //                   Option 1: Python Scheduling
    //                 </h3>
    //               </div>
    //               <div className="space-y-4">
    //                 <div className="bg-white rounded-lg p-4">
    //                   <p className="font-semibold text-lg text-gray-800 mb-2">
    //                     Tools
    //                   </p>
    //                   <ul className="text-gray-700 space-y-1 text-sm">
    //                     <li>• Linux: Cron jobs</li>
    //                     <li>• Windows: Task Scheduler</li>
    //                     <li>• Cloud: Azure Functions</li>
    //                   </ul>
    //                 </div>
    //                 <div className="bg-white rounded-lg p-4">
    //                   <p className="font-semibold text-lg text-gray-800 mb-2">
    //                     Implementation
    //                   </p>
    //                   <div className="bg-gray-900 text-green-400 font-mono text-xs p-3 rounded">
    //                     <pre>{`# Cron job example
    // # Daily at 2 AM
    // 0 2 * * * python run_etl.py

    // # Azure Function trigger
    // schedule = "0 0 2 * * *"  # Daily`}</pre>
    //                   </div>
    //                 </div>
    //                 <div className="bg-green-100 rounded-lg p-3">
    //                   <p className="font-semibold text-green-900">Pros</p>
    //                   <p className="text-sm text-gray-700">
    //                     Full control, language flexibility, custom logic
    //                   </p>
    //                 </div>
    //               </div>
    //             </div>

    //             {/* Option 2: Power Automate */}
    //             <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-400 rounded-lg p-6">
    //               <div className="flex items-center gap-3 mb-4">
    //                 <Zap className="text-blue-700" size={32} />
    //                 <h3 className="text-2xl font-bold text-blue-900">
    //                   Option 2: Power Automate
    //                 </h3>
    //               </div>
    //               <div className="space-y-4">
    //                 <div className="bg-white rounded-lg p-4">
    //                   <p className="font-semibold text-lg text-gray-800 mb-2">
    //                     Features
    //                   </p>
    //                   <ul className="text-gray-700 space-y-1 text-sm">
    //                     <li>• Visual workflow designer</li>
    //                     <li>• Native Power Platform integration</li>
    //                     <li>• 400+ pre-built connectors</li>
    //                   </ul>
    //                 </div>
    //                 <div className="bg-white rounded-lg p-4">
    //                   <p className="font-semibold text-lg text-gray-800 mb-2">
    //                     Triggers
    //                   </p>
    //                   <ul className="text-gray-700 space-y-1 text-sm">
    //                     <li>• Scheduled (daily/weekly)</li>
    //                     <li>• Event-based (new records)</li>
    //                     <li>• Manual trigger</li>
    //                   </ul>
    //                 </div>
    //                 <div className="bg-blue-100 rounded-lg p-3">
    //                   <p className="font-semibold text-blue-900">Pros</p>
    //                   <p className="text-sm text-gray-700">
    //                     Low-code, integrated monitoring, easy maintenance
    //                   </p>
    //                 </div>
    //               </div>
    //             </div>
    //           </div>

    //           {/* Hybrid Approach */}
    //           <div className="bg-purple-50 border-2 border-purple-400 rounded-lg p-6 mt-6">
    //             <h3 className="text-2xl font-bold text-purple-900 mb-4">
    //               ✨ Recommended: Hybrid Approach
    //             </h3>
    //             <div className="grid grid-cols-3 gap-4">
    //               <div className="bg-white rounded-lg p-4 text-center">
    //                 <p className="font-semibold text-lg mb-2">Python ETL</p>
    //                 <p className="text-sm text-gray-600">
    //                   Complex transformations & data cleaning
    //                 </p>
    //               </div>
    //               <div className="text-4xl text-purple-600 flex items-center justify-center">
    //                 +
    //               </div>
    //               <div className="bg-white rounded-lg p-4 text-center">
    //                 <p className="font-semibold text-lg mb-2">Power Automate</p>
    //                 <p className="text-sm text-gray-600">
    //                   Orchestration & notifications
    //                 </p>
    //               </div>
    //             </div>
    //             <p className="mt-4 text-center text-gray-700 italic">
    //               "Use Power Automate to trigger Python scripts and handle business
    //               notifications"
    //             </p>
    //           </div>
    //         </div>
    //       ),
    //     },

    // Slide 11: Strategic Decision
    {
      title: "Strategic Decision",
      component: () => (
        <div className="p-12 space-y-8">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            Strategic Decision: Quality Over Quantity
          </h2>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-yellow-900 mb-3">
              Why One Dashboard?
            </h3>
            <p className="text-lg text-gray-700">
              Instead of building multiple incomplete dashboards, we focused on
              delivering one production-ready, insight-driven analytics solution
              that demonstrates the full capabilities of our ETL pipeline and
              data engineering skills.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6">
              <h4 className="text-xl font-bold text-red-900 mb-4">
                ❌ Avoided
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Multiple half-finished dashboards</li>
                <li>• Surface-level implementations</li>
                <li>• Untested data pipelines</li>
                <li>• Missing business insights</li>
                <li>• Poor data quality</li>
              </ul>
            </div>
            <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6">
              <h4 className="text-xl font-bold text-green-900 mb-4">
                ✅ Delivered
              </h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Complete ETL pipeline (tested)</li>
                <li>• Star schema data warehouse</li>
                <li>• Actionable business insights</li>
                <li>• Robust data cleaning (15% corrupt data handled)</li>
                <li>• Production-ready dashboard</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-xl text-gray-700 italic text-center">
              "This approach demonstrates real-world prioritization and
              engineering discipline— delivering working software that provides
              business value."
            </p>
          </div>
        </div>
      ),
    },

    // Slide 12: Challenges & Learnings
    {
      title: "Challenges",
      component: () => (
        <div className="p-12 space-y-6 h-full overflow-y-auto">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            Challenges & Key Learnings
          </h2>

          <div className="space-y-6">
            <div className="bg-white border-l-4 border-red-500 p-6 rounded-lg shadow">
              <h3 className="text-2xl font-bold text-red-900 mb-3">
                🔧 Challenge: Data Quality Issues
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Problem:</strong> 15% of seeded data contained
                intentional corruption (negative prices, invalid emails, future
                dates)
              </p>
              <p className="text-gray-700">
                <strong>Solution:</strong> Implemented comprehensive cleaning
                layer with validation, normalization, and logging. All corrupt
                records identified and corrected before loading.
              </p>
            </div>

            <div className="bg-white border-l-4 border-orange-500 p-6 rounded-lg shadow">
              <h3 className="text-2xl font-bold text-orange-900 mb-3">
                🔄 Challenge: Foreign Key Dependencies
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Problem:</strong> Loading fact tables before dimensions
                caused FK constraint violations
              </p>
              <p className="text-gray-700">
                <strong>Solution:</strong> Implemented proper load order
                (dimensions first, facts second) with transaction management and
                comprehensive error handling.
              </p>
            </div>

            <div className="bg-white border-l-4 border-yellow-500 p-6 rounded-lg shadow">
              <h3 className="text-2xl font-bold text-yellow-900 mb-3">
                📊 Challenge: Star Schema Design
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Problem:</strong> Transitioning from normalized OLTP
                schema to denormalized analytics schema
              </p>
              <p className="text-gray-700">
                <strong>Solution:</strong> Built proper dimension and fact
                tables with surrogate keys (date_key) for optimal query
                performance in Power BI.
              </p>
            </div>

            <div className="bg-white border-l-4 border-green-500 p-6 rounded-lg shadow">
              <h3 className="text-2xl font-bold text-green-900 mb-3">
                ⏱️ Learning: Time Management
              </h3>
              <p className="text-gray-700">
                Prioritizing one complete dashboard over multiple incomplete
                ones taught us the importance of scope management and delivering
                production-ready solutions.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 13: Live Demo
    {
      title: "Live Demo",
      component: () => (
        <div className="p-12 space-y-6 h-full overflow-y-auto">
          <h2 className="text-5xl font-bold text-blue-900 mb-8 text-center">
            Live Demo
          </h2>

          <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-lg p-8 space-y-6">
            <div className="text-center mb-8">
              <BarChart3
                className="inline-block text-blue-700 mb-4"
                size={64}
              />
              <h3 className="text-3xl font-bold text-gray-800">
                Demonstration Flow
              </h3>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-lg p-6 border-l-4 border-blue-500">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <p className="font-bold text-lg">
                      Power App CRUD Operations
                    </p>
                    <p className="text-gray-600">
                      Create new customer → Add order → View in gallery
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border-l-4 border-purple-500">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <p className="font-bold text-lg">Run ETL Pipeline</p>
                    <p className="text-gray-600">
                      Execute:{" "}
                      <code className="bg-gray-100 px-2 py-1 rounded">
                        python -m smart_data_manager_package.run_etl_pipeline
                      </code>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border-l-4 border-green-500">
                <div className="flex items-center gap-4">
                  <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-bold text-lg">View Transformed Data</p>
                    <p className="text-gray-600">
                      Check star schema tables in Azure Data Studio
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border-l-4 border-yellow-500">
                <div className="flex items-center gap-4">
                  <div className="bg-yellow-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                    4
                  </div>
                  <div>
                    <p className="font-bold text-lg">
                      Refresh Power BI Dashboard
                    </p>
                    <p className="text-gray-600">
                      See updated metrics and insights in real-time
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-6 rounded-lg mt-6">
              <p className="text-center text-lg text-gray-700">
                <strong>Demo Time:</strong> ~5 minutes |{" "}
                <strong>Questions:</strong> 5 minutes remaining
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 14: Technical Stack Summary
    {
      title: "Tech Stack",
      component: () => (
        <div className="p-12 space-y-6">
          <h2 className="text-5xl font-bold text-blue-900 mb-8">
            Technology Stack
          </h2>

          <div className="grid grid-cols-3 gap-6">
            {/* Low-Code Platform */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-lg p-6">
              <h3 className="text-xl font-bold text-purple-900 mb-4">
                Low-Code Platform
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>Power Apps</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>Power BI</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>Power Automate (planned)</span>
                </li>
              </ul>
            </div>

            {/* Database & Cloud */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-lg p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-4">
                Database & Cloud
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>Azure SQL Database</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>Azure Data Studio</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>Star Schema Design</span>
                </li>
              </ul>
            </div>

            {/* Python Ecosystem */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-lg p-6">
              <h3 className="text-xl font-bold text-green-900 mb-4">
                Python Ecosystem
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>pandas (data manipulation)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>SQLAlchemy (ORM)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-600" />
                  <span>python-dotenv (config)</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Development Tools */}
          <div className="bg-white border-2 border-gray-300 rounded-lg p-6 mt-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Development Tools & Practices
            </h3>
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Code className="inline-block text-blue-600 mb-2" size={32} />
                <p className="font-semibold">Git/GitHub</p>
                <p className="text-sm text-gray-600">Version Control</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Database
                  className="inline-block text-purple-600 mb-2"
                  size={32}
                />
                <p className="font-semibold">Virtual Env</p>
                <p className="text-sm text-gray-600">Dependency Isolation</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Zap className="inline-block text-yellow-600 mb-2" size={32} />
                <p className="font-semibold">Logging</p>
                <p className="text-sm text-gray-600">Debug & Monitor</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <CheckCircle
                  className="inline-block text-green-600 mb-2"
                  size={32}
                />
                <p className="font-semibold">Documentation</p>
                <p className="text-sm text-gray-600">README & Diagrams</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 15: Q&A Preparation
    // {
    //   title: "Q&A",
    //   component: () => (
    //     <div className="p-12 space-y-6 h-full overflow-y-auto">
    //       <h2 className="text-5xl font-bold text-blue-900 mb-8">
    //         Common Questions & Answers
    //       </h2>

    //       <div className="space-y-4">
    //         <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
    //           <p className="font-bold text-lg text-blue-900 mb-2">
    //             Q: Why Azure SQL instead of local SQL Server?
    //           </p>
    //           <p className="text-gray-700">
    //             A: Cloud-based ensures accessibility from anywhere, built-in
    //             backup/recovery, scalability, and seamless Power Platform
    //             integration without VPN setup.
    //           </p>
    //         </div>

    //         <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg">
    //           <p className="font-bold text-lg text-purple-900 mb-2">
    //             Q: How do you handle data corruption in production?
    //           </p>
    //           <p className="text-gray-700">
    //             A: Our cleaning layer validates all inputs (email regex, price
    //             ranges, date boundaries). Invalid records are logged and either
    //             corrected automatically or flagged for manual review.
    //           </p>
    //         </div>

    //         <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
    //           <p className="font-bold text-lg text-green-900 mb-2">
    //             Q: What's the ETL pipeline execution time?
    //           </p>
    //           <p className="text-gray-700">
    //             A: For our dataset (300 orders, 921 items): ~7 seconds total.
    //             Extract: 2s | Transform: 1s | Load: 4s. Scales linearly with
    //             data volume.
    //           </p>
    //         </div>

    //         <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg">
    //           <p className="font-bold text-lg text-yellow-900 mb-2">
    //             Q: Can this be extended to other business domains?
    //           </p>
    //           <p className="text-gray-700">
    //             A: Absolutely! The architecture is domain-agnostic. Just swap
    //             table schemas and update cleaning rules. The ETL pattern remains
    //             the same.
    //           </p>
    //         </div>

    //         <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
    //           <p className="font-bold text-lg text-red-900 mb-2">
    //             Q: What about security and access control?
    //           </p>
    //           <p className="text-gray-700">
    //             A: Environment variables for credentials (.env), Azure SQL
    //             firewall rules, Power Apps role-based access control, and no
    //             credentials in Git (via .gitignore).
    //           </p>
    //         </div>

    //         <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-lg">
    //           <p className="font-bold text-lg text-indigo-900 mb-2">
    //             Q: Future improvements?
    //           </p>
    //           <p className="text-gray-700">
    //             A: (1) Implement automation scheduling (2) Add more dashboards
    //             (customer segments, inventory) (3) Real-time streaming with
    //             Azure Event Hubs (4) ML-powered demand forecasting
    //           </p>
    //         </div>
    //       </div>
    //     </div>
    //   ),
    // },

    // Slide 16: Thank You
    {
      title: "Thank You",
      component: () => (
        <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800">
          <div className="text-center space-y-8">
            <h1 className="text-7xl font-bold text-white mb-4">Thank You!</h1>
            <p className="text-3xl text-blue-200">Questions?</p>

            <div className="mt-12 space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 space-y-4">
                <p className="text-2xl text-white font-semibold">
                  Team: Ctrl + Alt + Elite
                </p>
                <div className="flex justify-center gap-8 text-xl text-blue-200">
                  <p>Sinomtha Mzamo</p>
                  <p>•</p>
                  <p>Derek Gwekwerere</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 text-blue-200">
                <div className="flex items-center gap-3">
                  <Github size={24} />
                  <a
                    href="https://github.com/sinomthamzamo/smart-data-manager"
                    className="hover:text-white transition-colors text-lg"
                  >
                    github.com/sinomthamzamo/smart-data-manager
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Database size={24} />
                  <span className="text-lg">
                    Azure SQL Database • Power Platform • Python ETL
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-12 text-blue-300 text-lg">
              <p>Project Y - Week 2: Smart Data Manager</p>
              <p className="text-sm mt-2">November 2025</p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Smart Data Manager</h1>
          <span className="text-sm opacity-90">Team: Ctrl + Alt + Elite</span>
        </div>
        <div className="flex items-center gap-6">
          <button
            onClick={() => setIsTimerRunning(!isTimerRunning)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
              isTimerRunning
                ? "bg-red-500 hover:bg-red-600"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            <Clock size={20} />
            {formatTime(elapsedTime)} / 15:00
          </button>
          <button
            onClick={() => {
              setElapsedTime(0);
              setIsTimerRunning(false);
            }}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-semibold transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 relative overflow-hidden bg-white">
        {slides[currentSlide].component()}
      </div>

      {/* Footer Navigation */}
      <div className="bg-gray-800 text-white p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentSlide === index
                    ? "bg-blue-500 w-8"
                    : "bg-gray-500 hover:bg-gray-400"
                }`}
                title={slides[index].title}
              />
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm">
              Slide {currentSlide + 1} of {slides.length}
            </span>
            <button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
            >
              Next
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartDataManagerPresentation;