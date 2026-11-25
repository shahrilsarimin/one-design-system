"""Map every item of the master inventory (docs/inventory/master-inventory.txt) to One components and patterns.

One does not build a component per industry. Each inventory line resolves to shared components (with the variant or
property that expresses it) plus, where useful, a documented pattern. Run: python3 scripts/coverage.py
Writes docs/COVERAGE.md and fails if any inventory line resolves to nothing or to a component that is not in the
Figma index (figma/core-components.tsv).
"""
import csv
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INV = os.path.join(ROOT, "docs", "inventory", "master-inventory.txt")
INDEX = {r["name"] for r in csv.DictReader(open(os.path.join(ROOT, "figma", "core-components.tsv")), delimiter="\t")}
NON_COMPONENT = {"Tokens", "Foundations", "Pattern", "Brand", "Template", "Golden screens", "Make kit", "Spec"}

# Foundations (section 00) rows resolve to the token collection that carries them, ahead of the component rules,
# so "Radius", "Grid" or "Breakpoints" never read as a map, chart or permission control.
FOUNDATION_RULES = [
    (r"accessib", "Tokens (Theme: High contrast; color/border/focus; platform/touch-target; Motion: Reduced)"),
    (r"colou?r|light mode|dark mode|high contrast|theme", "Tokens (Primitives + Theme collections: color/*, Light, Dark, High contrast)"),
    (r"typography|font|line height|letter spacing", "Tokens (Typography collection + 39 text styles)"),
    (r"spacing|grid|layout|container|breakpoint|responsive", "Tokens (Space + Viewport collections: space/*, grid/*, Desktop, Tablet, Mobile modes)"),
    (r"border|radius", "Tokens (radius/*, border/width/*, color/border/*)"),
    (r"shadow|elevation|blur|opacity|z-index", "Tokens (elevation/* effect styles, opacity/*, blur/*, z/*)"),
    (r"icon|illustration|image", ["Tokens (icon/size/*; glyphs from the Icons library)", "Image placeholder"]),
    (r"motion|animation|transition|duration|easing", "Tokens (Motion collection: duration/*, easing/*, Reduced mode)"),
    (r"token|brand", "Tokens (Foundations: Primitives, Theme, Space, Density, Motion, Typography, Brand, System, Platform, Component, Viewport)"),
]

# Section rules: an item whose meaning depends on its section (section numbers from the inventory).
SECTION_RULES = [
    ({49, 34, 46, 67}, r"^quotes?$|quotation", ["Document viewer", "Description list", "Status pill"]),
    ({44}, r"^transfer$", ["Status timeline", "List item"]),
    ({70}, r"^fields?$", ["Map (Markers, Route, Area)", "Card (Outlined, Stone, Elevated)"]),
    ({71}, r"^cameras?$|cctv", ["Video player", "Status pill", "Map (Markers, Route, Area)"]),
    ({2}, r"^(active|focus|hover|default|filled)$", ["Text field", "Tokens (color/border/focus, focus/halo)"]),
]

# Context overrides for items whose meaning depends on their inventory group (group · item, lower case).
CONTEXT_RULES = {
    ("employee lifecycle", "promotion"): ["Status timeline", "Field review row", "Status pill"],
}

# Known-bad mappings found in audits: CI fails if any of these rows maps to the listed component (as its first, primary component) again.
NEGATIVE_CHECKS = [  # (section or None for any, row label, component it must not map to)
    (0, "Radius", "Map"), (0, "Grid", "Chart header"), (0, "Responsive Grid", "Chart header"), (0, "Breakpoints", "Countdown"),
    (0, "Accessibility Tokens", "Data table"), (None, "Foundations · Grid", "Chart header"), (None, "Transaction Detail", "Countdown"),
    (None, "Master Detail", "Countdown"), (None, "Timetable", "Countdown"), (None, "Dietary Tag", "Countdown"),
    (None, "Employee Lifecycle · Promotion", "Card"), (5, "Tab Bar", "Bar chart"), (12, "Progress Bar", "Bar chart"),
    (16, "Search Bar", "Bar chart"), (13, "Empty State", "Status pill"), (13, "Error State", "Status pill"),
    (11, "Error Message", "Chat message"), (23, "Chat Bubble", "Scatter plot"), (4, "Time Picker", "Select"),
    (4, "Color Picker", "Select"), (10, "Processing", "Flow node"), (10, "In Review", "Comment"),
    (2, "Form Column", "Kanban card"), (51, "Support Ticket", "Code display"), (70, "Planting", "Pricing card"),
    (33, "Service Area", "Area chart"), (49, "Quote", "Rich text editor"), (42, "Funding Source", "Citation"),
    (9, "Data Grid", "Chart header"), (19, "Date Range", "Stat tile"), (2, "Form Footer", "Footer"),
    (13, "Offline State", "Status pill"), (17, "Status Filter", "Status pill"), (17, "Price Filter", "Amount input"),
    (44, "Clinical · Care Plan", "Option card"), (27, "Summary", "Prompt composer"), (35, "Payment Review", "Comment"),
    (47, "Store Transfer", "Payment row"), (41, "Money Movement · Transfer Limit", "Payment row"), (41, "Wealth / Investment · Risk Profile", "Avatar"),
    (35, "Card Input", "Card"), (34, "Quantity Selector", "Select"), (2, "Required Indicator", "Badge"),
    (61, "Booking · Check-in", "Booking slot grid"), (41, "Wealth / Investment · Fund Comparison", "Chart header"), (40, "Command Center", "Command palette"),
    (42, "Linked Account", "Link"), (11, "Inline Alert", "Notification item"), (37, "Thinking Indicator", "Badge"),
    (41, "Compliance · Suspicious Transaction", "Payment row"), (41, "Banking Patterns · Add Beneficiary", "Avatar"), (53, "Balance Sheet", "Revenue hero"), (41, "Compliance · AML Alert", "Notification item"), (11, "Maintenance Message", "Chat message"), (9, "Fixed Header", "Top navigation"),
]

