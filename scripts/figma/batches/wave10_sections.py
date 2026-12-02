import sys, os; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from gen import gen, finish
P = '''import { card, stone, muted, row, stack, pill, btnReset, Section } from "./_parts";
import { Button } from "./Button";
import { TextField } from "./TextField";
import { TextArea } from "./TextArea";
import { Checkbox } from "./Checkbox";
import { SearchField } from "./SearchField";
import { StatTile } from "./StatTile";
import { FeatureCard } from "./FeatureCard";
import { PricingCard } from "./PricingCard";
import { Accordion } from "./Accordion";
import { TestimonialCard } from "./TestimonialCard";
import { LogoCloud } from "./LogoCloud";
import { AudioPlayer } from "./AudioPlayer";
import { TopNavigation } from "./TopNavigation";
import { Sidebar } from "./Sidebar";
import { DataTable } from "./DataTable";
import { BookingSlotGrid } from "./BookingSlotGrid";
import { PostCard } from "./PostCard";
import { ProjectCard } from "./ProjectCard";
import { ReviewCard } from "./ReviewCard";
import { ReviewSummary } from "./ReviewSummary";
import { ComparisonCard } from "./ComparisonCard";
import { DeliverableRow } from "./DeliverableRow";
import { KanbanCard } from "./KanbanCard";
import { ChatMessage } from "./ChatMessage";
import { AIAnswer } from "./AIAnswer";
import { NotificationItem } from "./NotificationItem";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { Persona } from "./Persona";
import { Map } from "./Map";
import { Byline } from "./Byline";
import { PullQuote } from "./PullQuote";
import { TrustRow } from "./TrustRow";
import { RevenueHero } from "./RevenueHero";
import { ListItem } from "./ListItem";
import { Avatar } from "./Avatar";
'''
G = 'style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "var(--space-inline-lg)" }}'
def S(name, body, doc, d=None, extra="", pre=""):
    gen(name, body.replace("GRID", G), doc, d or {}, extra, P, pre=pre)

S("Hero split", r'''<Section as="header">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "var(--space-layout-md)", alignItems: "center" }}>
        <div style={stack("var(--space-stack-md)")}>{showBadge && <span className="label-sm" style={{ ...pill(), height: 28, width: "fit-content" }}>New: AI receptionist</span>}
          <h1 className="display-lg" style={{ margin: 0 }}>{headline}</h1><p className="body-lg" style={{ margin: 0, ...muted }}>{body}</p>
          {showActions && <div style={{ ...row, flexWrap: "wrap" }}><Button size="lg">Start free</Button><Button size="lg" variant="secondary">See how it works</Button></div>}
          <span className="body-sm" style={muted}>{socialProof}</span></div>
        <div aria-hidden style={{ position: "relative", overflow: "hidden", aspectRatio: "4 / 3", borderRadius: "var(--radius-xl, 24px)" }}><span aria-hidden className="one-gradient" /></div></div>
    </Section>''', "the page's opening: one headline, one supporting line, one primary action, and a picture beside it.",
 {"headline": '"Your salon, booked while you sleep"', "body": '"Seri Studio answers chats, fills empty slots and takes deposits, so you can stay with the customer in your chair."', "socialProof": '"Used by 1,200 studios across Malaysia"'})

S("Hero statement band", r'''<Section as="header" center eyebrow={eyebrow} title={headline} body={body}>
      {showActions && <div style={{ ...row, justifyContent: "center", flexWrap: "wrap" }}><Button size="lg">Start free</Button><Button size="lg" variant="secondary">Talk to us</Button></div>}
    </Section>''', "a centred statement that opens a page or section; one sentence, up to 2 actions.",
 {"eyebrow": '"For salons and studios"', "headline": '"Fewer no-shows. Fuller weeks."', "body": '"Booking, reminders and deposits in one calm place."'})

S("Stone showcase", r'''<Section tone="stone" title="Hear a real booking" body="The AI receptionist booked Aisyah while the owner was mid-cut.">
      <div style={{ ...card, maxWidth: 560, ...stack("var(--space-stack-sm)") }}><ChatMessage sender="customer" message="Can I come Tuesday morning?" time="10:40" /><ChatMessage sender="ai-agent" message="Tuesday 10:30 is free with Lim Wei Ling. Shall I book it?" time="10:40" />
        {showAudioPlayer && <AudioPlayer title="Voice note from Aisyah" />}</div>
    </Section>''', "a product moment on a stone panel: a real exchange, optionally with audio, that shows rather than tells.")

S("Feature grid", r'''<Section title="Everything a busy studio needs" body="Set it up in an afternoon. It keeps working after you close.">
      {cards ?? <div GRID>{[["Books while you sleep", "The AI receptionist answers chats and fills empty slots."], ["Deposits that stick", "Customers pay a small deposit when they book."], ["Reminders that work", "Messages go out the day before, automatically."], ["Payouts every day", "Money lands in your account the next morning."]].map(([t, b]) => <FeatureCard key={t} title={t} body={b} />)}</div>}
    </Section>''', "3 to 6 capabilities in an even grid, each with a title and one line; same treatment for every card.")

S("Logo strip", r'''<Section>{showLogoCloud && <LogoCloud />}</Section>''', "a band of customer names under the hero; real customers only, one row.")

S("Stats band", r'''<Section tone="stone">
      {stats ?? <div GRID><StatTile label="Bookings made" value="1.4M" delta="Since 2024" /><StatTile label="Fewer no-shows" value="48%" delta="Median studio" trend="up" /><StatTile label="Studios" value="1,200" delta="In 9 states" /></div>}
    </Section>''', "3 or 4 headline numbers with what they measure; each must be true and sourced.")

