# Northstar – Business Performance Dashboard

I built this project to explore how business performance data can be presented in a simple dashboard that people can actually use.

The dashboard works with monthly sample data and provides a view of revenue, orders, customers and units across different regions and business categories.

### What it does

- Shows key figures for revenue, orders, customers and average order value.
- Tracks monthly revenue.
- Compares revenue across regions and categories.
- Allows users to filter results by region, category and date range.
- Includes a searchable table with the underlying records.
- Allows filtered records to be exported as a CSV file.
- Provides a short guide explaining the metrics used in the dashboard.

### How it works

The application is built with Python and Flask. Flask reads the CSV file and provides the records through API endpoints. JavaScript uses that data to update the dashboard, calculate the displayed figures and render the charts.

The interface is built with HTML and CSS, with Chart.js used for the visualizations.

### Technologies

- Python
- Flask
- JavaScript
- HTML5 and CSS3
- Chart.js
- CSV

### Project structure

```text
northstar-business-intelligence/
│
├── app.py
├── requirements.txt
│
├── data/
│   └── business_performance.csv
│
├── templates/
│   └── index.html
│
└── static/
    ├── app.js
    └── styles.css
```

### Run locally

1. Install Python.
2. Download or clone this repository.
3. Open the project folder in a terminal.
4. Install the required packages:

```bash
pip install -r requirements.txt
```

5. Start the application:

```bash
python app.py
```

6. Open `http://127.0.0.1:5000` in your browser.

### About the data

The project uses synthetic sample data created for demonstration purposes. It does not contain real customer or company information.

This is an independent portfolio project, built to demonstrate my work with Python, Flask, data handling and dashboard development.

### Links

- **Live dashboard:** https://northstar-business-intelligence.onrender.com
- **Source code:** https://github.com/sirasanambeti1718/northstar-business-intelligence