# Keyword rules: first matching rules win (up to two), most specific first. Values: "Component (how)" strings.
RULES = [
    # 1.6.0: components added from the reference-system gap analysis (most specific first).
    (r"cascad|hierarch(ical|y) select", ["Cascader", "Menu"]),
    (r"transfer list|dual list|shuttle", ["Transfer list", "Checkbox"]),
    (r"mention|@ ?tag|tag (a )?(person|teammate)", ["Mention input", "Comment (Comment, Reply, Internal note)"]),
    (r"colou?r picker|colou?r swatch|accent colou?r|brand colou?r pick", ["Colour picker", "Select"]),
    (r"inline edit", ["Inline edit", "Data table (Default, Compact)"]),
    (r"filter bar|filter toolbar|applied filters", ["Filter bar", "Filter chip"]),
    (r"page header|page title bar", ["Page header", "Breadcrumbs"]),
    (r"anchor nav|on this page|table of contents|jump links?", ["Anchor nav", "Sidebar"]),
    (r"page control|page dots|pagination dots|carousel dots|step dots", ["Page control", "Carousel"]),
    (r"app launcher|app switcher|waffle|product switcher", ["App launcher", "Menu"]),
    (r"^dividers?$|separator|section rule", ["Divider"]),
    (r"\bpersonas?\b|people picker|assignee|person chip|user card", ["Persona", "Avatar"]),
    (r"ai label|ai badge|ai disclosure|ai.generated label", ["AI label", "Chat message (AI agent)"]),
    (r"setup checklist|onboarding checklist|setup guide|getting started checklist", ["Setup checklist", "Progress bar"]),
    (r"^qr( code)?$|qr pay|scan to pay|check.?in code", ["QR code", "Code display (QR, Barcode)"]),
    (r"tree table|tree grid|nested table|treegrid", ["Tree table", "Tree view"]),
    (r"contextual help|help icon|info tip|field help|inline help", ["Contextual help", "Popover"]),
    (r"result page|success page|outcome page|404|not found page|no access|permission denied page", ["Result", "Empty state (Page, Inline)"]),
    (r"save bar|unsaved changes|contextual save", ["Save bar", "Button"]),
    # a community collection gap sets (v1.6): overlays, A to Z lists, previews, saved cards, text selection, flight-style ranges, sections.
    (r"\bscrim\b|dimming overlay|backdrop|modal overlay", ["Scrim", "Dialog"]),
    (r"index bar|a.?to.?z (list|index|scrubber)|alphabet (index|scroll)|fast scroll", ["Index bar", "List item"]),
    (r"hover card|hover preview|profile preview|peek card", ["Hover card", "Popover"]),
    (r"payment card|saved card|card face|virtual card|debit card|credit card", ["Payment card", "Payment row"]),
    (r"text selection|selection handles?|edit menu|copy.?paste menu", ["Golden screens (OS chrome from the official Apple and Material 3 kits)", "Menu"]),
    (r"date range picker|flight date|depart(ure)? and return|check.?in and check.?out|travel dates", ["Date range picker", "Calendar (Week, Month)"]),
    (r"contact (us|section|form|page)", ["Contact section", "Text field"]),
    (r"blog|articles? list|news section|latest posts", ["Blog section", "Media card"]),
    (r"gallery section|photo grid|portfolio grid", ["Gallery section", "Image placeholder"]),
    (r"event list|upcoming events|events section", ["Event list", "Button"]),
    (r"product detail|product page|\bpdp\b", ["Product detail", "Product card"]),
    (r"profile header|cover photo|profile cover", ["Profile header", "Avatar"]),
    (r"watermark|draft stamp|confidential stamp", ["Watermark", "Document viewer"]),
    (r"split view|master.?detail|list.?detail|split pane|resizable pane", ["Split view", "List item"]),
    (r"system notification|push notification preview|lock screen notification|desktop notification", ["Notification item", "Golden screens (OS chrome from the official Apple and Material 3 kits)"]),
    (r"home screen widget|homescreen widget|ios widget|android widget", ["Stat tile", "Golden screens (OS chrome from the official Apple and Material 3 kits)"]),
    (r"menu ?bar|macos menu|mac app menu", ["Menu", "Golden screens (OS chrome from the official Apple and Material 3 kits)"]),
    # Round-16 audit: read receipts, skeleton text, master-detail layouts.
    (r"read receipt|delivered|seen by", ["Chat message", "Status pill"]),
    (r"skeleton", ["Skeleton", "List item"]),
    # Round-15 audit: AI response actions and rates.
    (r"^(accept|reject|regenerate|retry|copy response)$", ["Button", "Icon button", "Action bar"]),
    (r"\b(interest )?rates?$|percentage|apr\b", ["Text field", "Stat tile"]),
    # Round-14 audit: biometric prompts, passkeys, pickup locations, hotel check-out and seasons.
    (r"fingerprint|biometric|face ?id|touch ?id", ["Auth screen", "Bottom sheet", "Status pill"]),
    (r"passkey", ["Auth screen", "Button", "Dialog"]),
    (r"pickup location|pickup point|store pickup|pharmacy pickup|retail pickup", ["Map", "List item"]),
    (r"hotel check.?out|check.?out summary", ["Checkout", "Description list"]),
    (r"^season$|seasonal|season selector", ["Tabs", "Select"]),
    # Round-13 audit: display values, filter summaries, usage analytics and charts that earlier rules misfiled.
    (r"(active )?filter summary|applied filters", ["Filter chip", "Menu"]),
    (r"account selector|customer selector|profile switcher", ["Select", "List item"]),
    (r"^price$|charging cost|price display|unit price", ["Description list", "Stat tile"]),
    (r"usage analytics|analytics dashboard", ["Stat tile", "Line chart (Single, Compare)", "Data table (Default, Compact)"]),
    (r"trend chart|trend line", ["Line chart (Single, Compare)", "Chart legend"]),
    (r"battery (status|level)|charge level", ["Progress bar", "Status pill"]),
    (r"full.?screen chart|expanded chart", ["Line chart (Single, Compare)", "Dialog"]),
    # Priority rules: specific UI names that contain a generic word ("bar", "state", "message", "picker", "source")
    # and must win before the generic rules below.
    (r"tab bar", ["Bottom navigation", "Tabs"]),
    (r"\bai (summary|decision|insight)", ["Chat message (AI agent)", "Citation", "Confidence indicator"]),
    (r"summary( pattern)?$", ["Description list", "Stat tile"]),
    (r"\bdecision$", ["Status pill", "Field review row", "Status timeline"]),
    (r"compliance review", ["Field review row", "Document viewer (Extraction)"]),
    (r"(payment|transfer|order|investment) review", ["Description list", "Checkout", "Button (Primary, Secondary, Ghost, Danger)"]),
    (r"(store|stock) transfer", ["Data table (Default, Compact)", "Status timeline"]),
    (r"(transfer|transaction|wallet|spending|card) limit", ["Slider (Single, Range)", "Amount input"]),
    (r"calculator", ["Amount input", "Slider (Single, Range)", "Stat tile"]),
    (r"(wallet|card) security", ["Switch", "List item (Toggle)"]),
    (r"(wallet|transfer|payment) verification", ["OTP input", "Auth screen"]),
    (r"(risk|vehicle|vessel|company|business) profile", ["Description list", "Card (Outlined, Stone, Elevated)"]),
    (r"student result|exam result", ["Data table (Default, Compact)", "Stat tile"]),
    (r"employee (documents|benefits)", ["File item", "List item"]),
    (r"patient (records|journey)", ["Timeline (Activity, Compact)", "File item"]),
    (r"customer support ai", ["Chat message (AI agent)", "Agent status"]),
    (r"(customer|employee|partner|vendor) portal", ["Dashboard shell", "Sidebar"]),
    (r"employee onboarding", ["Stepper (wizard)", "Onboarding flow", "Checkbox"]),
    (r"card input", ["Text field", "Masked value"]),
    (r"card delivery", ["Status timeline", "Map (Markers, Route, Area)"]),
    (r"card activation|replace card|block card", ["Stepper (wizard)", "Dialog (Confirm, Destructive, Form)"]),
    (r"quantity selector", ["Stepper", "Product card"]),
    (r"range selector", ["Slider (Single, Range)", "Date picker"]),
    (r"store (hours|inventory)", ["Description list", "Data table (Default, Compact)"]),
    (r"store card", ["Card (Outlined, Stone, Elevated)", "Map (Markers, Route, Area)"]),
    (r"resource planner", ["Gantt (Weeks, Days)", "Calendar (Week, Month)"]),
    (r"field label|required indicator|optional indicator", ["Text field", "Inline validation"]),
    (r"check-?in", ["Status timeline", "Code display (QR, Barcode)", "Auth screen"]),
    (r"visitor", ["Code display (QR, Barcode)", "List item", "Data table"]),
    (r"(fund|property|plan|product|vehicle|policy) comparison", ["Data table (Default, Compact)", "Pricing card"]),
    (r"command cent", ["Dashboard shell", "Map (Markers, Route, Area)", "Alert"]),
    (r"linked account", ["List item", "Sync badge"]),
    (r"availability indicator|product availability", ["Status pill", "Badge"]),
    (r"booking history|order history|visit history", ["Timeline (Activity, Compact)", "Data table (Default, Compact)"]),
    (r"inline alert", ["Alert", "Inline validation"]),
    (r"inline editing", ["Data table (Default, Compact)", "Text field"]),
    (r"stock movement|move in|move out", ["Status timeline", "Data table (Default, Compact)"]),
    (r"interview panel", ["Avatar group", "Calendar (Week, Month)"]),
    (r"claim type|case type|ticket type", ["Option card (Radio, Checkbox)", "Select"]),
    (r"case officer|account manager|relationship manager", ["Avatar", "Select"]),
    (r"buy/sell|buy / sell|trade order", ["Segmented control", "Amount input", "Description list"]),
    (r"policy (details|term)|insurance information|coverage details", ["Description list", "Card (Outlined, Stone, Elevated)"]),
    (r"scheduled (transfer|payment)", ["Payment row (Debit, Credit, Pending)", "Date picker"]),
    (r"transaction filter", ["Filter chip", "Menu"]),
    (r"expense (approval|claim|report)", ["Status timeline", "Field review row", "Payment row (Debit, Credit, Pending)"]),
    (r"suspicious transaction|transaction monitoring|fraud alert", ["Alert", "Data table (Default, Compact)", "Status pill"]),
    (r"transaction dispute|chargeback", ["Status timeline", "Comment (Comment, Reply, Internal note)"]),
    (r"payment failure|payment failed", ["Error state (Load failed, Offline)", "Alert"]),
    (r"bill breakdown|fee breakdown|price breakdown", ["Description list", "Amount input"]),
    (r"invest money|buy order|sell order", ["Segmented control", "Amount input", "Description list"]),
    (r"loan app|account opening|open account", ["Stepper (wizard)", "Onboarding flow", "Form section"]),
    (r"account closure|close account", ["Dialog (Confirm, Destructive, Form)", "Stepper (wizard)"]),
    (r"add beneficiary|add payee", ["Form section", "Text field"]),
    (r"beneficiary management|payee management", ["List item", "Data table (Default, Compact)"]),
    (r"customer portfolio|portfolio overview", ["Donut (Donut, Pie)", "Data table (Default, Compact)"]),
    (r"customer relationship|relationship history", ["Timeline (Activity, Compact)", "Description list"]),
    (r"^customer support$", ["Chat message", "Status timeline"]),
    (r"driver assignment", ["Select", "Avatar"]),
    (r"guest request", ["Status timeline", "Status pill"]),
    (r"(patient|doctor|delivery) queue", ["List item", "Status pill", "Kanban card"]),
    (r"customer account", ["List item", "Description list"]),
    (r"^(insurance|insurance policy|policy|risk)$", ["Card (Outlined, Stone, Elevated)", "Description list", "Status pill"]),
    (r"^add money$|top.?up", ["Amount input", "Option card (Radio, Checkbox)"]),
    (r"^cancellation$", ["Dialog (Confirm, Destructive, Form)", "Status pill"]),
    (r"thinking indicator|typing indicator", ["Agent status", "Chat message"]),
    (r"order list", ["Data table (Default, Compact)", "List item"]),
    (r"ai disclaimer", ["Banner", "Citation"]),
    (r"ai tool call", ["Agent status", "Code block"]),
    (r"agent approval", ["Dialog (Confirm, Destructive, Form)", "Field review row"]),
    (r"booking card", ["Card (Outlined, Stone, Elevated)", "Status pill"]),
    (r"appointment confirmation|booking confirmation", ["Description list", "Status pill"]),
    (r"appointment reminder|payment reminder", ["Notification item", "Badge"]),
    (r"monthly repayment", ["Stat tile", "Amount input"]),
    (r"performance review|interview scorecard", ["Rating", "Form section", "Data table"]),
    (r"balance sheet|cash flow statement|income statement", ["Data table (Default, Compact)", "Stat tile"]),
    (r"usage alert", ["Alert", "Progress bar"]),
    (r"usage limit|quota", ["Progress bar", "Stat tile"]),
    (r"cost centre|cost center", ["Select", "Data table"]),
    (r"market price", ["Stat tile", "Line chart (Single, Compare)"]),
    (r"email campaign", ["Card (Outlined, Stone, Elevated)", "Status pill"]),
    (r"card settings|manage card", ["List item (Toggle)", "Switch"]),
    (r"compare product", ["Data table (Default, Compact)", "Product card"]),
    (r"product list", ["List item", "Product card"]),
    (r"product specification", ["Description list", "Accordion"]),
    (r"product variant", ["Option card (Radio, Checkbox)", "Segmented control"]),
    (r"job listing", ["Card (Outlined, Stone, Elevated)", "List item"]),
    (r"project overview", ["Dashboard shell", "Stat tile"]),
    (r"care team", ["Avatar group", "List item"]),
    (r"job role", ["Select", "Badge"]),
    (r"staff mode", ["Switch", "Segmented control"]),
    (r"^accounting$", ["Data table (Default, Compact)", "Stat tile"]),
    (r"application status", ["Status timeline", "Status pill"]),
    (r"recommend|recently viewed|related product", ["Carousel", "Product card", "Media card"]),
    (r"(aml|emergency|safety|security|permission|shipment|fraud) alert", ["Alert", "Banner", "Notification item"]),
    (r"inventory (adjustment|management)|^inventory$|asset information|^assets?$|^units?$", ["Data table (Default, Compact)", "Description list", "Stepper"]),
    (r"vehicle (health|service)|property management", ["Description list", "Status timeline", "Card (Outlined, Stone, Elevated)"]),
    (r"(premium|repayment|payment|amortisation|amortization) schedule", ["Data table (Default, Compact)", "Timeline (Activity, Compact)"]),
    (r"event card", ["Card (Outlined, Stone, Elevated)", "Date picker"]),
    (r"(investment|order|payment|transfer) confirmation", ["Description list", "Status pill", "Toast"]),
    (r"confirm button", ["Button (Primary, Secondary, Ghost, Danger)", "Dialog (Confirm, Destructive, Form)"]),
    (r"contextual help drawer|help panel", ["Drawer", "Contextual help"]),
    (r"ai context", ["Citation (Inline, Card)", "Badge"]),
    (r"meter history", ["Line chart (Single, Compare)", "Data table (Default, Compact)"]),
    (r"no search results|search empty", ["Empty state (Page, Inline)", "Search field (Large, Medium)"]),
    (r"pin management", ["List item", "Keypad key"]),
    (r"progress bar", ["Progress bar", "Progress ring"]),
    (r"search bar|search highlight", ["Search field (Large, Medium)", "Command palette"]),
    (r"table (empty|loading|error)", ["Data table (Default, Compact)", "Empty state (Page, Inline)", "Skeleton"]),
    (r"empty state|no data state|ai empty|(no results|first use|getting started) state", ["Empty state (Page, Inline)", "Error state (Load failed, Offline)"]),
    (r"(error|offline|maintenance|retry) state", ["Error state (Load failed, Offline)", "Empty state (Page, Inline)"]),
    (r"(error|success|warning|info|validation) message", ["Inline validation", "Alert"]),
    (r"chat bubble", ["Chat message", "Prompt composer"]),
    (r"button toolbar", ["Toolbar", "Button group"]),
    (r"fixed header|sticky header", ["Data table (Default, Compact)", "Section header"]),
    (r"maintenance message", ["Banner", "Alert"]),
    (r"(status|active|price|date|category|saved|quick) filter|filter (summary|chip|bar)|^filters?$", ["Filter chip", "Menu"]),
    (r"currency (picker|selector)", ["Select", "Amount input"]),
    (r"treatment plan|care plan", ["Checkbox", "Status timeline", "List item (Toggle)"]),
    (r"work package", ["Kanban card", "Data table"]),
    (r"time picker", ["Time picker", "Wheel picker", "Date picker"]),
    (r"date of birth|birthday|\bdob\b", ["Wheel picker"]),
    (r"colou?r picker", ["Colour swatch picker", "Tokens (color/*)"]),
    (r"branch (picker|selector|locator)|banking branch", ["Select", "Map (Markers, Route, Area)", "List item"]),
    (r"^processing$|^in review$", ["Status pill", "Badge"]),
    (r"review portfolio", ["Donut (Donut, Pie)", "Stat tile", "Data table"]),
    (r"form (column|row|footer|header)", ["Form section", "Text field"]),
    (r"column (sorting|filtering|reordering|selector)", ["Data table (Default, Compact)", "Menu"]),
    (r"support ticket|^ticket$", ["Status timeline", "Status pill", "Comment"]),
    (r"planting|harvest", ["Calendar (Week, Month)", "Status timeline"]),
    (r"heart rate|blood pressure|vital", ["Stat tile", "Sparkline"]),
    (r"service area", ["Map (Markers, Route, Area)", "List item"]),
    (r"source of funds|funding source", ["Option card (Radio, Checkbox)", "Select"]),
    (r"data grid", ["Data table (Default, Compact)", "Checkbox"]),
    (r"date range", ["Date picker", "Filter chip"]),
    (r"return request|refund request", ["Status timeline", "Field review row", "Status pill"]),
    (r"production line|production monitoring|production output", ["Status pill", "Gauge (Arc, Meter)", "Stat tile"]),
    (r"production order|production schedule|work order", ["Kanban card", "Status timeline", "Data table"]),
    (r"timeline chart", ["Gantt (Weeks, Days)", "Timeline (Activity, Compact)"]),
    (r"selectable (table|list)|bulk selection", ["Data table", "Checkbox", "Action bar"]),
    (r"\b(chord|sunburst|network graph|dendrogram|parallel coordinates|voronoi|streamgraph|marimekko|alluvial)\b", ["Pattern (specialist chart: build with the data-viz library inside a Chart header + card, colours from color/dataviz/*)", "Chart legend", "Chart tooltip"]),
    (r"candlestick|ohlc", ["Candlestick (Candlestick, OHLC)", "Chart tooltip"]),
    (r"sankey", ["Sankey (Flow, Funnel flow)", "Chart tooltip"]),
    (r"gantt", ["Gantt (Weeks, Days)", "Chart header"]),
    (r"treemap", ["Treemap (Flat, Grouped)", "Chart tooltip"]),
    (r"radar", ["Radar (Single, Compare)", "Chart legend"]),
    (r"box plot", ["Box plot", "Chart tooltip"]),
    (r"bubble chart|\bbubble\b$", ["Scatter plot (Bubble)", "Chart legend"]),
    (r"scatter", ["Scatter plot (Scatter)", "Chart tooltip"]),
    (r"histogram", ["Histogram", "Chart tooltip"]),
    (r"waterfall|variance|bridge", ["Waterfall", "Chart legend"]),
    (r"gauge|meter\b|oee|utilisation|capacity", ["Gauge (Arc, Meter)", "Stat tile"]),
    (r"bullet|target vs actual|goal chart|revenue target|production target|budget vs", ["Bullet chart", "Combo chart (Target vs actual)"]),
    (r"pareto|dual-axis|dual axis|\bcombo\b", ["Combo chart (Bar and line)", "Chart legend"]),
    (r"calendar heatmap|cohort", ["Calendar heatmap", "Heatmap"]),
    (r"heatmap", ["Heatmap", "Chart legend"]),
    (r"area chart|\barea\b$|streaming usage|consumption forecast", ["Area chart", "Chart legend"]),
    (r"stacked|grouped bar|column chart", ["Stacked bar chart (Stacked, Grouped, 100%)", "Chart legend"]),
    (r"funnel|conversion|pipeline stage", ["Funnel", "Chart tooltip"]),
    (r"sparkline|trend chart|kpi \+ sparkline", ["Sparkline", "Stat tile"]),
    (r"pie|donut|asset allocation|portfolio allocation|allocation", ["Donut (Donut, Pie)"]),
    (r"\bline chart|performance chart|portfolio chart|market performance|\bline\b$|forecast|projection", ["Line chart (Single, Compare)", "Chart tooltip"]),
    (r"bar chart|\bbar\b$", ["Bar chart (Vertical, Horizontal)", "Chart tooltip"]),
    (r"chart legend|legend", ["Chart legend"]),
    (r"chart tooltip|data point", ["Chart tooltip"]),
    (r"\baxis\b|\bgrid\b$|chart type selector|metric selector|period selector|time range|chart toggle|chart filter|chart export|full screen chart|zoom|pan\b|drill|comparison$|benchmark|data table view", ["Chart header", "Segmented control", "Menu"]),
    (r"kpi|\bmetric|statistic|scorecard|summary card|stat\b|balance|revenue|profit|loss|roi|growth|yield|return\b|usage\b|data usage|voice usage|sms usage|quota|range$", ["Stat tile", "Revenue hero"]),
    (r"progress|completion|course progress|loading$", ["Progress bar", "Progress ring"]),
    (r"status bar|navigation bar|home indicator", ["Golden screens (OS chrome from the official Apple iOS and iPadOS kits or the Material 3 kit)", "Bottom navigation"]),
    (r"focus ring|focus trap|keyboard navigation|keyboard shortcut", ["Kbd", "Tokens (color/border/focus, focus/halo)"]),
    (r"keyboard|keypad|pin\b|pin input", ["Keypad key", "Keypad", "OTP input"]),
    (r"browser|safari|chrome", ["Golden screens (browser chrome from the official Apple macOS kit or the Material 3 kit)", "Top navigation"]),
    (r"skip link", ["Skip link"]),
    (r"screen reader|live region|announcement$|error announcement|accessible", ["Spec (specs/03 Accessibility baseline: roles, live regions, labels)", "Inline validation"]),
    (r"reduced motion", ["Tokens (Motion collection Reduced mode, data-motion)"]),
    (r"high contrast|light mode|dark mode|theme", ["Tokens (Theme collection: Light, Dark, High contrast)"]),
    (r"touch target", ["Tokens (platform/touch-target)"]),
    (r"tour|walkthrough|coachmark|guided tooltip|onboarding hint|feature discovery|what's new", ["Coachmark"]),
    (r"tooltip", ["Tooltip"]),
    (r"popover|faq popover|context popover", ["Popover"]),
    (r"lightbox|image viewer|video viewer|preview overlay|gallery|photo evidence|site photo|property gallery|product gallery", ["Media viewer", "Image placeholder", "Carousel"]),
    (r"document viewer|pdf preview|document preview|file preview|drawing|floor plan|invoice$|statement|resume|contract$|clause|policy documents|travel document", ["Document viewer", "File item"]),
    (r"signature|proof of delivery|\bsign\b", ["Signature field"]),
    (r"upload|attachment|\bfile\b|files$|document upload|supporting documents|prescription upload|creative asset|evidence|drawing|revision|version history|file version", ["File upload", "File item"]),
    (r"masked|show / hide|account number|card details|api key|citizen id|patient id|student id|policy number|tracking number|vin\b|sku|mobile number|sim\b|esim", ["Masked value", "Description list"]),
    (r"qr|barcode|boarding pass|e-ticket|event ticket|scanner|scan|product scanner|price checker|pickup", ["Code display (QR, Barcode)", "Camera viewfinder (Scan code)"]),
    (r"face verification|fingerprint|biometric|identity verification|kyc|document verification|customer verification|identity check|ekyc|ekyb|verify identity", ["Camera viewfinder (Document, Face)", "Status timeline", "Field review row"]),
    (r"camera|photo\b", ["Camera viewfinder"]),
    (r"seat|room selector|unit selector|bed assignment|table availability|table assignment|bin location|berth|docking|warehouse map|parking", ["Seat map (Rows, Tables)"]),
    (r"\bmap\b|marker|locator|\blocation|geolocation|route|directions|distance|service area|coverage map|service radius|delivery radius|gps|ais position|vehicle tracking|delivery location|origin|destination|address picker", ["Map (Markers, Route, Area)", "List item"]),
    (r"address", ["Form section", "Text field", "Description list"]),
    (r"rule builder|condition|filter builder|search builder|advanced filter|advanced search|\bsegment\b|audience|rule\b|trigger$", ["Condition builder (Single, Group)"]),
    (r"workflow|automation|flow builder|branch|approval chain|approval step|escalat|execution log|dependency|process", ["Flow node (Trigger, Condition, Action, Approval)", "Status timeline"]),
    (r"tree|org(anisation)? chart|nested list|hierarch|chart of accounts|general ledger|department|category$", ["Tree view"]),
    (r"navigation rail", ["Navigation rail"]),
    (r"bulk|multi select toolbar|selection toolbar|row selection", ["Action bar", "Checkbox", "Data table"]),
    (r"toolbar|button toolbar|rich text|markdown|table editor|heading|paragraph|quote|callout|inline code|ordered list|unordered list|highlight|footnote|annotation", ["Rich text editor", "Toolbar"]),
    (r"comment|internal note|reply|mention|feedback$|\breview$|client review|annotation", ["Comment (Comment, Reply, Internal note)"]),
    (r"citation|\bsource", ["Citation (Inline, Card)"]),
    (r"confidence|risk score|risk rating|probability|patient risk", ["Confidence indicator", "Badge"]),
    (r"extract|field review|data verification|reconciliation|claim assessment|underwriting decision|compliance review|document verification", ["Field review row", "Document viewer (Extraction)"]),
    (r"countdown|timer|\bsla\b|deadline|session timeout|session expired|expiration|due date|waiting time|\beta\b|\betd\b", ["Countdown (Neutral, Warning, Critical)", "Status pill"]),
    (r"selectable card|\boptions?\b|\bplan$|plan comparison|coverage selector|delivery method|payment method selector|payment method|funding source|account selector|card selector|portfolio selector|tenure selector|room type|package|data package|add-on|rider|service package|subscription|tariff|membership", ["Option card (Radio, Checkbox)", "Pricing card"]),
    (r"segmented|view switcher|toggle button", ["Segmented control"]),
    (r"switch$|toggle$|freeze card|unfreeze|feature flag|notification preference|consent|privacy settings|security settings", ["Switch", "Consent row"]),
    (r"checkbox|checklist|task list", ["Checkbox", "List item (Toggle)"]),
    (r"radio", ["Radio"]),
    (r"\bdates?\b|month|year|calendar picker|time slot|schedule selector|availability|appointment|booking|reservation|reschedule|viewing", ["Date picker", "Time picker", "Booking slot grid", "Calendar"]),
    (r"calendar|agenda|event|timetable|class schedule|schedule\b|marketing calendar|content calendar|roster|crew schedule|port schedule", ["Calendar (Week, Month)", "Booking slot grid"]),
    (r"timeline|history|activity|audit|\blog\b|tracking timeline|change log", ["Timeline (Activity, Compact)", "Status timeline"]),
    (r"status|\bstate\b|stage|approved|rejected|\bpending|processing|completed|failed|cancelled|expired|archived|scheduled|paused|suspended|blocked|in review|requires action|verified|unverified|draft|\bactive|inactive", ["Status pill", "Badge"]),
    (r"badge|\btags?\b|chip|pill|label$|counter|dot|priority|severity|indicator|dietary", ["Badge", "Tag", "Status pill"]),
    (r"avatar|profile image|presence|online|offline|away", ["Avatar", "Avatar group"]),
    (r"profile|identity|user card|employee|customer\b|contact|member|owner|assignee|approver|reviewer|manager|stakeholder|participant|guest|lawyer|teacher|student|driver|operator|consultant|agent$|technician|pharmacist|claimant|passenger|crew|lead$|candidate|vendor|client|citizen|insured|beneficiary|nominee|patient", ["Avatar", "List item", "Description list", "Card"]),
    (r"\bkanban\b|\bboard\b|\bcolumn\b", ["Kanban card", "Pattern (Kanban board: columns of Kanban cards)"]),
    (r"\btable|grid|ledger|journal|pivot|list page|transaction history|payment history|order history|claim history|billing history|meter history|holdings", ["Data table (Default, Compact)"]),
    (r"transaction|payment row|card transaction|cash in|cash out|transfer$|refund|cashback|expense", ["Payment row (Debit, Credit, Pending)", "Data table"]),
    (r"amount|currency|price|\bfees?\b|tax|discount|subtotal|total|budget|cost|premium|deal value|exchange|converter|repayment|outstanding|loan amount", ["Amount input", "Description list", "Stat tile"]),
    (r"chat|message|conversation|thread|typing|read receipt|delivery receipt|voice message|ai message|system message", ["Chat message", "Prompt composer"]),
    (r"\bvoice|audio|podcast|call log|voice call|transcript|waveform", ["Voice recorder", "Audio player"]),
    (r"video|media player|playback|episode|continue watching|watchlist|playlist|teleconsultation|video call", ["Video player", "Media card", "Carousel"]),
    (r"image|thumbnail|illustration|\blogo\b|media\b|content card|article card|recommend|recently viewed|related product|creative", ["Image placeholder", "Media card"]),
    (r"notification|reminder|alert$|push|bell", ["Notification item", "Badge", "Toast"]),
    (r"toast|snackbar|undo", ["Toast"]),
    (r"banner|announcement|maintenance message", ["Banner"]),
    (r"alert|warning|security warning|fraud|aml|suspicious|allergy warning|drug interaction|safety|exception|outage|recall|incident", ["Alert", "Banner"]),
    (r"inline validation|validation|error message|success message|warning message|info message|helper text|required|optional indicator", ["Inline validation", "Text field"]),
    (r"empty|no data|no results|first use|getting started|ai empty", ["Empty state (Page, Inline)"]),
    (r"error|404|403|500|timeout|offline|connection|permission error|access denied|something went wrong|network|retry", ["Error state (Load failed, Offline)"]),
    (r"skeleton|shimmer|spinner|loading|pull to refresh|thinking|streaming", ["Skeleton", "Spinner", "Agent status"]),
    (r"modal|dialog|confirmation|confirm|alert dialog|full screen modal", ["Dialog (Confirm, Destructive, Form)"]),
    (r"bottom sheet|action sheet", ["Bottom sheet (Picker, Actions)"]),
    (r"drawer|side sheet|panel|help panel|notification center|notification panel", ["Drawer"]),
    (r"quick action", ["Quick action", "Button group"]),
    (r"\bassign|assignee|delegate|officer assignment|adjuster", ["Select", "Avatar", "Comment"]),
    (r"menu|overflow|more button|context|user menu|quick actions", ["Menu", "Icon button"]),
    (r"command", ["Command palette"]),
    (r"breadcrumb", ["Breadcrumbs"]),
    (r"pagination|load more", ["Pagination"]),
    (r"stepper|wizard|step\b|progress navigation|onboarding|import wizard|export wizard|application form|loan appl|apply loan|open account", ["Stepper (wizard)", "Onboarding flow", "Form section"]),
    (r"\btabs?\b|tab bar", ["Tabs", "Bottom navigation"]),
    (r"sidebar|side navigation|navigation drawer|section navigation|anchor navigation", ["Sidebar", "Nav item"]),
    (r"header|navbar|top navigation|page header|dashboard header|back navigation", ["Top navigation", "Top app bar", "Section header"]),
    (r"footer", ["Footer"]),
    (r"search", ["Search field (Large, Medium)", "Command palette", "Empty state"]),
    (r"filter|sort|group by|clear", ["Filter chip", "Menu", "Drawer"]),
    (r"password|\botp\b|code input|verification code|email verification|phone verification|passkey|login|signup|logout|account recovery|password reset|pin reset|security challenge|captcha|trusted device|device verification|authentication", ["Auth screen", "OTP input", "Text field"]),
    (r"phone", ["Phone field"]),
    (r"email|url|text input|^input$|textarea|number input|percentage|masked input|input states|field label|field$|\bform$|form group|form row|form column|form footer|form header|form summary|fieldset|form section", ["Text field", "Text area", "Form section"]),
    (r"autocomplete|combobox|select|dropdown|picker|selector|country|language|emoji|icon picker|resource|store|branch", ["Select", "Combobox", "Multi-select tags"]),
    (r"colou?r", ["Colour swatch picker", "Tokens (color/*)"]),
    (r"slider|range", ["Slider (Single, Range)"]),
    (r"quantity|stepper$", ["Stepper"]),
    (r"rating|csat|nps|\breview", ["Rating", "Testimonial card"]),
    (r"\bproducts?\b|item card|menu item|medicine card|property card|vehicle card|hotel card|store card|lead card|deal card|candidate card|shipment card|case card|policy card|order card|task card|project card|campaign card|card", ["Card (Outlined, Stone, Elevated)", "Product card", "List item"]),
    (r"cart|checkout|order summary|order review|shipping|billing address", ["Checkout", "Payment row", "Description list"]),
    (r"pricing|\bplan", ["Pricing card", "Pricing section"]),
    (r"faq", ["Accordion", "FAQ section"]),
    (r"accordion|expandable|collapsible", ["Accordion"]),
    (r"carousel|slider\b", ["Carousel"]),
    (r"code block|api$|webhook|integration", ["Code block", "Provider row", "Integration orbit"]),
    (r"ai\b|assistant|copilot|prompt|generated|regenerate|human handoff|agent|memory|personalisation|ai insight|explanation", ["Prompt composer", "Chat message (AI agent)", "Agent status", "Citation"]),
    (r"dashboard builder|page builder|form builder|report builder|configuration builder|role builder", ["Pattern (builder: Drawer + Condition builder + Option card + Data table)", "Dashboard shell"]),
    (r"dashboard|widget|console|analytics|admin|command center", ["Dashboard shell", "Stat tile", "Chart header"]),
    (r"settings|preference", ["Settings page", "List item (Toggle)", "Consent row"]),
    (r"button|\bactions?\b|save|submit|cancel|reset|copy|share|download|upload button|\bprint|export|import|edit|delete|archive|duplicate|move|add|remove|\bback\b|close|more\b|confirm button|retry button|refresh|redo", ["Button (Primary, Secondary, Ghost, Danger)", "Icon button", "Button group", "Split button"]),
    (r"link", ["Link"]),
    # Broad domain rules (last, so specific rules above win)
    (r"payment|\bbill|receipt|transfer|wallet|money|\bloan|invoice|payout|refund|top.?up", ["Payment row", "Status pill", "Description list"]),
    (r"approval|request|application|submission|\bclaim|\bcase\b|ticket|verification|assessment|inspection|\breview\b", ["Status timeline", "Field review row", "Status pill"]),
    (r"\border\b|\borders\b|shipment|delivery|tracking|parcel|dispatch", ["Status timeline", "Card", "Map"]),
    (r"permission|\brole|\baccess\b|team|organi[sz]ation|member|staff|user", ["Data table", "Switch", "Avatar"]),
    (r"\btask|project|queue|maintenance|work order|job\b", ["Kanban card", "Data table", "Status pill"]),
    (r"account", ["List item", "Masked value", "Sync badge"]),
    (r"document|certificate|record\b|report\b", ["File item", "Document viewer"]),
    (r"property|vehicle|inventory|wishlist|listing|unit\b|asset\b", ["Product card", "Data table"]),
    (r"risk|insurance|policy\b|coverage", ["Status pill", "Gauge", "Description list"]),
    (r"goal|target|milestone", ["Progress ring", "Stat tile"]),
    (r"check.?in|visitor|appointment|booking|reservation", ["Booking slot grid", "Calendar", "Status pill"]),
    (r"promotion|voucher|coupon|reward|loyalty|\bpoints\b", ["Card", "Badge", "Countdown"]),
]