S("Pricing section", r'''<Section center title={headline} body={note}>
      {plans ?? <div GRID><PricingCard name="Starter" description="For a new studio" price="RM 49" showListPrice={false} showGuarantee={false} /><PricingCard name="Growth" tier="featured" /><PricingCard name="Studio" description="For several branches" price="RM 299" showListPrice={false} showGuarantee={false} /></div>}
    </Section>''', "2 to 4 plans side by side with the recommended one marked; prices shown, the same features listed in the same order.",
 {"headline": '"Simple monthly pricing"', "note": '"Every plan includes a 30-day free trial. Cancel any time."'})

S("FAQ section", r'''<Section title={title} body={body}>
      {questions ?? <div style={{ maxWidth: 720 }}>{[["Can customers cancel online?", "Yes, up to 24 hours before. Deposits are refunded automatically."], ["Do I need a card reader?", "No. Customers pay by card, online banking or e-wallet when they book."], ["Can I move my existing bookings?", "Import them from a spreadsheet in a few minutes."]].map(([q, a]) => <Accordion key={q} question={q} answer={a} state="closed" />)}</div>}
    </Section>''', "common questions as an accordion list; 4 to 8 real questions, answers start with the answer.",
 {"title": '"Questions studios ask"', "body": '"Can\'t find yours? Message us any time."'})

S("CTA band", r'''<Section tone="inverse" center title={headline} body={body}>
      <div style={{ ...row, justifyContent: "center" }}><a href="#" className="label-lg" style={{ ...pill(), height: 52, padding: "0 28px", background: "var(--color-surface-base)", color: "var(--color-text-primary)", textDecoration: "none" }}>Start free</a></div>
    </Section>''', "the closing ask on a page: one sentence, one action, nothing else.",
 {"headline": '"Ready for fuller weeks?"', "body": '"Set up in an afternoon. Free for 30 days."'})

S("Testimonial wall", r'''<Section title={headline}>
      <div style={{ columns: "280px 3", columnGap: "var(--space-inline-lg)" }}>{[["No-shows dropped by half in the first month.", "Nurul Huda", "Owner, Huda Hair"], ["I stopped answering messages at midnight.", "Muthu Kumar", "Kopi Barber"], ["Deposits changed everything for our colour bookings.", "Sarah Tan", "Bloom Spa"]].map(([q, n, r]) => <div key={n} style={{ breakInside: "avoid", marginBottom: 16 }}><TestimonialCard quote={q} name={n} role={r} /></div>)}</div>
    </Section>''', "several short real quotes in a masonry wall, each with name and role.", {"headline": '"Studios that stopped chasing customers"'})

S("Integration orbit", r'''<Section center title={headline} body="Seri Studio connects to the tools you already use.">
      <ul aria-label="Integrations" style={{ listStyle: "none", margin: "0 auto", padding: 0, position: "relative", width: 320, height: 320 }}>
        <li aria-hidden style={{ position: "absolute", inset: 40, borderRadius: "50%", border: "1px dashed var(--color-border-default)" }} />
        {its.map(([l, ic], i) => { const a = (i / its.length) * Math.PI * 2; return <li key={l as string} style={{ position: "absolute", left: 160 + Math.cos(a) * 120 - 22, top: 160 + Math.sin(a) * 120 - 22, width: 44, height: 44, borderRadius: 12, display: "grid", placeItems: "center", ...card, padding: 0 }}><span aria-hidden>{ic}</span><span className="one-sr-only">{l}</span></li>; })}
        <li className="label-md" style={{ position: "absolute", left: 120, top: 140, width: 80, textAlign: "center" }}>Seri Studio</li>
      </ul>
    </Section>''', "shows what connects, arranged around the product; every icon has its name as text.",
 {"headline": '"Works with your tools"'}, "", pre='  const its: [string, React.ReactNode][] = [["Messaging", messageIcon ?? "✉"], ["Camera", cameraIcon ?? "◉"], ["Calendar", calendarIcon ?? "▦"], ["Cards", creditCardIcon ?? "▭"], ["Shop", storeIcon ?? "⌂"], ["Email", mailIcon ?? "@"], ["Phone", phoneIcon ?? "☎"], ["Website", globeIcon ?? "◍"], ["Data", databaseIcon ?? "≡"]];\n')

S("Dashboard shell", r'''<div style={{ display: "grid", gridTemplateColumns: "minmax(0, auto) minmax(0, 1fr)", minHeight: 480, background: "var(--color-surface-sunken)" }}>
      <Sidebar />
      <main style={{ padding: "var(--space-inset-lg)", ...stack("var(--space-stack-md)") }}><span className="body-sm" style={muted}>{date}</span><h1 className="heading-lg" style={{ margin: 0 }}>{pageTitle}</h1>
        <div GRID><StatTile label="Bookings today" value="18" delta="Up 3 on last Tue" trend="up" /><StatTile label="Revenue today" value="RM 2,450" delta="Up 12% on last Tue" trend="up" /><StatTile label="No-shows" value="0" delta="Same as last Tue" /></div></main>
    </div>''', "the frame of a back-office app: sidebar navigation, page title, and the main area; one main landmark.",
 {"date": '"Tuesday, 2 December"', "pageTitle": '"Good morning"'})

