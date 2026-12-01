// Wave 2 (audit C1): 20 more components, each rendered and checked with axe-core, plus the behaviour their docs promise.
import { describe, expect, it, afterEach, vi } from "vitest";
import { render, cleanup, fireEvent, screen } from "@testing-library/react";
import axe from "axe-core";
import * as React from "react";
import { MoreHorizontal, House, Calendar, Search, Info } from "lucide-react";
import { IconButton, Link, Checkbox, RadioGroup, Switch, Select, TextArea, SearchField, Tag, StatusPill, Avatar, ListItem, Alert, Toast, Tabs, TopAppBar, BottomNavigation, Dialog, ProgressBar, Skeleton, Button } from "../react";

afterEach(cleanup);

async function violations(container: HTMLElement) {
  const r = await axe.run(container, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
  return r.violations.map((v) => `${v.id}: ${v.nodes.length}`);
}

const cases: [string, React.ReactElement][] = [
  ["IconButton", <IconButton label="More actions" icon={<MoreHorizontal />} />],
  ["IconButton disabled", <IconButton label="Close" icon={<MoreHorizontal />} disabled />],
  ["Link inline", <p>Read the <Link href="/terms">booking terms</Link>.</p>],
  ["Link standalone", <Link variant="standalone" href="/all">See all bookings</Link>],
  ["Checkbox", <Checkbox label="Send reminders" description="A day before each booking" />],
  ["Checkbox mixed", <Checkbox label="Select all" checked="mixed" onChange={() => {}} />],
  ["RadioGroup", <RadioGroup label="Deposit" value="none" onChange={() => {}} options={[{ value: "none", label: "No deposit" }, { value: "half", label: "Half up front", description: "Refunded if you cancel 24 h ahead" }]} />],
  ["Switch", <Switch label="Notify me" checked={false} onChange={() => {}} />],
  ["Select", <Select label="Branch" options={[{ value: "kl", label: "Kuala Lumpur" }, { value: "pg", label: "Penang" }]} />],
  ["Select error", <Select label="Branch" error="Choose a branch" options={[{ value: "", label: "Choose" }]} />],
  ["TextArea", <TextArea label="Notes for the stylist" maxLength={280} helper="Optional" />],
  ["SearchField", <SearchField icon={<Search />} placeholder="Search bookings" />],
  ["Tag", <Tag label="Colour" onRemove={() => {}} />],
  ["StatusPill", <StatusPill status="pending" />],
  ["Avatar", <Avatar name="Nurul Huda" status="online" />],
  ["Avatar decorative", <span><Avatar name="Nurul Huda" decorative /> Nurul Huda</span>],
  ["ListItem navigation", <ListItem title="Opening hours" subtitle="Mon to Sat" leading={<House />} />],
  ["ListItem value", <ListItem type="value" title="Currency" value="RM" />],
  ["ListItem toggle", <ListItem type="toggle" title="Reminders" checked onToggle={() => {}} />],
  ["Alert info", <Alert title="Why the new date?" icon={<Info />}>We need one more check.</Alert>],
  ["Alert error", <Alert tone="error" title="Payment failed" onClose={() => {}}>Check your card details and try again.</Alert>],
  ["Toast", <Toast type="undo" message="Booking cancelled" onUndo={() => {}} />],
  ["Tabs", <><Tabs label="Bookings" value="today" onChange={() => {}} tabs={[{ id: "today", label: "Today" }, { id: "week", label: "This week" }]} /><div id="today-panel" role="tabpanel" aria-labelledby="today-tab">x</div><div id="week-panel" role="tabpanel" aria-labelledby="week-tab" hidden>y</div></>],
  ["TopAppBar", <TopAppBar title="Your application" onBack={() => {}} />],
  ["BottomNavigation", <BottomNavigation items={[{ label: "Home", icon: <House />, href: "/", active: true }, { label: "Bookings", icon: <Calendar />, href: "/b", badge: "2" }]} />],
  ["ProgressBar", <ProgressBar label="Profile complete" value={60} />],
  ["Skeleton", <Skeleton type="list" lines={2} label="Loading bookings" />],
];

describe("wave 2 accessibility (axe-core)", () => {
  for (const [name, el] of cases) {
    it(`${name} has no axe violations`, async () => {
      const { container } = render(el);
      expect(await violations(container)).toEqual([]);
    });
  }
  it("Dialog has no axe violations", async () => {
    render(<Dialog open title="Delete this booking?" onClose={() => {}} actions={<Button variant="danger">Delete booking</Button>}>This can't be undone.</Dialog>);
    expect(await violations(document.body)).toEqual([]);
  });
});

describe("wave 2 behaviour", () => {
  it("Switch flips aria-checked through onChange", () => {
    const Demo = () => { const [on, setOn] = React.useState(false); return <Switch label="Notify me" checked={on} onChange={setOn} />; };
    render(<Demo />);
    const s = screen.getByRole("switch", { name: "Notify me" });
    expect(s.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(s);
    expect(s.getAttribute("aria-checked")).toBe("true");
  });
  it("Checkbox mixed sets indeterminate", () => {
    render(<Checkbox label="Select all" checked="mixed" onChange={() => {}} />);
    expect((screen.getByRole("checkbox") as HTMLInputElement).indeterminate).toBe(true);
  });
  it("Tabs move with arrow keys and skip disabled tabs", () => {
    const onChange = vi.fn();
    render(<Tabs label="View" value="a" onChange={onChange} tabs={[{ id: "a", label: "A" }, { id: "b", label: "B", disabled: true }, { id: "c", label: "C" }]} />);
    fireEvent.keyDown(screen.getByRole("tab", { name: "A" }), { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith("c");
  });
  it("Dialog closes on Escape", () => {
    const onClose = vi.fn();
    render(<Dialog open title="Leave?" onClose={onClose} />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalled();
  });
  it("Tag remove button is named after the tag", () => {
    render(<Tag label="Colour" onRemove={() => {}} />);
    expect(screen.getByRole("button", { name: "Remove Colour" })).toBeTruthy();
  });
  it("Alert uses role alert only for errors", () => {
    const { rerender } = render(<Alert title="Saved" tone="success" />);
    expect(screen.getByRole("status")).toBeTruthy();
    rerender(<Alert title="Failed" tone="error" />);
    expect(screen.getByRole("alert")).toBeTruthy();
  });
  it("TextArea counts characters", () => {
    render(<TextArea label="Notes" maxLength={10} />);
    fireEvent.change(screen.getByLabelText("Notes"), { target: { value: "abc" } });
    expect(screen.getByText("3 of 10")).toBeTruthy();
  });
  it("ProgressBar clamps and exposes its value", () => {
    render(<ProgressBar label="Upload" value={140} />);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });
  it("StatusPill always shows the status word", () => {
    render(<StatusPill status="no-show" showDot={false} />);
    expect(screen.getByText("No-show")).toBeTruthy();
  });
  it("BottomNavigation marks the current page", () => {
    render(<BottomNavigation items={[{ label: "Home", icon: <House />, href: "/", active: true }, { label: "Bookings", icon: <Calendar />, href: "/b" }]} />);
    expect(screen.getByRole("link", { name: /Home/ }).getAttribute("aria-current")).toBe("page");
  });
});
