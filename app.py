from flask import Flask, render_template, jsonify, request
from pathlib import Path
import csv
from datetime import datetime

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data" / "business_performance.csv"

app = Flask(__name__)

def load_records():
    records = []
    with DATA_FILE.open(newline="", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            row["revenue"] = float(row["revenue"])
            row["orders"] = int(row["orders"])
            row["customers"] = int(row["customers"])
            row["units"] = int(row["units"])
            row["region"] = row["region"]
            row["category"] = row["category"]
            row["month"] = row["month"]
            records.append(row)
    return records

RECORDS = load_records()

@app.get("/")
def index():
    return render_template("index.html")

@app.get("/api/records")
def records():
    region = request.args.get("region", "All")
    category = request.args.get("category", "All")
    start = request.args.get("start", "")
    end = request.args.get("end", "")
    filtered = RECORDS
    if region != "All":
        filtered = [r for r in filtered if r["region"] == region]
    if category != "All":
        filtered = [r for r in filtered if r["category"] == category]
    if start:
        filtered = [r for r in filtered if r["month"] >= start]
    if end:
        filtered = [r for r in filtered if r["month"] <= end]
    return jsonify(filtered)

@app.get("/api/meta")
def meta():
    return jsonify({
        "regions": sorted({r["region"] for r in RECORDS}),
        "categories": sorted({r["category"] for r in RECORDS}),
        "months": sorted({r["month"] for r in RECORDS})
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)