S("Booking dashboard", r'''<main style={{ padding: "var(--space-inset-lg)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "var(--space-inline-lg)", background: "var(--color-surface-sunken)", position: "relative", paddingBottom: 96 }}>
      <div style={{ ...stack("var(--space-stack-md)"), gridColumn: "span 2" }}><div><h1 className="heading-lg" style={{ margin: 0 }}>{pageTitle}</h1><span className="body-md" style={muted}>{pageSubtitle}</span></div><RevenueHero /><DataTable /></div>
      <aside aria-labelledby="bd-side" style={{ ...card, ...stack("var(--space-stack-sm)") }}><h2 id="bd-side" className="label-lg" style={{ margin: 0 }}>{sidePanelTitle}</h2><BookingSlotGrid /></aside>
      {showFloatingActionButton && <button type="button" aria-label="New booking" style={{ ...pill(true), position: "absolute", right: 24, bottom: 24, width: 56, height: 56, padding: 0, justifyContent: "center", boxShadow: "var(--elevation-3)" }}><span aria-hidden>＋</span></button>}
    </main>''', "the owner's home: today's revenue, the booking table and a free-slot panel; the add action is always one tap away.",
 {"pageTitle": '"Today"', "pageSubtitle": '"18 bookings · 3 slots free"', "sidePanelTitle": '"Free slots"'})

S("Settings page", r'''<main style={{ padding: "var(--space-inset-lg)", maxWidth: 720, ...stack("var(--space-stack-group)") }}>
      <h1 className="heading-lg" style={{ margin: 0 }}>{title}</h1>
      <section aria-labelledby="st-b" style={stack("var(--space-stack-sm)")}><h2 id="st-b" className="label-lg" style={{ margin: 0 }}>Business</h2><TextField label="Studio name" defaultValue="Seri Studio" /><TextField label="Booking link" defaultValue="seri.studio/book" helper="Customers book from this link" /></section>
      <section aria-labelledby="st-n" style={stack("var(--space-stack-sm)")}><h2 id="st-n" className="label-lg" style={{ margin: 0 }}>Notifications</h2><Checkbox label="Email me each new booking" defaultChecked /><Checkbox label="Text customers a reminder the day before" defaultChecked /></section>
      <div style={row}><Button>Save changes</Button><Button variant="ghost">Cancel</Button></div>
    </main>''', "grouped settings in one column, each group under a heading, with one Save for the page.", {"title": '"Settings"'})

S("Auth screen", r'''<main style={{ minHeight: 560, display: "grid", placeItems: "center", padding: "var(--space-inset-lg)", background: "var(--color-surface-sunken)" }}>
      <form onSubmit={(e) => e.preventDefault()} aria-labelledby="au-t" style={{ ...card, boxSizing: "border-box", width: "min(100%, 400px)", ...stack("var(--space-stack-md)") }}>
        <h1 id="au-t" className="heading-md" style={{ margin: 0 }}>{title}</h1>
        <Button type="button" variant="secondary">Continue with Google</Button>
        <div role="separator" aria-label={dividerLabel} style={{ ...row, gap: 12 }}><span aria-hidden style={{ flex: 1, height: 1, background: "var(--color-border-subtle)" }} /><span className="label-xs" style={muted}>{dividerLabel}</span><span aria-hidden style={{ flex: 1, height: 1, background: "var(--color-border-subtle)" }} /></div>
        <TextField label="Email" type="email" autoComplete="email" /><TextField label="Password" type="password" autoComplete="current-password" />
        <Button type="submit">Sign in</Button><a href="#" className="label-sm" style={{ textAlign: "center" }}>Forgot password?</a>
      </form>
    </main>''', "sign-in on its own page: one form, a social option, labelled fields with autocomplete, and a way to recover.",
 {"title": '"Sign in to Seri Studio"', "dividerLabel": '"or"'})

S("Onboarding flow", r'''<main style={{ maxWidth: 560, padding: "var(--space-inset-lg)", ...stack("var(--space-stack-md)") }}>
      <ol aria-label="Setup steps" style={{ listStyle: "none", margin: 0, padding: 0, ...row }}>{steps.map((s, i) => <li key={s} aria-current={i === cur ? "step" : undefined} className="label-sm" style={{ ...row, gap: 6, ...(i > cur ? muted : {}) }}><span aria-hidden style={{ width: 22, height: 22, borderRadius: "50%", display: "grid", placeItems: "center", background: i <= cur ? "var(--color-text-primary)" : "var(--color-surface-sunken)", color: i <= cur ? "var(--color-text-inverse)" : undefined }}>{i < cur ? (checkIcon ?? "✓") : i + 1}</span>{s}</li>)}</ol>
      <h1 className="heading-md" style={{ margin: 0 }}>{steps[cur]}</h1><p className="body-md" style={{ margin: 0, ...muted }}>{stepDescription}</p>
      {cur === 0 ? <div role="radiogroup" aria-label="Business type" style={stack("8px")}>{["Hair salon", "Barber", "Spa", "Nail studio"].map((b, i) => <label key={b} className="body-md" style={{ ...card, ...row }}><input type="radio" name="biz" defaultChecked={i === 0} />{b}</label>)}</div>
        : cur === 1 ? <div style={stack("8px")}><TextField label="Service name" defaultValue="Haircut" /><TextField label="Price (RM)" defaultValue="45" inputMode="decimal" /></div>
        : <div style={stack("8px")}><TextField label="Opens" defaultValue="10:00" /><TextField label="Closes" defaultValue="20:00" /></div>}
      <div style={{ ...row, justifyContent: "space-between" }}><Button variant="ghost" disabled={cur === 0}>Back</Button><Button>{cur === 2 ? "Finish setup" : "Continue"}</Button></div>
    </main>''', "first-run setup in 3 short steps with progress, Back and Continue; each step asks one thing.",
 {"stepDescription": '"This helps us suggest services and prices."'}, "", pre='  const steps = ["Business type", "Services", "Opening hours"]; const cur = step === "services" ? 1 : step === "opening-hours" ? 2 : 0;\n')

