# Agent log

## 2026-11-11: Build city median-price homepage

- **Asked:** "I approve your proposed plan to build the homepage, bar chart, and table showing median home sale prices by city, excluding sales below $1,000. Please pull the latest main branch first, then proceed with the changes. Update the README and AGENT_LOG.md as required by AGENTS.md."
- **Agent produced:** Replaced the placeholder with a responsive static page that reads the CSV, groups eligible sales by city and state, and displays median prices in a ranked bar chart and table with eligible sale counts. Updated the README with the metric definition, dataset caveats, and publication workflow.
- **Checked or changed:** Read `AGENTS.md` and `docs/data_description_sheet.md` before analysis. Fetched `origin/main` (available revision `183aa26`). Independently calculated group sizes and medians from the CSV in Python to confirm the expected 18 city groups and 35,438 eligible sales; for an even-sized group, the median can include 50 cents, and the site rounds displayed prices to whole dollars.

## 2026-11-11: Add home size and sale price scatter plot

- **Asked:** "Pull the latest main branch first. Read AGENTS.md and docs/data_description_sheet.md.\n\nI want to add a second visualization to my existing college-town home sales website.\n\nCreate a scatter plot titled \"Do bigger homes sell for more?\"\n\nRequirements:\n- X-axis: Home size in square feet.\n- Y-axis: Home sale price in dollars.\n- Each dot should represent one home sale.\n- Use the appropriate fields from the dataset.\n- Exclude invalid or implausible values based on the data documentation, and explain the filters.\n- Keep my existing median sale price bar chart and table.\n- Match the current website's design and make the scatter plot responsive.\n- Update README.md and AGENT_LOG.md.\n\nBefore editing any files, explain your plan and wait for my approval."
- **Agent produced:** Added a responsive canvas scatter plot using living area and sale price, retaining the existing city median chart and table. The plot explains its filters and reports the included sale count. Updated this README with the fields, thresholds, and rationale.
- **Checked or changed:** Retried the environment connection successfully, fetched `origin/main` at `44ae217` (which includes the merged median-price homepage), and read `AGENTS.md` and `docs/data_description_sheet.md` before editing. Filtered out missing/nonpositive living area, sales below $1,000, and sales above $5,000,000, based on the documented invalid zero-area entries and implausible/extreme sale prices.

## 2026-12-01: Implement Part 2 Q1–Q3

- **Asked:** Add Q1–Q3 with written answers and a horizontal bar chart, grouped bar chart, and slope chart. Use the full applicable sale sets, show all 18 cities, retain the separate scatter plot with the assignment price range, and commit on a separate branch.
- **Agent produced:** Added the three sections and their supporting tables. Q1, the valid-price Q3 ranking, and the scatter plot use the inclusive $10,000–$5,000,000 range. Q2 and the all-sales Q3 ranking use every row. The scatter plot also requires a positive finished living area. Updated the README with the methods and display precision.
- **Checked:** Started from remote `main` at `aeaf6c1`. Independently calculated the city results from the read-only original SQLite file using Python and exact fractions for means and rank comparisons. Matched all 54 rendered table rows at desktop and mobile widths in Chromium, including all three rank changes. The price range retains 35,371 sales, and the scatter plot shows 34,871. No discrepancies were found. The five source files are unchanged.

## 2026-12-01: Implement Part 2 Q4–Q6

- **Asked** to compare campus-area median price changes, median days on market, and annual tax burdens using the full applicable dataset. The user confirmed that Q5 requires both dates and a valid sale price, and includes same-day contracts.
- **Implemented** Q4–Q6 as separate charts, written answers, and tables for all 11 campus areas. The calculations use the inclusive $10,000–$5,000,000 range. Q4 uses the closing year, Q5 uses calendar days from listing to contract, and Q6 divides the tax and price totals over the same qualifying sales. Q1–Q3 and the scatter plot were preserved.
- **Verified** all 33 rendered campus rows against independent calculations from the original read-only SQLite database. Chromium checks at 390px and 1280px covered all six charts and tables and the scatter count. Q5 includes 28,028 sales, of which 383 went under contract on the listing date. No discrepancies were found. All five source files are unchanged.