# Section defaults keep every line covered even when no keyword applies (by inventory section number).
SECTION_DEFAULT = {
    0: ["Tokens (Foundations: Primitives, Theme, Space, Density, Motion, Typography, Brand, System, Platform, Component, Viewport)"],
    1: ["Button (Primary, Secondary, Ghost, Danger)", "Icon button"], 2: ["Text field", "Form section"], 3: ["Checkbox", "Radio", "Select"],
    4: ["Date picker", "Select", "Combobox"], 5: ["Top navigation", "Sidebar", "Bottom navigation"], 6: ["Menu", "Command palette"], 7: ["Card (Outlined, Stone, Elevated)"],
    8: ["List item (Navigation, Value, Toggle)"], 9: ["Data table (Default, Compact)"], 10: ["Status pill", "Badge"], 11: ["Alert", "Banner", "Toast"],
    12: ["Skeleton", "Spinner", "Progress bar"], 13: ["Empty state", "Error state"], 14: ["Dialog", "Bottom sheet", "Drawer"], 15: ["Tooltip", "Popover", "Coachmark"],
    16: ["Search field", "Command palette"], 17: ["Filter chip", "Menu", "Drawer"], 18: ["Line chart", "Bar chart"], 19: ["Chart header", "Chart legend", "Chart tooltip"],
    20: ["Avatar", "Description list"], 21: ["Image placeholder", "Media card", "Media viewer"], 22: ["File upload", "File item", "Document viewer"],
    23: ["Chat message", "Prompt composer", "Comment"], 24: ["Notification item", "Toast", "Drawer"], 25: ["Calendar", "Booking slot grid", "Date picker"],
    26: ["Avatar", "List item", "Tree view"], 27: ["Dashboard shell", "Stat tile", "Chart header"], 28: ["Flow node", "Status timeline", "Condition builder"],
    29: ["Kanban card", "Checkbox", "Gantt"], 30: ["Status timeline", "Flow node (Approval)", "Comment"], 31: ["Auth screen", "OTP input", "Text field"],
    32: ["Consent row", "Masked value", "Timeline"], 33: ["Map", "List item"], 34: ["Product card", "Checkout"], 35: ["Payment row", "Amount input", "Option card"],
    36: ["Stat tile", "Description list"], 37: ["Prompt composer", "Chat message (AI agent)", "Agent status", "Citation", "Confidence indicator"],
    38: ["Rich text editor", "Toolbar"], 39: ["Spec (specs/03 Accessibility baseline)", "Skip link"], 40: ["Pattern (composed from Data table, Drawer, Flow node, Condition builder)"],
}
INDUSTRY_DEFAULT = ["Card (Outlined, Stone, Elevated)", "List item", "Status pill", "Description list", "Status timeline"]  # 41-72