S("Checkout", r'''<main style={{ padding: "var(--space-inset-lg)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "var(--space-layout-sm)" }}>
      <form onSubmit={(e) => e.preventDefault()} aria-labelledby="co-t" style={stack("var(--space-stack-md)")}>
        <h1 id="co-t" className="heading-md" style={{ margin: 0 }}>Pay deposit</h1>
        <fieldset style={{ border: 0, margin: 0, padding: 0, ...stack("8px") }}><legend className="label-md" style={{ marginBottom: 8 }}>Payment method</legend>{([["Card", creditCardIcon ?? "▭"], ["Online banking", landmarkIcon ?? "▥"], ["E-wallet", walletIcon ?? "◫"]] as [string, React.ReactNode][]).map(([m, ic], i) => <label key={m} className="body-md" style={{ ...card, ...row }}><input type="radio" name="pm" defaultChecked={i === 0} /><span aria-hidden>{ic}</span>{m}</label>)}</fieldset>
        <Button type="submit" size="lg">{payButton}</Button>
        <span className="body-xs" style={{ ...row, gap: 6, ...muted }}><span aria-hidden>{shieldCheckIcon ?? "✓"}</span>{secureNote}</span>
      </form>
      <aside aria-labelledby="co-s" style={{ ...stone, ...stack("var(--space-stack-sm)") }}><h2 id="co-s" className="label-lg" style={{ margin: 0 }}>{summaryTitle}</h2>
        <dl className="body-sm" style={{ margin: 0, display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}><dt>Haircut and colour</dt><dd style={{ margin: 0 }}>RM 225.00</dd><dt>Pay now (deposit)</dt><dd style={{ margin: 0 }}>RM 50.00</dd><dt>Pay at the studio</dt><dd style={{ margin: 0 }}>RM 175.00</dd></dl>
        <TrustRow type="guarantee" /></aside>
    </main>''', "pay for a booking: method choice, one pay button that restates the amount, and an order summary beside it.",
 {"payButton": '"Pay RM 50.00"', "summaryTitle": '"Your booking"', "secureNote": '"Payments are encrypted. We never store your card."'})

S("Split view", r'''<div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 2fr)", minHeight: 420, ...card, padding: 0, overflow: "hidden" }}>
      <section aria-labelledby="sv-p" style={{ borderRight: "1px solid var(--color-border-subtle)", padding: 12 }}><h2 id="sv-p" className="label-lg" style={{ margin: "4px 4px 12px" }}>{paneTitle}</h2>
        {list ?? <div role="list">{["Aisyah Rahman", "Lee Mei", "Ravi Kumar"].map((n, i) => <div role="listitem" key={n}><button type="button" aria-current={i === 0} className="body-md" style={{ ...btnReset, width: "100%", textAlign: "left", minHeight: 48, padding: "0 12px", borderRadius: 8, background: i === 0 ? "var(--color-surface-sunken)" : "transparent" }}>{n}</button></div>)}</div>}</section>
      {showGrip ? <div role="separator" aria-orientation="vertical" aria-label="Resize panes" aria-valuenow={33} tabIndex={0} style={{ width: 8, cursor: "col-resize", display: "grid", placeItems: "center", background: state === "resizing" ? "var(--color-surface-sunken)" : undefined }}><span aria-hidden>{icon ?? "⋮"}</span></div> : <span />}
      <section aria-labelledby="sv-d" style={{ padding: "var(--space-inset-md)", ...stack("var(--space-stack-sm)"), alignContent: "start" }}><h2 id="sv-d" className="heading-sm" style={{ margin: 0 }}>{detailTitle}</h2><p className="body-md" style={{ margin: 0, ...muted }}>{detailBody}</p></section>
    </div>''', "list and detail side by side; the divider can be dragged or moved with arrow keys; on phones it becomes two screens.",
 {"paneTitle": '"Customers"', "detailTitle": '"Aisyah Rahman"', "detailBody": '"12 visits · Last: haircut on 18 Nov · Prefers Lim Wei Ling"'})

S("Contact section", r'''<Section eyebrow={showEyebrow ? eyebrow : undefined} title={title} body={lead}>
      <form onSubmit={(e) => e.preventDefault()} aria-label={formTitle} style={{ ...card, maxWidth: 560, ...stack("var(--space-stack-sm)") }}>
        <h3 className="label-lg" style={{ margin: 0 }}>{formTitle}</h3><TextField label="Name" autoComplete="name" /><TextField label="Email" type="email" autoComplete="email" /><TextArea label="Message" helper={helper} />
        <Button type="submit">Send message</Button></form>
    </Section>''', "a short contact form with name, email and message, plus how fast you reply.",
 {"eyebrow": '"Contact"', "title": '"Talk to a person"', "lead": '"We reply within one working day."', "formTitle": '"Send us a message"', "helper": '"Tell us about your studio"'})

