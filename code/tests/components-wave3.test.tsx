// Wave 3 (Code Connect for every component): 23 components, each rendered and checked with axe-core, plus the behaviour its doc promises.
import { describe, expect, it, afterEach, vi } from "vitest";
import { render, cleanup, fireEvent, screen } from "@testing-library/react";
import axe from "axe-core";
import * as React from "react";
import { Plus, Bell } from "lucide-react";
import { AmountInput, PasswordField, PhoneField, DatePicker, OTPInput, CardInput, MaskedValue, Combobox, Cascader, OptionCard, TaskItem, ConsentRow, Keypad, KeypadKey, SplitButton, FloatingActionButton, ButtonGroup, QuickAction, StickyCTABar, ActionBar, BottomSheet, Drawer, Scrim, Button } from "../react";

afterEach(cleanup);
async function violations(container: HTMLElement) {
  const r = await axe.run(container, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
  return r.violations.map((v) => `${v.id}: ${v.nodes.length}`);
}
const noop = () => {};
const cases: [string, React.ReactElement][] = [
  ["AmountInput", <AmountInput label="Amount" balance="Balance RM 2,450.00" />],
  ["AmountInput error", <AmountInput label="Amount" error="More than your balance" />],
  ["PasswordField", <PasswordField label="New password" isNew showStrength helper="At least 8 characters" />],
  ["PhoneField", <PhoneField label="Mobile number" />],
  ["DatePicker", <DatePicker label="Booking date" min="2026-12-02" />],
  ["OTPInput", <OTPInput label="Enter the 6-digit code" value="12" onChange={noop} helper="Sent to •••• 4417" />],
  ["CardInput", <CardInput value={{ number: "", expiry: "", cvc: "" }} onChange={noop} />],
  ["MaskedValue", <MaskedValue label="Account" value="1234567890" />],
  ["Combobox", <Combobox label="Branch" value={null} onChange={noop} options={[{ value: "kl", label: "Kuala Lumpur" }, { value: "pg", label: "Penang" }]} />],
  ["Cascader", <Cascader label="Service" value={[]} onChange={noop} options={[{ value: "hair", label: "Hair", children: [{ value: "cut", label: "Haircut" }] }]} />],
  ["OptionCard", <div role="radiogroup" aria-label="Plan"><OptionCard name="p" title="Monthly" meta="RM 49" description="Cancel any time" checked onChange={noop} /><OptionCard name="p" title="Yearly" meta="RM 490" onChange={noop} /></div>],
  ["TaskItem", <ul><TaskItem title="Call Aisyah back" done={false} onToggle={noop} due="Today" overdue /></ul>],
  ["ConsentRow", <ConsentRow title="Booking reminders" description="A WhatsApp message the day before" checked={false} onChange={noop} icon={<Bell />} />],
  ["Keypad", <Keypad type="decimal" onKey={noop} onDelete={noop} />],
  ["KeypadKey", <KeypadKey value="⌫" label="Delete" />],
  ["SplitButton", <SplitButton label="Save" onClick={noop} options={[{ label: "Save as draft", onSelect: noop }]} />],
  ["FloatingActionButton", <FloatingActionButton icon={<Plus />} label="New booking" />],
  ["FloatingActionButton extended", <FloatingActionButton icon={<Plus />} label="New booking" extended />],
  ["ButtonGroup", <ButtonGroup label="Booking actions"><Button variant="secondary">Cancel</Button><Button>Confirm</Button></ButtonGroup>],
  ["QuickAction", <QuickAction icon={<Plus />} label="Book" />],
  ["StickyCTABar", <StickyCTABar visible text="Ready when you are"><Button>Start free</Button></StickyCTABar>],
  ["ActionBar", <ActionBar count={3} onClear={noop}><Button size="sm" variant="secondary">Archive</Button></ActionBar>],
  ["BottomSheet", <BottomSheet open title="Choose a branch" onClose={noop}><p>List</p></BottomSheet>],
  ["Drawer", <Drawer open title="Booking details" onClose={noop}><p>Details</p></Drawer>],
  ["Scrim", <Scrim />],
  ["Scrim busy", <Scrim spinner />],
];
describe("wave 3 has no axe violations", () => {
  for (const [name, el] of cases) it(name, async () => { const { container } = render(el); expect(await violations(container)).toEqual([]); });
});

describe("wave 3 behaviour", () => {
  it("PasswordField reveal toggles type and aria-pressed; strength is said in words", () => {
    render(<PasswordField label="Password" showStrength defaultValue="Abcdefg1!" />);
    const input = screen.getByLabelText("Password") as HTMLInputElement; const btn = screen.getByRole("button", { name: "Show password" });
    expect(input.type).toBe("password"); fireEvent.click(btn); expect(input.type).toBe("text"); expect(btn.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/Strength: Strong/)).toBeTruthy();
  });
  it("OTPInput accepts a pasted code across digits", () => {
    const onChange = vi.fn(); render(<OTPInput label="Code" value="" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Digit 1 of 6"), { target: { value: "482913" } }); expect(onChange).toHaveBeenCalledWith("482913");
  });
  it("CardInput groups the number in fours and formats expiry", () => {
    const onChange = vi.fn(); render(<CardInput value={{ number: "", expiry: "", cvc: "" }} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Card number"), { target: { value: "4111111111111111" } }); expect(onChange).toHaveBeenLastCalledWith({ number: "4111 1111 1111 1111", expiry: "", cvc: "" });
    fireEvent.change(screen.getByLabelText("Expiry date, MM/YY"), { target: { value: "1228" } }); expect(onChange).toHaveBeenLastCalledWith({ number: "", expiry: "12/28", cvc: "" });
  });
  it("MaskedValue shows only the last 4 until revealed", () => {
    render(<MaskedValue label="Account" value="1234567890" copy={false} />);
    expect(screen.getByText("•••• 7890")).toBeTruthy(); fireEvent.click(screen.getByRole("button", { name: "Reveal" })); expect(screen.getByText("1234567890")).toBeTruthy();
  });
  it("Combobox filters, moves with arrows and picks with Enter", () => {
    const onChange = vi.fn(); render(<Combobox label="Branch" value={null} onChange={onChange} options={[{ value: "kl", label: "Kuala Lumpur" }, { value: "pg", label: "Penang" }, { value: "pj", label: "Petaling Jaya" }]} />);
    const box = screen.getByRole("combobox"); fireEvent.change(box, { target: { value: "p" } });
    expect(screen.getAllByRole("option").length).toBe(3); fireEvent.change(box, { target: { value: "pe" } });
    expect(screen.getAllByRole("option").length).toBe(2); fireEvent.keyDown(box, { key: "ArrowDown" }); fireEvent.keyDown(box, { key: "Enter" }); expect(onChange).toHaveBeenCalledWith("pj");
  });
  it("Combobox says when nothing matches", () => {
    render(<Combobox label="Branch" value={null} onChange={noop} options={[{ value: "kl", label: "Kuala Lumpur" }]} />);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "zz" } }); expect(screen.getByText("No matches")).toBeTruthy();
  });
  it("Cascader returns the full path at a leaf", () => {
    const onChange = vi.fn(); render(<Cascader label="Service" value={[]} onChange={onChange} options={[{ value: "hair", label: "Hair", children: [{ value: "cut", label: "Haircut" }] }]} />);
    fireEvent.click(screen.getByRole("button", { name: /Service/ })); fireEvent.click(screen.getByRole("button", { name: /Hair/ })); fireEvent.click(screen.getByRole("button", { name: "Haircut" }));
    expect(onChange).toHaveBeenCalledWith(["hair", "cut"]);
  });
  it("TaskItem says overdue in words", () => { render(<ul><TaskItem title="Pay rent" done={false} onToggle={noop} due="1 Dec" overdue /></ul>); expect(screen.getByText("Overdue · due 1 Dec")).toBeTruthy(); });
  it("ConsentRow switch is named and described", () => {
    render(<ConsentRow title="Marketing" description="Offers once a month" checked={false} onChange={noop} />);
    const sw = screen.getByRole("switch", { name: "Marketing" }); expect(document.getElementById(sw.getAttribute("aria-describedby")!)!.textContent).toBe("Offers once a month");
  });
  it("Keypad names Delete and the decimal point", () => {
    const onKey = vi.fn(), onDelete = vi.fn(); render(<Keypad type="decimal" onKey={onKey} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole("button", { name: "Decimal point" })); fireEvent.click(screen.getByRole("button", { name: "Delete" })); expect(onKey).toHaveBeenCalledWith("."); expect(onDelete).toHaveBeenCalled();
  });
  it("SplitButton opens a menu, arrows move, Escape returns focus", () => {
    const pick = vi.fn(); render(<SplitButton label="Save" onClick={noop} options={[{ label: "Save as draft", onSelect: pick }, { label: "Save and close", onSelect: noop }]} />);
    const trigger = screen.getByRole("button", { name: "More options" }); fireEvent.click(trigger);
    expect(document.activeElement?.textContent).toBe("Save as draft"); fireEvent.keyDown(screen.getByRole("menu"), { key: "ArrowDown" }); expect(document.activeElement?.textContent).toBe("Save and close");
    fireEvent.keyDown(document, { key: "Escape" }); expect(document.activeElement).toBe(trigger);
  });
  it("ActionBar hides with nothing selected", () => { const { container } = render(<ActionBar count={0} onClear={noop}>x</ActionBar>); expect(container.querySelector('[role="toolbar"]')).toBeNull(); });
  it("BottomSheet and Drawer close on Escape", () => {
    const a = vi.fn(), b = vi.fn(); render(<><BottomSheet open title="Sheet" onClose={a} /></>); fireEvent.keyDown(document, { key: "Escape" }); expect(a).toHaveBeenCalled(); cleanup();
    render(<Drawer open title="Drawer" onClose={b} />); fireEvent.keyDown(document, { key: "Escape" }); expect(b).toHaveBeenCalled();
  });
});