## 2026-12-01: Implement Part 2 Q7–Q10

- **Asked** for interactive city, month, and campus comparisons with automatic chart and answer updates, tie reporting, and typed price inputs.
- **Implemented** Q7 bedroom comparisons, Q8 market-time comparisons, Q9 monthly closing counts, and Q10 campus-distance distributions from the original CSV. Missing distances are excluded from the median and are counted separately from sales that match the other filters. Q1–Q6 and the exploratory scatter plot are independent of the controls.
- **Verified** 20 input combinations against the original read-only SQLite dataset in Chromium at 390px and 1280px. Checked both assignment price endpoints, fractional typed boundaries, tied results, zero-count months, blank and reversed price inputs, and no qualifying sales. Used an in-memory CSV response to exercise an empty city-year selection and missing bedroom and distance values that the original data does not have. The original five data files are unchanged.

## 2026-12-01: Add Explore filters, living-area range, and garage status

- **Asked** for an independent Explore section combining location, closing year, exact bedroom count, price, living area, and garage filters. The user also requested synchronized range controls, complete reset behavior, and a shared state for future map and URL integration.
- **Implemented** the Explore controls and qualifying median, sale count, and city chart using the original CSV. One filter state drives the controls and results. Added pointer, touch, and keyboard operation for both area handles. Q1–Q10 and the original scatter plot stay independent.
- **Verified** qualifying counts, medians, and city chart totals against the original read-only SQLite database. Checked the defaults and eight filter combinations, including price and area endpoints, and verified keyboard and drag synchronization and reset in Chromium at 320px, 390px, and 1280px. The original data has no missing garage values. An in-memory test confirmed that a blank garage value qualifies as Unknown and is excluded from No. All five original data files are unchanged.

## 2026-12-01: Add the Explore map and shareable filters

- **Asked** for a map connected to the existing Explore location control and shareable URLs that restore every Explore filter.
- **Implemented** city and campus-area markers using median coordinates, a locally served and attributed basemap, keyboard-accessible markers, zoom controls, selected-location highlighting, and a clear button. Added URL restoration, Back and Forward support, and a copy button. Default values are omitted from URLs and unrelated parameters are preserved.
- **Verified** all 29 map coordinates against the original read-only SQLite database. Compared selected and combined filter results, including the median, sale count, and city chart, with SQLite. Chromium checks at 320px, 390px, and 1280px covered nearby markers, keyboard and pointer selection, touch taps, copy and reopen in a fresh session, refresh, Back and Forward, reset, and malformed parameters. Q1–Q10, the scatter plot, and all five original data files were preserved.

## 2026-12-01: Add location comparison and sortable sales table

- **Asked** for a side-by-side location comparison and an independently sortable, paginated sales table. The user confirmed that both features should use the inclusive $10,000–$5,000,000 price scope and that the mobile table should require no horizontal scrolling.
- **Implemented** city and campus selections with matched colors across the price and count charts. Added a table of original listings that displays 25 records per page, sorts by five columns, and stacks all six displayed fields on narrow screens. Sort changes return to page one. Missing values sort last, and listing ID breaks ties.
- **Verified** five location pairs against the original read-only SQLite database. Checked ascending and descending orders for all five columns, page boundaries, missing values, and keyboard sorting in Chromium at 320px, 390px, and 1280px. Both sections are independent of Explore. Q1–Q10, the scatter plot, the map, shareable filters, and all five original data files were preserved.

## 2026-12-01: Add Data and Methods and Insights

- **Asked** for the required methods section and two separate 150–300-word reflections under Insights. The user requested the Athens price comparison and a first-person reflection based on documented project work.
- **Implemented** the source citation, eligibility rules and exceptions, location and record definitions, and chart descriptions. Added a responsive Athens table and a before-and-after comparison calculated from the original CSV, plus a reflection on the Q5 clarification and the roles of the coding agent, pandas, SQL, and browser testing.
- **Verified** the original SQLite counts and prices, including a 7.27% decrease in the Athens mean after nine records are excluded and an unchanged $370,000 median. Counted 202 and 220 words in the respective reflection paragraphs. Chromium checks at 320px, 390px, and 1280px confirmed the table fits and the existing site features still render. All five original data files are unchanged.