S("Blog section", r'''<Section eyebrow={showEyebrow ? eyebrow : undefined} title={title}>
      <div GRID><PostCard type="featured" /><PostCard type="related" /><PostCard type="related" /></div>
    </Section>''', "latest articles as cards, the newest featured; each title is the link.", {"eyebrow": '"Blog"', "title": '"Ideas for busier studios"'})

S("Gallery section", r'''<Section eyebrow={showEyebrow ? eyebrow : undefined} title={title}>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))", gap: 8 }}>{["Balayage, honey tones", "Bob cut with fringe", "Fade with line detail", "Curly cut and treatment", "Bridal updo", "Copper colour"].map((alt) => <li key={alt}><a href="#" aria-label={`${alt}, open photo`} className="one-media-placeholder" data-label="Photo" style={{ display: "block", aspectRatio: "1", borderRadius: 12 }} /></li>)}</ul>
    </Section>''', "a grid of photos, each with a real description as its name, opening in a viewer.", {"eyebrow": '"Our work"', "title": '"Recent looks"'})

S("Event list", r'''<Section eyebrow={showEyebrow ? eyebrow : undefined} title={title}>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("0px") }}>{[["13", "Dec", "Colour masterclass", "Seri Studio Sentul · 10:00–13:00"], ["20", "Dec", "Open day and free consults", "All branches · 11:00–17:00"]].map(([d, m, t, w]) => <li key={t} style={{ ...row, gap: 16, padding: "16px 0", borderBottom: "1px solid var(--color-border-subtle)" }}><time dateTime={`2026-12-${d}`} style={{ textAlign: "center", width: 48 }}><span className="numeric-md" style={{ display: "block" }}>{d}</span><span className="label-xs" style={muted}>{m}</span></time><span style={{ flex: 1 }}><span className="label-lg">{t}</span><br /><span className="body-sm" style={muted}>{w}</span></span><a href="#" className="label-md" style={{ ...pill(), textDecoration: "none" }}>Join<span className="one-sr-only"> {t}</span></a></li>)}</ul>
    </Section>''', "upcoming events by date with time, place and one action each.", {"eyebrow": '"Events"', "title": '"Coming up"'})

S("Product detail", r'''<Section eyebrow={showEyebrow ? eyebrow : undefined}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "var(--space-layout-sm)" }}>
        <div aria-hidden className="one-media-placeholder" data-label="Product photo" style={{ aspectRatio: "1", borderRadius: "var(--radius-lg)" }} />
        <div style={stack("var(--space-stack-md)")}><h1 className="heading-lg" style={{ margin: 0 }}>{title}</h1>
          <span className="body-sm" style={{ ...row, gap: 6 }}><span role="img" aria-label={`${rating} out of 5`}>★★★★★</span><span style={muted}>{reviews}</span></span>
          <span className="numeric-lg">{price}</span><p className="body-md" style={{ margin: 0, ...muted }}>{description}</p>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}><legend className="label-md" style={{ marginBottom: 8 }}>{optionLabel}</legend><div style={{ ...row, flexWrap: "wrap" }}>{["200 ml", "500 ml"].map((o, i) => <label key={o} className="label-md" style={{ ...pill(i === 0) }}><input type="radio" name="pd-size" defaultChecked={i === 0} className="one-sr-only" />{o}</label>)}</div></fieldset>
          <Button size="lg">Add to cart</Button></div></div>
    </Section>''', "one product with photos, price, rating, options and one add action; the price never hides.",
 {"eyebrow": '"Retail"', "title": '"Hair repair mask"', "reviews": '"210 reviews"', "price": '"RM 59"', "description": '"A weekly mask for colour-treated hair. Leave on for 5 minutes."', "optionLabel": '"Size"', "rating": '"4.8"'})

S("Profile header", r'''<header style={{ ...stack("var(--space-stack-md)"), padding: "var(--space-inset-lg) var(--layout-margin) 0" }}>
      <div style={{ ...row, gap: 16 }}><Avatar name={name} size="lg" /><div><h1 className="heading-md" style={{ margin: 0 }}>{name}</h1><span className="body-md" style={muted}>{role}</span></div></div>
      {showTabs && <nav aria-label="Profile sections" style={{ ...row, gap: 4, borderBottom: "1px solid var(--color-border-subtle)" }}>{["Overview", "Bookings", "Reviews"].map((t, i) => <a key={t} href="#" aria-current={i === 0 ? "page" : undefined} className="label-md" style={{ padding: "12px", textDecoration: "none", color: "inherit", borderBottom: i === 0 ? "2px solid currentColor" : "2px solid transparent" }}>{t}</a>)}</nav>}
    </header>''', "the top of a person's or business's page: picture, name, role, and section links.", {"name": '"Lim Wei Ling"', "role": '"Senior stylist at Seri Studio"'})

S("How it works section", r'''<Section center title="How it works">
      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "var(--space-inline-lg)", textAlign: "left" }}>{[["Share your link", "Put it on your social pages and in your chat replies."], ["Customers book and pay a deposit", "They pick a time that suits them."], ["Reminders go out", "No more chasing. Fewer no-shows."]].map(([t, b], i) => <li key={t} style={{ ...card, ...stack("8px") }}><span className="numeric-md" style={muted}>{i + 1}</span><h3 className="label-lg" style={{ margin: 0 }}>{t}</h3><p className="body-sm" style={{ margin: 0, ...muted }}>{b}</p></li>)}</ol>
    </Section>''', "the process in 3 or 4 numbered steps (an ordered list), each a title and one line.")

