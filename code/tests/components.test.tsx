// Render every reference component and check it with axe-core, plus the behaviour the docs promise.
// Run: npm test (vitest + jsdom). Colour contrast is checked on tokens by build_tokens.py, not here.
import { describe, expect, it, afterEach } from "vitest";
import { render, cleanup, fireEvent } from "@testing-library/react";
import axe from "axe-core";
import * as React from "react";
import { CalendarCheck } from "lucide-react";
import { Badge, BrowserBar, Button, Card, Gradient, HomeIndicator, ImagePlaceholder, Kbd, NavItem, SegmentedControl, StatTile, StatusBar, TextField } from "../react";

afterEach(cleanup);

async function violations(container: HTMLElement) {
  const r = await axe.run(container, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
  return r.violations.map((v) => `${v.id}: ${v.nodes.length}`);
}

const cases: [string, React.ReactElement][] = [
  ["Badge", <Badge tone="success">Confirmed</Badge>],
  ["Button", <Button>Book now</Button>],
  ["Button loading", <Button loading>Book now</Button>],
  ["Button icon", <Button iconStart={<CalendarCheck aria-hidden />}>New booking</Button>],
  ["Card", <Card eyebrow="Today" title="18 appointments" body="3 need a deposit" />],
  ["Kbd", <Kbd>⌘K</Kbd>],
  ["NavItem", <nav aria-label="Main"><NavItem label="Bookings" icon={<CalendarCheck aria-hidden />} active count="12" /></nav>],
  ["SegmentedControl", <SegmentedControl label="View" options={["Day", "Week", "Month"]} value="Week" onChange={() => {}} />],
  ["StatTile", <StatTile label="Today" value="18" delta="+3 vs last week" trend="up" />],
  ["TextField", <TextField label="Work email" helper="We'll email you a sign-in link." />],
  ["TextField error", <TextField label="Phone" error="Enter a Malaysian number, for example 012-345 6789" />],
  ["TextField no visible label", <TextField aria-label="Search bookings" />],
  ["Gradient", <div style={{ position: "relative" }}><Gradient tone="lilac" /><h2>Book in seconds</h2></div>],
  ["ImagePlaceholder", <ImagePlaceholder ratio="4:3" alt="Treatment room" />],
  ["StatusBar", <StatusBar platform="android" />],
  ["HomeIndicator", <HomeIndicator device="ipad" />],
  ["BrowserBar chrome", <BrowserBar url="klinik.example" />],
  ["BrowserBar chrome Windows", <BrowserBar url="klinik.example" os="windows" />],
  ["BrowserBar safari iOS", <BrowserBar browser="safari-ios" glass={false} />],
  ["Card disabled", <Card title="Waitlist" body="Turn on to fill gaps" disabled />],
  ["StatTile icon", <StatTile label="Bookings" value="184" delta="+12" trend="up" icon={<CalendarCheck aria-hidden />} />],
  ["Gradient no accent", <div style={{ position: "relative" }}><Gradient tone="mist" accent={false} /><p>Calm</p></div>],
  ["ImagePlaceholder no icon", <ImagePlaceholder ratio="1:1" showIcon={false} />],
  ["BrowserBar safari iOS glass", <BrowserBar browser="safari-ios" glass />],
  ["BrowserBar safari macOS", <BrowserBar browser="safari-macos" url="salon.example" />],
  ["TextField disabled", <TextField label="Business name" defaultValue="Seri Studio" disabled />],
];

describe("accessibility (axe-core)", () => {
  for (const [name, el] of cases) {
    it(`${name} has no axe violations`, async () => {
      const { container } = render(el);
      expect(await violations(container)).toEqual([]);
    });
  }
});

describe("behaviour", () => {
  it("Card disabled announces Unavailable", () => {
    const { container } = render(<Card title="Waitlist" disabled />);
    const article = container.querySelector("article");
    const note = article?.getAttribute("aria-describedby");
    expect(note && container.querySelector(`[id="${note}"]`)?.textContent).toBe("Unavailable");
  });
  it("Gradient carries the accent flag", () => {
    const { container, rerender } = render(<Gradient />);
    expect(container.firstElementChild?.getAttribute("data-accent")).toBe("true");
    rerender(<Gradient accent={false} />);
    expect(container.firstElementChild?.getAttribute("data-accent")).toBe("false");
  });
  it("ImagePlaceholder shows the image glyph unless showIcon is false", () => {
    const { container, rerender } = render(<ImagePlaceholder />);
    expect(container.querySelector("svg")).not.toBeNull();
    rerender(<ImagePlaceholder showIcon={false} />);
    expect(container.querySelector("svg")).toBeNull();
  });
  it("Button keeps its label in the accessible name while loading and ignores clicks", () => {
    let clicks = 0;
    const { getByRole } = render(<Button loading onClick={() => clicks++}>Book now</Button>);
    const b = getByRole("button", { name: "Book now" });
    expect(b.getAttribute("aria-busy")).toBe("true");
    fireEvent.click(b);
    expect(clicks).toBe(0);
  });
  it("Button merges consumer className and style", () => {
    const { getByRole } = render(<Button className="mine" style={{ marginTop: 4 }}>Go</Button>);
    const b = getByRole("button");
    expect(b.className).toContain("mine");
    expect(b.className).toContain("one-button");
    expect(b.style.marginTop).toBe("4px");
  });
  it("Buttons below the touch target extend their hit area", () => {
    for (const size of ["md", "sm", "xs"] as const) {
      const { getByRole, unmount } = render(<Button size={size}>Edit</Button>);
      expect(getByRole("button").className).toContain("one-hit");
      unmount();
    }
    const { getByRole } = render(<Button size="lg">Book</Button>);
    expect(getByRole("button").className).not.toContain("one-hit");
  });
  it("StatTile says the trend in words", () => {
    const { container } = render(<StatTile label="No-shows" value="2" delta="+1 vs last week" trend="down" />);
    expect(container.textContent).toContain("Down +1 vs last week");
  });
  it("NavItem is a button without href and reads the count in context", () => {
    const { getByRole } = render(<NavItem label="Inbox" icon={<CalendarCheck aria-hidden />} count="3" countLabel="unread" />);
    expect(getByRole("button").textContent).toContain("3 unread");
  });
  it("Card heading level follows the prop", () => {
    const { getByRole } = render(<Card title="Today" headingLevel={2} />);
    expect(getByRole("heading", { level: 2 }).textContent).toBe("Today");
  });
  it("SegmentedControl stays reachable when no option is selected", () => {
    const { getAllByRole } = render(<SegmentedControl label="View" options={["Day", "Week"]} value="" onChange={() => {}} />);
    expect(getAllByRole("radio").filter((r) => r.getAttribute("tabindex") === "0")).toHaveLength(1);
  });
  it("SegmentedControl moves selection with arrow keys", () => {
    let v = "Day";
    const { getAllByRole } = render(<SegmentedControl label="View" options={["Day", "Week"]} value={v} onChange={(n) => (v = n)} />);
    fireEvent.keyDown(getAllByRole("radio")[0], { key: "ArrowRight" });
    expect(v).toBe("Week");
  });
  it("TextField announces errors and links the hint", () => {
    const { getByRole, getByLabelText } = render(<TextField label="Phone" error="Enter a number" />);
    expect(getByRole("alert").textContent).toBe("Enter a number");
    expect(getByLabelText("Phone").getAttribute("aria-invalid")).toBe("true");
  });
  it("TextField disabled is not editable and its label dims", () => {
    const { getByLabelText, getByText } = render(<TextField label="Business name" disabled />);
    expect((getByLabelText("Business name") as HTMLInputElement).disabled).toBe(true);
    expect((getByText("Business name") as HTMLElement).style.color).toBe("var(--color-text-disabled)");
  });
  it("SegmentedControl disabled takes no tab stop", () => {
    const { getAllByRole } = render(<SegmentedControl label="View" options={["Day", "Week"]} value="Day" onChange={() => {}} disabled />);
    expect(getAllByRole("radio").every((r) => (r as HTMLButtonElement).disabled && r.getAttribute("tabindex") === "-1")).toBe(true);
  });
  it("NavItem disabled renders a disabled button even with href", () => {
    const { getByRole } = render(<NavItem label="Reports" icon={null} href="/reports" disabled />);
    expect((getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("media and chrome", () => {
  it("Gradient is decorative and carries its tone", () => {
    const { container } = render(<Gradient tone="ember" />);
    const el = container.querySelector(".one-gradient")!;
    expect(el.getAttribute("aria-hidden")).toBe("true");
    expect(el.getAttribute("data-tone")).toBe("ember");
  });
  it("ImagePlaceholder exposes an accessible name and ratio label", () => {
    const { getByRole } = render(<ImagePlaceholder ratio="1:1" />);
    const img = getByRole("img");
    expect(img.getAttribute("aria-label")).toBe("Image placeholder 1:1");
    expect(img.getAttribute("data-label")).toBe("Image · 1:1");
  });
  it("device chrome is hidden from assistive tech and dark tone sets the theme", () => {
    const { container } = render(<StatusBar tone="dark" time="10:30" />);
    const bar = container.querySelector('[data-one-chrome="status-bar"]')!;
    expect(bar.getAttribute("aria-hidden")).toBe("true");
    expect(bar.getAttribute("data-theme")).toBe("dark");
    expect(bar.textContent).toContain("10:30");
  });
});

describe("BrowserBar OS", () => {
  it("draws traffic lights on macOS and caption buttons on Windows", () => {
    const mac = render(<BrowserBar />).container;
    expect(mac.querySelector('[data-one-chrome-controls="windows"]')).toBeNull();
    const win = render(<BrowserBar os="windows" />).container;
    expect(win.querySelector('[data-one-chrome-controls="windows"]')).not.toBeNull();
  });
});

describe("Card disabled", () => {
  it("makes only the footer action unreachable when the card is disabled", () => {
    const { container } = render(<Card title="Plan" meta="Monthly" action={<Button size="sm">Choose</Button>} disabled />);
    const footer = container.querySelector("footer");
    expect(footer?.hasAttribute("inert")).toBe(false);
    expect(footer?.querySelector("button")?.closest("[inert]")).not.toBeNull();
    expect(footer?.querySelector(".caption")?.closest("[inert]")).toBeNull();
    const note = container.querySelector("article")?.getAttribute("aria-describedby");
    expect(note && container.querySelector(`[id="${note}"]`)?.textContent).toBe("Unavailable");
  });
});

describe("refs and pass-through", () => {
  it("Button forwards its ref to the <button>", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Book</Button>);
    expect(ref.current?.tagName).toBe("BUTTON");
  });
  it("TextField forwards its ref to the <input> and keeps className and style", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<TextField ref={ref} label="Phone" className="extra" style={{ letterSpacing: "1px" }} />);
    expect(ref.current?.tagName).toBe("INPUT");
    expect(ref.current?.className).toBe("body-lg extra");
    expect(ref.current?.style.letterSpacing).toBe("1px");
    expect(ref.current?.style.minWidth).toBe("0px");
  });
});
