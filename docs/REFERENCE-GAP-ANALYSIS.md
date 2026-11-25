# Reference-system gap analysis (1.6.0, 23 Nov 2026)

Every component found in ten public design systems and in a community component collection, mapped to the One set that covers it, the 36 sets built in 1.6.0 to close the gaps, and the parts left out on purpose. One builds its own version of each in the One language; nothing is copied from the reference systems.

Sources: ten widely used public design systems, compared by their published component lists (names withheld, DEC-16).

## Covered by an existing One set (concept -> One)
Accordion/Collapse/Details/Disclosure/Summary detail/Expandable section -> Accordion
Alert/Section message/Inline message/Message bar/Notification/Scoped notification/In-line alert/Callout -> Alert, Banner
Toast/Flag/Snackbar/Message -> Toast
App bar/Top app bar/Navigation bar (iOS)/Page header (mobile) -> Top app bar
Bottom navigation/Navigation bar (System B)/Tab bar (iOS) -> Tab bar
Navigation rail -> Navigation rail; Side navigation/Nav list/Vertical navigation/Sidebar/Navigation drawer -> Sidebar, Drawer
Global header/UI shell/navigation shell/Top bar -> Top navigation, Dashboard shell
Avatar/Persona image/Circle badge -> Avatar; Avatar group/Avatar stack -> Avatar group
Badge/Counter label/Counter -> Badge; Lozenge/State label/Status light/Info label -> Status pill
Tag/Pill/Token/Chip (input, assist, suggestion)/Label/Date label -> Tag; Filter chip -> Filter chip
Tag picker/Text input with tokens/Token field/Multiselect -> Multi-select tags
Breadcrumb/Path control -> Breadcrumbs; Pagination -> Pagination; Steps/Progress tracker/Progress indicator/Path/Steplist -> Stepper (wizard)
Button/Action button/Pressable -> Button; Icon button/Button icon/Clear button/Close button -> Icon button
Button group/Action group/Segmented button -> Button group; Split button/Menu buttons/Pull-down button -> Split button
FAB/Float button/FAB menu -> Floating action button; Link/Anchor (link) -> Link
Card/Tile/Legacy card/Callout card -> Card, Feature card; Media card -> Media card; Visual picker/Selectable tile/Object tile -> Option card
Checkbox/Checkbox group/Checkbox button -> Checkbox; Radio/Radio group -> Radio; Toggle/Switch/Toggle switch/Setting toggle/Checkbox toggle -> Switch
Content switcher/Segmented/Segmented control/Tab view (small) -> Segmented control
Text field/Input/Text input/Field/Form control/Form element -> Text field; Text area -> Text area
Search/Search box/Search field/Search bar -> Search field
Select/Dropdown/Picker/Pop-up button/Native select -> Select; Combobox/Autocomplete/Lookup/Select panel/Combo box/Listbox/Option list -> Combobox
Number input/Spin button/Input number/Number field/Stepper (iOS guidelines)/Counter (System F) -> Stepper
Slider/Range/Range slider -> Slider; Rating/Rate/Rating indicator -> Rating
Date picker/Datepicker/Date time picker/Calendar picker -> Date picker, Calendar; Time picker -> Time picker
File uploader/Upload/Drop zone/File selector/Image well -> File upload; Files -> File item
Digit entry/One-time code -> OTP input; Colour swatch/Swatch group -> Colour swatch picker
Rich text editor/Publisher -> Rich text editor; Expression/Condition builder -> Condition builder
Form/Form layout/Form section -> Form section
Data table/Dynamic table/Table/Index table/Structured list/Lists and tables/Pro table -> Data table
List/Contained list/Action list/Resource list/Resource item/Exception list/List view -> List item
Descriptions/Description list/Pro descriptions -> Description list; Statistic/MetricText/Big number -> Stat tile
Timeline/Activity timeline/Feed -> Timeline, Notification item; Comment/Chat/Docked composer -> Comment, Chat message, Prompt composer
Tooltip -> Tooltip; Popover/Inline dialog/Popup/Anchored overlay/Popconfirm -> Popover
Dialog/Modal/Modal dialog/Alert dialog/Confirmation dialog/Prompt/Alert (iOS guidelines) -> Dialog
Bottom sheet/Tray/Sheet/Action sheet -> Bottom sheet; Drawer/Side sheet/Panel -> Drawer
Menu/Dropdown menu/Action menu/Context menu/Edit menu/Dynamic menu -> Menu; Mega menu -> Mega menu
Progress bar/Meter -> Progress bar; Progress ring/Progress circle/Activity ring -> Progress ring; Gauge -> Gauge
Spinner/Loading/Inline loading/Spin/Loading indicator/Activity indicator -> Spinner; Skeleton/Skeleton text/box/avatar/page -> Skeleton
Empty state/Blankslate/Illustrated message/Empty -> Empty state; Error state (500/404) -> Error state
Spotlight/Onboarding (spotlight)/Tour/Coach mark/Coach indicator -> Coachmark; Welcome mat/Onboarding -> Onboarding flow
Carousel -> Carousel; Image/Image view/Thumbnail/Video thumbnail -> Image placeholder, Media viewer, Video player
Code/Code snippet/Code block -> Code block, Code display; Keyboard key/Keybinding hint/Kbd -> Kbd
Tabs/Tab list/Underline nav/Underline panels/Scoped tabs/Tab view -> Tabs; Tree/Tree view/Outline view/Table tree (nav) -> Tree view
Toolbar/Action bar/Bottom app bar/Docked utility bar -> Toolbar, Action bar; Command palette -> Command palette
Cookie banner -> Cookie consent; Announcement/Trial bar -> Announcement bar; Map -> Map; Calendar -> Calendar
Charts (iOS guidelines, System F, System G, System I charts) -> 24 chart sets; Status bars, keyboards, web views, windows -> the official official Apple and Material 3 kits (Platform chrome left Core in 1.9.0)
Navigation system/Page layout/Split page layout/Layout/Grid/Flex/Stack/Box/Space/Bleed/Inline -> layout tokens + Sections (not components)

