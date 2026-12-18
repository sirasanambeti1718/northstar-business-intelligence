# Northstar — Business Performance Intelligence Platform

A portfolio demonstration of a business-facing analytics web application built with Flask, Python, SQL-style data concepts, JavaScript, and Chart.js.

## Features
- Responsive dashboard layout with executive KPI cards
- Interactive monthly revenue trend, category mix, and regional comparison charts
- Region, category, and date-range filters
- Searchable data explorer and CSV export
- Metric guide explaining the calculations
- Flask JSON endpoints for dashboard data and filter metadata
- Synthetic sample data (not real company or customer information)

## Run locally

1. Install Python 3.9+.
2. Create and activate a virtual environment:
   - macOS/Linux: `python -m venv .venv && source .venv/bin/activate`
   - Windows PowerShell: `python -m venv .venv; .\.venv\Scripts\Activate.ps1`
3. Install dependencies: `pip install -r requirements.txt`
4. Start the app: `python app.py`
5. Open `http://127.0.0.1:5000`.

The chart library and web fonts are loaded from public CDNs, so an internet connection is required for those assets. The Flask app and sample data run locally.

## Project structure

- `app.py` — Flask routes and JSON API
- `templates/index.html` — application structure
- `static/styles.css` — responsive UI styling
- `static/app.js` — filters, charts, KPI calculations, table search, CSV export
- `data/business_performance.csv` — synthetic demo dataset

## Portfolio notes
This is an independent demonstration project. The sample dataset is synthetic and the project should be described as a portfolio build, not as production work for a prior employer. Before publishing, add your own screenshots, a short walkthrough, and any enhancements you personally implement.