S("Team section", r'''<Section title="The team">
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 200px), 1fr))", gap: "var(--space-inline-lg)" }}>{[["Lim Wei Ling", "Senior stylist"], ["Muthu Kumar", "Barber"], ["Sarah Tan", "Colour specialist"], ["Nurul Huda", "Studio manager"]].map(([n, r]) => <li key={n}><Persona name={n} detail={r} size="large" /></li>)}</ul>
    </Section>''', "the people behind the business, each with name and role.")

S("Comparison section", r'''<Section center title="Seri Studio or a paper diary?">
      <div GRID><ComparisonCard tone="highlighted" /><ComparisonCard /></div>
    </Section>''', "two or three options compared on the same rows; differences said in words.")

S("Newsletter section", r'''<Section tone="stone" title={title} body={body}>
      <form onSubmit={(e) => e.preventDefault()} aria-label="Newsletter signup" style={{ ...row, flexWrap: "wrap", alignItems: "flex-end", maxWidth: 520 }}><div style={{ flex: 1, minWidth: 220 }}><TextField label="Email" type="email" autoComplete="email" /></div><Button type="submit">Subscribe</Button></form>
      <span className="body-xs" style={muted}>One email a month. Unsubscribe any time.</span>
    </Section>''', "an email signup with what people get and how often, and how to leave.",
 {"title": '"Tips for busier studios"', "body": '"One practical idea each month, from studios like yours."'})

S("App promo section", r'''<Section eyebrow={eyebrow} title={title} body={body}>
      <div style={{ ...row, flexWrap: "wrap" }}><a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>Get it on the App Store</a><a href="#" className="label-md" style={{ ...pill(true), textDecoration: "none" }}>Get it on Google Play</a></div>
    </Section>''', "points people to the mobile app with store links in text.",
 {"eyebrow": '"Mobile app"', "title": '"Your studio in your pocket"', "body": '"See today\'s bookings and reply to customers between appointments."'})

S("Location section", r'''<Section title="Visit us">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "var(--space-inline-lg)" }}>
        <Map placeholder={address} />
        <div style={stack("var(--space-stack-sm)")}><address className="body-md" style={{ fontStyle: "normal" }}>{address}<br />{phone}</address>
          <h3 className="label-lg" style={{ margin: 0 }}>{hoursTitle}</h3><dl className="body-sm" style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "4px 16px" }}><dt>Tue to Sun</dt><dd style={{ margin: 0 }}>10:00–20:00</dd><dt>Monday</dt><dd style={{ margin: 0 }}>Closed</dd></dl></div></div>
    </Section>''', "where to find the business: map, address and phone as text, and opening hours.",
 {"address": '"12 Jalan Damai, Sentul, Kuala Lumpur"', "phone": '"03-1234 5678"', "hoursTitle": '"Opening hours"'})

S("Booking widget section", r'''<Section tone="stone" title="Book a visit">
      <div style={{ ...card, maxWidth: 520, ...stack("var(--space-stack-md)") }}><BookingSlotGrid />
        <p style={{ margin: 0, ...row, justifyContent: "space-between" }}><span className="body-sm" style={muted}>{amountLabel}</span><span className="numeric-md">{amount}</span></p><Button size="lg">Book and pay deposit</Button></div>
    </Section>''', "an embedded booking step on a marketing page: pick a time, see the deposit, book.",
 {"amountLabel": '"Deposit today"', "amount": '"RM 50.00"'})

S("App home template", r'''<main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-md)"), background: "var(--color-surface-sunken)" }}>
      <header><h1 className="heading-md" style={{ margin: 0 }}>{title}</h1><span className="body-sm" style={muted}>{subtitle}</span></header>
      <RevenueHero /><section aria-labelledby="ah-n" style={{ ...card, padding: "4px 16px" }}><h2 id="ah-n" className="one-sr-only">Next bookings</h2><NotificationItem /><NotificationItem title="Deposit received" body="RM 50 from Lee Mei" time="1h" state="read" /></section>
    </main>''', "a mobile home screen: greeting, the headline figure, and what needs attention next.",
 {"title": '"Good morning, Wei Ling"', "subtitle": '"Tue 2 Dec · 6 bookings today"'})

S("List and search template", r'''<main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-sm)") }}>
      <h1 className="heading-md" style={{ margin: 0 }}>{title}</h1><SearchField label="Search customers" placeholder="Name or phone" />
      <div role="list" style={{ ...card, padding: "0 16px" }}>{["Aisyah Rahman", "Lee Mei", "Ravi Kumar"].map((n) => <div role="listitem" key={n}><ListItem title={n} subtitle="Last visit 18 Nov" /></div>)}</div>
    </main>''', "a searchable list screen: title, search, results; the empty result names the query.", {"title": '"Customers"'})

S("Detail template", r'''<main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-md)") }}>
      <h1 className="heading-md" style={{ margin: 0 }}>{title}</h1>
      <section aria-labelledby="dt-s" style={{ ...card, ...stack("8px") }}><h2 id="dt-s" className="label-lg" style={{ margin: 0 }}>{sectionTitle}</h2><dl className="body-sm" style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: "6px 16px" }}><dt style={muted}>When</dt><dd style={{ margin: 0 }}>Tue 2 Dec, 10:30</dd><dt style={muted}>With</dt><dd style={{ margin: 0 }}>Lim Wei Ling</dd><dt style={muted}>Deposit</dt><dd style={{ margin: 0 }}>RM 50, paid</dd></dl></section>
      <div style={row}><Button>Reschedule</Button><Button variant="danger">Cancel booking</Button></div>
    </main>''', "one record's full details grouped under headings, with its actions at the end.", {"title": '"Haircut · Aisyah Rahman"', "sectionTitle": '"Booking details"'})

