# Dashboard prototype feedback: checklist (status checked against the current prototype)

Legend: [x] done in the prototype, [ ] still open. "Not mine" means it is someone else's task or not a prototype change.

## Action items
- [ ] Update the prototype with this session's feedback and send a revision (Fri Dec 11). Several items below are still open. Not sent.
- [ ] Frederic: send the hierarchy and labels spreadsheet. Not mine.
- [ ] Share the screenshots on the variance and plan/forecast column layout. Not mine.
- [x] Sticky P&L column header that releases after the P&L and returns on scroll back up. Done on the RS dashboard and 11 other pages.

## Decisions
- [x] Cut "Sales, Starts, Losses and Retention" and replace it with a copy of the revenue-by-pillar view for processing revenue. Done on NAS only (tab is now "Processing revenue by pillar"). RS still has the old tab.
- [x] Move the useful sales indicators to the sales analysis. Done on NAS only: new "Sales Indicators" tab (channel sales, sales dollars, no-starts, starts, losses, net new business, backlog, no-start %).
- [x] Keep the onshore/offshore headcount and FTE section, with India and Philippines under offshore average FTEs. Done on RS. NAS still shows Base and Implementation, as Frederic said he was fine with.
- [x] Label percent offshore as FTE-based ("FTE's % Offshore"), RS and NAS.
- [x] Starts, Losses and Net New Business at the same level as Income Summary Sales, no expand or collapse.
- [x] Net New Business goes below Starts and Losses. Order is now Income Summary Sales, Starts, Losses, Net New Business, Retention % on RS, NAS dashboard and NAS summary.
- [x] Working forecast cut from the RS and NAS dashboards, kept on the CFO dashboard.
- [x] Official forecast labelled just "Forecast" (CFO toggle reads "Working Forecast | Forecast").
- [x] Removed the thin "actual comparison, variance" header row, on all the main tables.
- [x] Cut variance % vs plan (YoY % kept). The older 31-column RS tables, the NAS Expense Analysis table and `rs_temp_discuss.html` still have it.
- [ ] Remove the payroll, time and benefits lines between processing and non-processing on the revenue summary. Not done.

## P&L landing page and headcount section
- [x] Onshore and offshore sub rows replace base and implementation (RS).
- [x] India and Philippines under offshore average FTEs (RS).
- [x] FTE mix: onshore (Traditional and 180P), overtime, offshore, and combined contingent / temp (RS).
- [x] Expand button removed from Income Summary Sales and the flattened rows.
- [x] Variance wording shortened to "Var Plan" and "Var Forecast" (CFO shows "Var Working Fcst" when Working Forecast is selected).
- [x] Plan and Fcst columns grouped under a −/+ control.
- [ ] Optional: toggle dollar vs percent columns. Not built (the percent-vs-plan columns were cut instead).
- [x] Dollars in millions shown with one decimal.
- [x] KPI cards: RS Clients and Retention cards no longer link to Revenue Analysis (plain cards, like FTEs). NAS was done earlier. Top 10 clients stays out of scope.
- [ ] Open question: was there a click-through from the P&L revenue line? Dropped on the call.

## Revenue and sales page redesign
- [x] Lyric rows (payroll, time, benefits) collapse under a plus on the NAS revenue summary.
- [ ] Optional: account selector at the top. Not built.
- [x] RS revenue by product: Simple, SEP, EDC, EasyPay appear under asset revenue and hard dollar, which sum to processing revenue.
- [x] Non-processing has no product breakdown, and "Non-Processing" has a capital P (and is bold).
- [ ] Sales page: keep the GS channel total, gross-to-net, backlog and no-start %; remove the rest. Not done.
- [x] Duplicate the revenue-by-pillar view for sales as "sales by product". Done on NAS only (Lyric > Lyric Tech > HCM, RM, TM, StandOut, Talent; sales totals tie to Sales Dollars).
- [x] Sales channel drop-down removed (RS and NAS).
- [ ] Naming of the summary view (revenue by product, revenue summary, or portfolio). Open question for JP.
- Phase two backlog: revenue breakdown (processing, non-processing, project services, set up W2). Not for this phase.

## Requirements process
- [ ] Frederic to send the hierarchy and labels spreadsheet. Not mine.

## Forecast naming and working forecast
- [x] Working forecast kept on the CFO dashboard.
- [x] Working forecast not shown on the BU dashboards.
- [ ] Database switches working to published automatically, so no toggle. Backend; not a prototype change.

## What is left for the prototype
1. Remove the payroll, time and benefits lines between processing and non-processing on the revenue summary (RS and NAS). Not asked for yet in this round.
2. RS versions of the pillar view, the sales indicators and sales by product (you limited this round to NAS).
3. Optional: dollar vs percent column toggle, and an account selector on the revenue-by-pillar view.

Not prototype work: Frederic's hierarchy and labels spreadsheet, sharing the screenshots, the automatic working-to-published switch in the database, and the naming of the summary view (open for JP).
