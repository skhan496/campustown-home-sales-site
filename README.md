# Home prices in college towns

This static site compares reported home sale prices across 18 cities and towns and 11 campus areas in the College-town home sales dataset. The city questions group by city and state. The campus questions group by the recorded university. All questions keep distinct listings that share an address.

## View the site

GitHub Pages publishes the repository root through `.github/workflows/pages.yml`. In repository settings, select **GitHub Actions** as the Pages source. The page uses plain HTML, CSS, and JavaScript and loads `data/college_town_home_sales.csv` in the browser. It has no package dependencies or build step.

## Part 2 questions

- **Q1** shows the median sale price and eligible sale count for each city in a horizontal bar chart and table. It includes prices from $10,000 through $5,000,000, inclusive.
- **Q2** compares each city's mean and median using every sale, including extreme reported prices. A grouped bar chart shows the two prices. The table also gives the percentage gap, calculated as (mean − median) ÷ median × 100.
- **Q3** uses a slope chart and table to compare city ranks by mean sale price for all sales and for sales within the same inclusive price range as Q1. The highest mean ranks first. Equal means share a rank, and the next rank skips the occupied positions.

- **Q4** compares 2024 and 2025 median sale prices by campus area, using the year in `sale_date`. The chart shows percentage change relative to the 2024 median.
- **Q5** shows median calendar days between `list_date` and `contract_date` by campus area. Both dates are required, and same-day contracts count as zero.
- **Q6** shows total reported annual tax divided by total sale price by campus area, using the same rows for both totals. Tax must be positive and strictly below 10% of the corresponding sale price.

Q4–Q6 all use the inclusive $10,000–$5,000,000 sale price range. The Q4–Q6 tables cover all 11 campus areas. Extreme results include every campus area tied at the unrounded value.

The answers always use the full applicable dataset. Medians retain half-dollar values where applicable. Means are displayed to the nearest cent and percentages to six decimal places. Comparisons and ranks use unrounded values.

The separate home-size scatter plot shows finished living area against sale price, one dot per sale. It uses the same inclusive price range as Q1 and excludes sales with missing or nonpositive finished living area.

## Original data

The source CSV contains 35,442 completed sales and 34 fields. The same dataset is supplied as Excel, SQLite, DuckDB, and Parquet. The table in SQLite and DuckDB is `home_sales`. Keep all five source files unchanged. Read [the data description sheet](docs/data_description_sheet.md) before extending the analysis. Use `listing_id` as the row key, `university` for campus area, and keep ZIP codes, county FIPS codes, and parcel numbers as text.

Prices come from public listing records and have not been independently verified against county records.

## Citation

College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte Foundation Center for Business Emerging Technologies. Data collected March 2026.