S("Inbox template", r'''<main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-sm)") }}>
      <h1 className="heading-md" style={{ margin: 0 }}>{title}</h1>
      <section aria-labelledby="ib-l" style={{ ...card, padding: "0 16px" }}><h2 id="ib-l" className="one-sr-only">Messages</h2><NotificationItem /><NotificationItem title="Aisyah Rahman" body="Can I move to Thursday?" time="10m" /><NotificationItem title="Deposit received" body="RM 50 from Lee Mei" time="1h" state="read" /></section>
    </main>''', "a list of conversations or notifications, unread first and said in words.", {"title": '"Inbox"'})

S("AI chat template", r'''<main style={{ maxWidth: 520, padding: 16, ...stack("var(--space-stack-md)") }}>
      <h1 className="heading-md" style={{ margin: 0 }}>{title}</h1>
      <div role="log" aria-label="Conversation" style={stack("var(--space-stack-sm)")}><ChatMessage sender="customer" message="Who's free on Friday afternoon?" time="09:12" /><AIAnswer showSources={false} answer="Lim Wei Ling is free from 14:00 to 17:00, and Muthu Kumar from 15:30." /></div>
      <section aria-labelledby="ac-s" style={{ ...stone, padding: 12 }}><h2 id="ac-s" className="label-sm" style={{ margin: 0 }}>{sourcesTitle}</h2><span className="body-xs" style={muted}>{sourcesCaption}</span></section>
      <TextArea label="Message" helper={disclaimer} />
    </main>''', "a conversation with the AI: messages as a log, sources shown, and a plain note that answers can be wrong.",
 {"title": '"Ask Seri"', "disclaimer": '"AI can make mistakes. Check bookings before confirming."', "sourcesTitle": '"Sources"', "sourcesCaption": '"Today\'s calendar · Staff rota"'})

S("Profile template", r'''<main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-md)") }}>
      <div style={{ ...row, gap: 16 }}><Avatar name="Lim Wei Ling" size="lg" /><div><h1 className="heading-md" style={{ margin: 0 }}>Lim Wei Ling</h1><span className="body-sm" style={muted}>Senior stylist</span></div></div>
      <div role="list" style={{ ...card, padding: "0 16px" }}>{["Personal details", "Working hours", "Notifications", "Sign out"].map((t) => <div role="listitem" key={t}><ListItem title={t} /></div>)}</div>
    </main>''', "the account screen: who you are, then settings as a list; sign out last.")

S("System states template", r'''<main style={{ maxWidth: 420, padding: 16, ...stack("var(--space-stack-md)") }}>
      <h1 className="heading-md" style={{ margin: 0 }}>{title}</h1>
      {state === "empty" ? <EmptyState title="No bookings yet" body="Share your booking link to get your first one." /> : <ErrorState type={state === "offline" ? "offline" : "load-failed"} />}
    </main>''', "the same screen in its empty, error and offline states, each with a clear next step.", {"title": '"Bookings"'})

S("Kanban board", r'''<section aria-labelledby="kb-t" style={{ padding: 16, ...stack("var(--space-stack-sm)") }}>
      <div style={{ ...row, justifyContent: "space-between" }}><h2 id="kb-t" className="heading-sm" style={{ margin: 0 }}>{title}</h2>{showAction && <Button size="sm">Add task</Button>}</div>
      <span className="body-xs" style={muted}>{swipeHint}</span>
      {columns ?? <div style={{ display: "grid", gridAutoFlow: "column", gridAutoColumns: "minmax(240px, 1fr)", gap: 12, overflowX: "auto" }}>{[["To do", ["Restock colour range", "Order towels"]], ["Doing", ["Train new stylist"]], ["Done", ["Fix dryer 3"]]].map(([c, items]) => <section key={c as string} aria-label={`${c}, ${(items as string[]).length} tasks`} style={{ ...stone, padding: 12, ...stack("8px"), alignContent: "start" }}><h3 className="label-md" style={{ margin: 0 }}>{c}</h3><ul style={{ listStyle: "none", margin: 0, padding: 0, ...stack("8px") }}>{(items as string[]).map((t) => <li key={t}><KanbanCard title={t} /></li>)}</ul></section>)}</div>}
    </section>''', "work items in columns by status; each card can be moved with a menu, not only by dragging.",
 {"title": '"Studio tasks"', "swipeHint": '"Swipe sideways to see more columns"'})