## Gaps to build (One version, in the One language)
1. Divider (System B, System C, System I, System G, iOS guidelines separator)
2. Page header (System A, System H, System F, System E Page)
3. Filter bar (System E Filters/Index filters, System D table toolbar)
4. Save bar (System E Contextual save bar, System F Docked form footer)
5. Inline edit (System A)
6. Cascader (System I Cascader, Tree select)
7. Transfer list (System I Transfer, System F Dueling picklist)
8. Mention input (System I Mentions)
9. Colour picker (System I ColorPicker, System F Color picker, System G Color area/wheel/slider, iOS guidelines Color well)
10. Contextual help (System D Toggletip, System G Contextual help, System C Info label)
11. AI label (System D AI label)
12. Persona (System C Persona)
13. QR code (System I QRCode)
14. Result (System I Result: success, info, warning, 403, 404, 500)
15. Anchor nav / On this page (System I Anchor)
16. Split view (System I Splitter, System F Split view, iOS guidelines Split views)
17. Tree table (System A Table tree, System F Tree grid)
18. Page control (iOS guidelines page controls, System B carousel indicator)
19. Setup checklist (System F Setup assistant, System E setup guide)
20. App launcher (System F App launcher)
21. Watermark (System I Watermark)
22. System notification (iOS guidelines Notifications, Android heads-up) -> the official official Apple and Material 3 kits (left Core in 1.9.0)
23. Home screen widget (iOS guidelines Widgets, Android widgets) -> the official official Apple and Material 3 kits (left Core in 1.9.0)
24. macOS menu bar (iOS guidelines Menu bar) -> the official official Apple and Material 3 kits (left Core in 1.9.0)

## a community collection collection (follow-up request, 23 Nov 2026)
Source: voit.io Full Collection, read component by component. One builds its own version of each: invented names, the One language, no third-party marks.

Covered by an existing One set: Accordion, Aspect ratio (Image placeholder ratios), Badge, Breadcrumb, Button, Button tab (Segmented control, Tabs), Button tile (Option card, Quick action), Card, Checkbox, Color selector (Colour swatch picker), Combobox, Dialog, Digit entry (OTP input), File drop (File upload), Info label (Contextual help), Inline message (Alert, Inline validation), Link, List item, List menu (Menu), List tree (Tree view), Page control, Pagination, Progress bar, Popover, Progress indicator (Progress ring, Spinner, Stepper wizard), Radio, Segmented control, Select, Shortcut (Kbd), Slider, Stepper, Switch, Tag, Text area, Text field, Toast, Toolbar, Tooltip, Wells (Colour picker field, File upload); AI features (Prompt composer, Chat message, Agent status, AI label), Chat input (Prompt composer), Action sheet (Bottom sheet Type=Actions), Alert dialog (Dialog), Collapsible (Accordion), Context menu (Menu), Code snippet (Code block), Color picker, Command search (Command palette), Search field, Table (Data table), Form (Form section), Notification (Notification item, System notification), Navigation bar (Top app bar), Tab bar, Panels (Drawer, Split view), Charts (24 sets), Toolbar, Virtual keyboard (iOS keyboard), Skeleton; Avatar, File type (File item), Keyboard (iOS keyboard, Kbd), Loading (Spinner, Skeleton), Profile images (Avatar, Image placeholder), Status (Status pill); blocks 404 (Error state, Result), Dashboard (Dashboard shell), Features (Feature grid), Footer, Home (Hero split), Login and Registration (Auth screen), Maintenance (Result), Message chat (Chat message, Prompt composer), Report analytics (Dashboard shell + charts), Services (Feature grid, Pricing section), Testimonials (Testimonial wall), FAQ (FAQ section), Activity feed (Timeline, Notification item), Buy/sell (Amount input, Checkout).

Built in 1.6.0 to close the gaps (12 sets, Mobile and Desktop where the layout changes):
1. Scrim (Dimming overlay): Dark, Light
2. Index bar (A to Z scrubber): iOS, Android × Default, Scrubbing
3. Hover card: Person, Booking
4. Payment card (invented issuer, last four digits): Front, Back × Default, Frozen
5. Text selection menu (official official Apple and Material 3 kits since 1.9.0): iOS, Android
6. Date range picker, flight style: Date and time, Range, Range and time × Desktop, Mobile
7. to 12. Sections: Contact section, Blog section, Gallery section, Event list, Product detail, Profile header (Desktop, Mobile)

Left out on purpose: App Store and Google Play badges, brand, press, crypto and social logos, and flags. They are real third-party marks or national symbols, and One uses invented names and no third-party logos (DEC-16).

## Not applicable (product- or platform-specific)
System H BranchName, RelativeTime, Truncate (text utilities); System F Brand band, Builder header, Global navigation app tabs; System I Affix, Masonry (layout behaviour); System A Visually hidden, Portal, Popper, Pragmatic drag and drop (code utilities); iOS guidelines Top shelf, Watch faces, Complications, Ornaments, Dock menus, Column views (tvOS, watchOS, visionOS, macOS Finder only); System C provider, App provider, ConfigProvider (code providers).
