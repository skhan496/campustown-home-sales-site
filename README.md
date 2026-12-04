# Home prices in college towns

This static site compares reported home sale prices across 18 cities and towns and 11 campus areas in the College-town home sales dataset. The city questions group by city and state. The campus questions group by the recorded university. All questions keep distinct listings that share an address.

## View the site

[Open the published College-Town Home Sales website](https://skhan496.github.io/campustown-home-sales-site/)

This website was built using ChatGPT Codex Cloud under my direction.

GitHub Pages publishes the repository root through `.github/workflows/pages.yml`. In repository settings, select **GitHub Actions** as the Pages source. The page uses plain HTML, CSS, and JavaScript and loads `data/college_town_home_sales.csv` in the browser. It has no package installation or build step. The Explore map uses a local copy of Leaflet.

## Design Improvement Round 1

The site uses a locally hosted Source Sans 3 variable font under the SIL Open Font License. The page menu links to the major sections, and the Questions index links directly to Q1–Q10. On wider screens the menu stays visible as visitors scroll. A skip link gives keyboard users direct access to the main content.

Shared spacing, heading sizes, and a warm neutral and teal palette organize the page. Each question’s written result is emphasized, and chart labels and stronger type distinguish leading results and ties. The before-and-after screenshots are in [the design review folder](docs/design-round-1).

## Design Improvement Round 2

The **Light** and **Dark** buttons show the active theme. The site follows the system color scheme until a visitor chooses a theme, then saves the choice locally for future visits. If browser storage is blocked, the buttons still work for the current page.

Both themes use shared colors for charts, result highlights, controls, and the Explore map. The scatter plot redraws when the theme changes. Theme switching leaves the current filters, map view, comparison, sorting, pagination, and URL in place. [Desktop and mobile screenshots](docs/design-round-2)

## Design Improvement Round 3

Question data tables stack into labeled rows on narrow screens so readers can see every value without horizontal scrolling. Chart titles and descriptions identify the data, and compact bar layouts leave more room for labels and values on phones. Navigation links, map zoom controls, and living-area slider handles have larger touch targets.

Sales table headers use SVG icons for ascending, descending, and unsorted states. Sort buttons retain keyboard interaction and the active column exposes its direction through `aria-sort`. A visible loading status explains when the site is reading the dataset and offers recovery guidance if it cannot load.

[Before-and-after screenshots at 390 and 1280 px](docs/design-round-3)

## Design Improvement Round 4: Final Rubric Compliance

Bar charts identify their measures and scale endpoints. Q4 labels zero, Q2 uses the same series colors in its legend and bars, and Q3 provides themed rank tooltips on hover and keyboard focus. Q10 displays the median distance alongside its scale and updates it with the selected filters. Insights Part 2 states my preference for using the coding agent for development and pandas and SQL for independent verification.

## Part 2 questions

- **Q1** shows the median sale price and eligible sale count for each city in a horizontal bar chart and table. It includes prices from $10,000 through $5,000,000, inclusive.
- **Q2** compares each city's mean and median using every sale, including extreme reported prices. A grouped bar chart shows the two prices. The table also gives the percentage gap, calculated as (mean − median) ÷ median × 100.
- **Q3** uses a slope chart and table to compare city ranks by mean sale price for all sales and for sales within the same inclusive price range as Q1. The highest mean ranks first. Equal means share a rank, and the next rank skips the occupied positions.

- **Q4** compares 2024 and 2025 median sale prices by campus area, using the year in `sale_date`. The chart shows percentage change relative to the 2024 median.
- **Q5** shows median calendar days between `list_date` and `contract_date` by campus area. Both dates are required, and same-day contracts count as zero.
- **Q6** shows total reported annual tax divided by total sale price by campus area, using the same rows for both totals. Tax must be positive and strictly below 10% of the corresponding sale price.

Q4–Q6 all use the inclusive $10,000–$5,000,000 sale price range. The Q4–Q6 tables cover all 11 campus areas. Extreme results include every campus area tied at the unrounded value.

The answers always use the full applicable dataset. Medians retain half-dollar values where applicable. Means are displayed to the nearest cent and percentages to six decimal places. Comparisons and ranks use unrounded values.

## Interactive questions

- **Q7** compares median sale price and sale count by city for an exact bedroom count.
- **Q8** compares median calendar days on market and eligible sale count by city. Visitors can type any minimum and maximum price, and both endpoints are inclusive. Both listing and contract dates are required.
- **Q9** shows January through December for the selected city and closing year, including months with zero sales. Every row with a valid closing date is eligible regardless of price.
- **Q10** uses a campus area, a typed maximum budget, and a minimum bedroom count. It reports the number of matching sales and plots the distribution of recorded straight-line distances. If some distances are missing, it gives the count used for the median separately.

Q7, Q8, and Q10 apply the inclusive $10,000–$5,000,000 assignment bounds along with the selected inputs. The interactive answers and charts update as selections change. Q1–Q6 and the scatter plot remain independent of these controls.

The separate home-size scatter plot shows finished living area against sale price, one dot per sale. It uses the same inclusive price range as Q1 and excludes sales with missing or nonpositive finished living area.

## Explore home sales

Explore combines location (city or campus area), closing year, exact bedroom count, sale price, finished living area, and garage status. It updates the median sale price, qualifying sale count, and chart of sales by city as filters change. Reset filters restores the full eligible price scope and the default settings for every control.

The inclusive assignment price scope is $10,000–$5,000,000. The minimum and maximum living-area inputs and slider handles stay synchronized. The full living-area range includes sales without a positive recorded area. Narrowing the range requires a positive area within the selected bounds. Missing years or bedroom counts qualify only with their corresponding All or Any selections. Garage uses `has_garage`, with `1` for Yes and `0` for No. Missing values are Unknown, and Any covers all statuses.

Explore uses the original CSV and applies every active filter together. Its controls affect only Explore.

The Explore map shows 18 cities or 11 campus areas. Each marker uses the median latitude and median longitude of all original sales in its group. Select a marker or use the location dropdown to filter the same results. The selected marker stays highlighted, and **Clear location** returns to All locations. Use the zoom controls to separate nearby markers. Map boundaries come from [U.S. Atlas 3.0.1](https://github.com/topojson/us-atlas), based on U.S. Census Bureau cartographic boundaries. The local GeoJSON contains the contiguous states and Washington, D.C. Leaflet 1.9.4 and both license files are in `assets/`.

Use **Copy filtered link** to share the current selections. Explore stores nondefault filters in the URL and preserves other query parameters and the page fragment. Reloading or using Back and Forward restores the filters. Malformed values fall back to defaults, and the URL keeps the last valid filters while a range is being edited. Reset removes Explore’s filter parameters.


## Compare locations and browse sales

**Compare locations** displays median sale price and qualifying sale count for two different cities or campus areas, including mixed pairs. Two bar charts use the same color for each location. The default pair is the University of Illinois Urbana-Champaign campus area and Ann Arbor, MI.

**Sortable sales table** displays the original listing ID, sale price, city and state, closing date, bedroom count, and finished living area. Select a column header to change the sort or reverse its direction. Missing values and nonpositive living areas display as a dash and sort last in either direction. The original listing ID breaks ties. The table shows 25 records per page, returns to the first page when sorting changes, and stacks each record on narrow screens.

Both sections use the inclusive $10,000–$5,000,000 price scope. They operate independently of Explore and Q1–Q10, and each qualifying listing is retained even when multiple sales share an address.

## Data and Methods and Insights

The site’s **Data and Methods** section documents the original source, price scope and exceptions, date rules, missing values, geographic grouping, and the listing identifier. It also describes the chart types used for the questions.

**Insights** includes a data-quality example and a project reflection. The Athens, GA table uses the original CSV to show the mean, median, and sale count before and after applying the price rule. The second reflection discusses the Q5 clarification and the roles of the coding agent, Jupyter, pandas, SQL, and browser testing.

## Original data

The source CSV contains 35,442 completed sales and 34 fields. The same dataset is supplied as Excel, SQLite, DuckDB, and Parquet. The table in SQLite and DuckDB is `home_sales`. Keep all five source files unchanged. Read [the data description sheet](docs/data_description_sheet.md) before extending the analysis. Use `listing_id` as the row key, `university` for campus area, and keep ZIP codes, county FIPS codes, and parcel numbers as text.

Prices come from public listing records and have not been independently verified against county records.

## Citation

College-town home sales dataset, version 1.0 (2026). University of Illinois-Deloitte Foundation Center for Business Emerging Technologies. Data collected March 2026.