## 2026-12-01: Design Improvement Round 1

- **Asked** for a coordinated visual design with an open-source font, clearer navigation and headings, prominent written answers, and emphasis for leading and tied results.
- **Implemented** locally hosted Source Sans 3 with its license, a skip link, a compact section menu with desktop sticky behavior, and direct Q1–Q10 links. Standardized heading sizes, panel spacing, and colors. Result styling uses descriptive labels and weight alongside the accent color.
- **Verified** the font loads under the repository subpath, the menu clears anchor headings, and keyboard focus and tied result highlights work in Chromium at 320px, 390px, 768px, and 1280px. Rechecked the original calculations and interactive features against the existing SQLite-backed tests. Captured before-and-after screenshots at 390px and 1280px. All five original data files are unchanged.

## 2026-12-01: Design Improvement Round 2

- **Asked** for complete light and dark themes, a visible active mode, accessible chart and control styling, and matched desktop and mobile screenshots.
- **Implemented** a theme selector that follows the system preference until a visitor chooses a mode. The site saves that choice when local storage is available and keeps it for the current page when storage is blocked. Shared colors cover navigation, charts, tables, controls, the Leaflet map, and text sections. The canvas chart redraws on theme changes.
- **Verified** both modes in Chromium at 320px, 390px, 768px, and 1280px. Checked contrast, focus, chart labels, map attribution and controls, and the absence of horizontal overflow or console errors. Keyboard, mouse, and touch checks covered switching and refresh persistence, with separate tests for system preference changes and blocked storage. Rechecked Q1–Q10 and the interactive features against the original SQLite data. Captured matching screenshots at 390px and 1280px. All five data files are unchanged.

## 2026-12-01: Design Improvement Round 3

- **Asked** for a final responsive and accessibility pass across four widths and both themes, SVG sort icons, and before-and-after screenshots.
- **Improved** narrow-screen chart labels and bar spacing, added visible titles and accessible descriptions to the question charts, and stacked question table rows with their field labels while retaining table semantics. Enlarged navigation links, map zoom controls, and living-area slider handles on phones.
- **Updated** the five sortable sales headers with SVG icons for ascending, descending, and unsorted states. Kept native buttons, keyboard activation, accessible sort labels, and active-column `aria-sort`. Added visible loading and dataset failure messages.
- **Verified** both themes in Chromium at 320, 390, 768, and 1280 px. Checked horizontal overflow, chart values, focus, navigation, console output, and loading and empty states. Rechecked Q1–Q10, Explore, location comparison, and all ten sales sort orders against SQLite. Also checked map selection, shareable URL history, theme persistence, and the original Insights. The five dataset files are unchanged. Captured matched screenshots at 390 and 1280 px.

## 2026-12-04: Design Improvement Round 4: Final Rubric Compliance

- **Asked** to address the final rubric audit before submission. The user approved the README credit and supplied the exact Insights Part 2 preference sentence.
- **Updated** the README with the published site link and ChatGPT Codex Cloud attribution. Added the approved preference sentence to Insights Part 2.
- **Refined** the chart scales, labeled Q4's zero reference, kept Q2's legend and series colors consistent, and added a themed hover and keyboard tooltip for the Q3 rank chart. Displayed Q10's median distance beside its chart marker and scale.
- **Verified** the updated charts and Q1–Q10 against the original SQLite data in both themes at 320, 390, 768, and 1280 px. Checked the Q3 tooltip with a mouse and keyboard, confirmed Q10 displays a 3.75-mile median when applicable, and counted 250 words in the rendered Part 2 reflection. The layout checks found no clipping or horizontal scrolling at those widths. All five source dataset files are unchanged.