def title(s):
    out = []
    for w in s.split():
        if w in ("UI", "AI", "B2B", "CRM", "HR", "F&B", "OEE", "API"):
            out.append(w)
        elif w == "SAAS":
            out.append("SaaS")
        else:
            out.append(w.capitalize() if not w.startswith("E-") else "E-commerce")
    return " ".join(out)


def resolve(item, section, group=""):
    low = item.lower()
    if (group.lower(), low) in CONTEXT_RULES:
        return CONTEXT_RULES[(group.lower(), low)], True
    for secs, pat, comps in SECTION_RULES:
        if section in secs and re.search(pat, low):
            return comps, True
    if section == 0 or group.lower() == "foundations":
        for pat, comp in FOUNDATION_RULES:
            if re.search(pat, low):
                return (comp if isinstance(comp, list) else [comp]), True
    hits = []
    for pat, comps in RULES:
        if re.search(pat, low):
            for c in comps:
                if base(c) not in {base(h) for h in hits}:
                    hits.append(c)
            if len(hits) >= 2:
                break
    if not hits:
        return SECTION_DEFAULT.get(section, INDUSTRY_DEFAULT if 41 <= section <= 72 else ["Pattern (see make-kit/guidelines/patterns.md)"])[:4], False
    return hits[:4], True


