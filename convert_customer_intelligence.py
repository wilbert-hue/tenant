"""
Convert Sample Framework Excel to customer-intelligence-turkey.json for the dashboard.
Run: py convert_customer_intelligence.py
"""
import json
import openpyxl

EXCEL_PATH = "Sample Framework_Customer Database_Turkey Tenant Billing Software Market_CMI.xlsx"
OUTPUT_PATH = "public/data/customer-intelligence-turkey.json"

SHEETS = [
    "Proposition 1 - Basic",
    "Proposition 2 - Advance",
    "Proposition 3 - Premium",
]


def parse_sheet(ws):
    header_row = subheader_row = None
    for r in range(1, 15):
        if ws.cell(r, 1).value and str(ws.cell(r, 1).value).strip() == "S.No.":
            header_row = r
            subheader_row = r + 1
            break
    if not subheader_row:
        return None

    cols = []
    for c in range(1, ws.max_column + 1):
        v = ws.cell(subheader_row, c).value
        if v and str(v).strip():
            cols.append({"col": c, "header": str(v).strip()})

    rows = []
    for r in range(subheader_row + 1, ws.max_row + 1):
        row = {}
        has_data = False
        for col in cols:
            v = ws.cell(r, col["col"]).value
            if v is not None and str(v).strip():
                has_data = True
            row[col["header"]] = str(v).strip() if v is not None else ""
        if has_data:
            rows.append(row)

    return {"headers": [c["header"] for c in cols], "rows": rows}


def main():
    wb = openpyxl.load_workbook(EXCEL_PATH, data_only=True)
    result = {}
    for sheet in SHEETS:
        result[sheet] = parse_sheet(wb[sheet])
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
    print(f"Written {OUTPUT_PATH}")


if __name__ == "__main__":
    main()