S("Auth card", r'''<section aria-labelledby="ac-t" style={{ ...card, boxSizing: "border-box", width: "min(100%, 400px)", ...stack("var(--space-stack-md)") }}>
      <h2 id="ac-t" className="heading-sm" style={{ margin: 0 }}>{m.t}</h2>{m.b && <p className="body-sm" style={{ margin: 0, ...muted }}>{m.b}</p>}
      {m.f.map((f) => <TextField key={f[0]} label={f[0]} type={f[1]} autoComplete={f[2]} />)}
      <Button>{m.a}</Button>{m.l && <a href="#" className="label-sm" style={{ textAlign: "center" }}>{m.l}</a>}
    </section>''', "every sign-in step in one card (sign in, sign up, reset, check email, new password, two-factor, done), one task per step.",
 {}, "", pre='''  const M: Record<string, { t: string; b?: string; f: [string, string, string][]; a: string; l?: string }> = {
    "sign-in": { t: "Sign in", f: [["Email", "email", "email"], ["Password", "password", "current-password"]], a: "Sign in", l: "Forgot password?" },
    "sign-up": { t: "Create your account", f: [["Name", "text", "name"], ["Email", "email", "email"], ["Password", "password", "new-password"]], a: "Create account", l: "Already have an account? Sign in" },
    "forgot-password": { t: "Reset your password", b: "We'll email you a link.", f: [["Email", "email", "email"]], a: "Send link" },
    "check-email": { t: "Check your email", b: "We sent a link to wei.ling@example.com. It expires in 30 minutes.", f: [], a: "Open email app", l: "Resend link" },
    "new-password": { t: "Choose a new password", f: [["New password", "password", "new-password"]], a: "Save password" },
    "two-factor": { t: "Enter your code", b: "We sent a 6-digit code to your phone ending 4417.", f: [["Code", "text", "one-time-code"]], a: "Verify" },
    done: { t: "You're all set", b: "Your password has been changed.", f: [], a: "Continue to Seri Studio" },
  }; const m = M[step ?? "sign-in"];
''')

S("Work showcase section", r'''<Section title="Selected work">
      <div style={stack("var(--space-layout-sm)")}><ProjectCard type="featured" /><div GRID><ProjectCard /><ProjectCard /></div></div>
    </Section>''', "a portfolio's best projects, one featured and the rest in a grid.")

S("Alternatives section", r'''<Section title="What studios used before">
      <div GRID>{[["Paper diary", "Free, but no reminders and no deposits."], ["Chat messages only", "Familiar, but you answer at midnight."], ["Generic booking app", "Works, but not built for salons."]].map(([t, b]) => <FeatureCard key={t} title={t} body={b} />)}</div>
    </Section>''', "the honest alternatives people consider and what each costs them; no named competitors.")

S("Deliverables section", r'''<Section title="What you get">
      <div style={{ maxWidth: 640 }}><DeliverableRow state="delivered" /><DeliverableRow /></div>
    </Section>''', "the list of what a project delivers, with dates and status in words.")

S("Guarantee section", r'''<Section tone="stone" center title="30 days, or your money back" body="If Seri Studio doesn't cut your no-shows, email us within 30 days for a full refund.">
      <TrustRow type="guarantee" />
    </Section>''', "one clear promise with its exact terms; never vaguer than the real policy.")

S("Reviews section", r'''<Section title="What customers say">
      <ReviewSummary type="tile" /><div GRID><ReviewCard type="with-headline" /><ReviewCard /></div>
    </Section>''', "the average rating with real reviews under it; verified reviews say so.")

S("Article header", r'''<header style={{ maxWidth: 720, padding: "var(--space-layout-md) var(--layout-margin)", ...stack("var(--space-stack-md)") }}>
      <span className="label-sm" style={muted}>{type === "case-study" ? "Case study" : "Guides"}</span>
      <h1 className="display-lg" style={{ margin: 0 }}>{type === "case-study" ? "How Huda Hair halved no-shows" : "Five reminders that stop no-shows"}</h1>
      <p className="body-lg" style={{ margin: 0, ...muted }}>{type === "case-study" ? "A two-chair salon in Sentul, three months after switching." : "What we learned from 40,000 bookings at Malaysian salons."}</p>
      <Byline />
    </header>''', "an article's title, standfirst and byline; case studies name the customer and the outcome.")

S("Article body", r'''<article style={{ maxWidth: "65ch", padding: "0 var(--layout-margin)", ...stack("var(--space-stack-md)") }} className="body-lg">
      <p style={{ margin: 0 }}>Most no-shows aren't rude. People forget. A reminder the day before fixes most of it.</p>
      <h2 className="heading-sm" style={{ margin: 0 }}>Send it the day before, not the hour before</h2>
      <p style={{ margin: 0 }}>A day gives people time to rebook instead of simply not turning up.</p>
      <PullQuote />
      <p style={{ margin: 0 }}>Pair the reminder with a small deposit and most studios see no-shows fall by half.</p>
    </article>''', "readable long text: 65 characters a line, real headings, and pull quotes that repeat a line from the text.")

S("Legal page", r'''<main style={{ maxWidth: "70ch", padding: "var(--space-layout-md) var(--layout-margin)", ...stack("var(--space-stack-md)") }}>
      <h1 className="heading-lg" style={{ margin: 0 }}>Terms of service</h1><span className="body-sm" style={muted}>Last updated 1 December 2026</span>
      <nav aria-label="On this page"><ol className="body-sm" style={{ margin: 0, paddingLeft: 20 }}>{["Using Seri Studio", "Payments and deposits", "Cancellations"].map((s, i) => <li key={s}><a href={`#legal-${i}`}>{s}</a></li>)}</ol></nav>
      {[["Using Seri Studio", "You need an account to take bookings. Keep your password private."], ["Payments and deposits", "Deposits are held until the appointment and paid out the next working day."], ["Cancellations", "Customers can cancel up to 24 hours before for a full deposit refund."]].map(([t, b], i) => <section key={t} id={`legal-${i}`} aria-labelledby={`legal-${i}-h`} style={stack("8px")}><h2 id={`legal-${i}-h`} className="heading-sm" style={{ margin: 0 }}>{i + 1}. {t}</h2><p className="body-md" style={{ margin: 0 }}>{b}</p></section>)}
    </main>''', "terms or policy text with its date, a table of contents, and numbered plain-language sections.")

finish("wave10_sections")