def base(c):
    if c in INDEX:
        return c
    return re.sub(r"\s*\([^()]*\)$", "", c)


def main():
    lines = open(INV).read().splitlines()
    out, sec, secname, group = [], -1, "", ""
    rows, bad = [], []
    for raw in lines:
        s = raw.strip().lstrip("*").strip()
        if not s or set(s) <= set("=↓ "):
            continue
        arrow = s.startswith("→")
        s = s.lstrip("→").strip()
        m = re.match(r"^(\d{2}) — (.+)$", s)
        if m:
            sec, secname, group = int(m.group(1)), title(m.group(2)), ""
            continue
        if sec < 0:
            continue
        if not arrow and re.fullmatch(r"[A-Z0-9 /&()'’.-]{3,}", s) and not re.search(r"[a-z]", s) and len(s.split()) <= 4 and sec >= 41:
            group = title(s)
            continue
        if re.match(r"^(tier \d|component chart)", s.lower()):
            group = s
            continue
        comps, ruled = resolve(s, sec, group if sec >= 41 else "")
        for c in comps:
            b = base(c)
            if b not in INDEX and not any(b.startswith(n) for n in NON_COMPONENT):
                bad.append(f"{secname}: {s} -> {c}")
        rows.append((sec, secname, group, s, comps, ruled))
    n_fb = sum(1 for r in rows if not r[5])
    share = n_fb / len(rows)
    md = ["# Coverage map · master inventory → One components", "",
          f"Every line of the master inventory ({len(rows)} items in {len(set(r[0] for r in rows))} sections, `docs/inventory/master-inventory.txt`) resolves to shared One components, a variant or property of one, tokens, a spec, or a documented pattern. One never ships a component per industry: an insurance claim, a shipment and a support ticket are all `Card` + `Status pill` + `Status timeline` + `Field review row` with different content.",
          "", f"How the mapping is made: {len(rows) - n_fb} items ({100 - round(share * 100)}%) match an explicit rule for that item; {n_fb} ({round(share * 100)}%) take their section's shared default (marked † in the table: the section's standard pattern, for example an industry list resolving to Card, List item, Status pill and Description list), and are the first place to look when a brief needs something more specific.", "", "Generated by `scripts/coverage.py`. CI fails if a line names a component missing from the Figma index, or if more than 25% of lines fall back to a section default. Components added in Core 1.8 to close gaps found in this map: Gradient, Image placeholder, platform chrome (8), 18 chart and chart-control sets, Navigation rail, Tree view, Action bar, Toolbar, Skip link, Option card, Masked value, Signature field, Condition builder, Seat map, Rich text editor, File item, Comment, Countdown, Code display, Map, Confidence indicator, Citation, Field review row, Document viewer, Flow node, Coachmark, Media viewer, Camera viewfinder.",
          "", "Document AI references (intelligent document processing: upload, classify, extract, verify, route) map to File upload → File item → Document viewer (Extraction) → Field review row with Citation and Confidence indicator → Flow node and Condition builder for routing → Data table for batches.", ""]
    cur = None
    for sec, secname, group, item, comps, ruled in rows:
        if sec != cur:
            cur = sec
            md += ["", f"## {sec:02d} · {secname}", "", "| Item | One |", "|---|---|"]
        label = f"{group} · {item}" if group and sec >= 41 else item
        md.append(f"| {label} | {', '.join(comps)}{'' if ruled else ' †'} |")
    open(os.path.join(ROOT, "docs", "COVERAGE.md"), "w").write("\n".join(md) + "\n")
    used = {base(c) for r in rows for c in r[4] if base(c) in INDEX}
    print(f"coverage: {len(rows)} items, 100% mapped ({len(rows) - n_fb} by rule, {n_fb} by section default = {share:.0%}); {len(used)} of {len(INDEX)} Core sets referenced")
    neg = []
    for want_sec, label, comp in NEGATIVE_CHECKS:
        for sec, secname, group, item, comps, ruled in rows:
            lab = f"{group} · {item}" if group and sec >= 41 else item
            if (want_sec is None or sec == want_sec) and lab == label and comps and (base(comps[0]) == comp or comps[0].startswith(comp)):
                neg.append(f"{lab} -> {comp}")
    labels = {(r[0], f"{r[2]} · {r[3]}" if r[2] and r[0] >= 41 else r[3]) for r in rows}
    dead = [l for sec_, l, _ in NEGATIVE_CHECKS if not any(lab == l and (sec_ is None or s_ == sec_) for s_, lab in labels)]
    if dead:
        print("negative checks that match no row (fix the label):\n" + "\n".join(dead)); sys.exit(1)
    if neg:
        print("known-bad mappings are back:\n" + "\n".join(neg)); sys.exit(1)
    if share > 0.25:
        print("too many section-default rows (> 25%): add rules"); sys.exit(1)
    if bad:
        print("unknown component names:\n" + "\n".join(bad[:40]))
        sys.exit(1)


if __name__ == "__main__":
    main()
