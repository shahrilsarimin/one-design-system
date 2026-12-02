"""Write Code Connect templates (code/figma/<Component>.figma.ts) for components whose spec is in SPECS below.
Node ids come from figma/core-node-ids.json. Run: python3 scripts/figma/write_connect.py"""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
IDS = json.load(open(os.path.join(ROOT, "figma/core-node-ids.json")))["ids"]
HEAD = """// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id={node}
// source=code/react/{file}.tsx
// component={comp}
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => {{ const t = String(s ?? ''); return /[{{}}<>&]/.test(t) ? '{{' + JSON.stringify(t) + '}}' : t }}
"""
def write(name, file, comp, body, example, imports=None, nestable=True):
    node = IDS[name].replace(":", "-")
    imp = imports or [comp]
    src = HEAD.format(node=node, file=file, comp=comp) + "\n" + body.strip() + "\nexport default {\n  example: figma.code`" + example + "`,\n  imports: ['import { " + ", ".join(imp) + " } from \"@one-ds/react\"'], id: '" + file.lower() + "', metadata: { nestable: " + ("true" if nestable else "false") + " },\n}\n"
    open(os.path.join(ROOT, "code/figma", file + ".figma.ts"), "w").write(src)

def specs():
    D = "const disabled = instance.getEnum('State', { 'Disabled': true }) === true\n"
    E = "const error = instance.getEnum('State', { 'Error': true }) === true\n"
    write("Amount input", "AmountInput", "AmountInput", D + E + "const currency = esc(instance.getString('Currency code'))\nconst balance = esc(instance.getString('Balance'))",
          '<AmountInput label="Amount" currency="${currency}" balance="${balance}"${error ? \' error="More than your balance"\' : \'\'}${disabled ? \' disabled\' : \'\'} />')
    write("Password field", "PasswordField", "PasswordField", D + E + "const label = esc(instance.getString('Label'))\nconst helper = instance.getBoolean('Show helper') ? ` helper=\"${esc(instance.getString('Helper'))}\"` : ''\nconst strength = instance.getBoolean('Show strength')",
          '<PasswordField label="${label}"${helper}${strength ? \' isNew showStrength\' : \'\'}${error ? \' error="Use at least 8 characters"\' : \'\'}${disabled ? \' disabled\' : \'\'} />')
    write("Phone field", "PhoneField", "PhoneField", D + E + "const label = esc(instance.getString('Label'))\nconst code = esc(instance.getString('Country code'))",
          '<PhoneField label="${label}" countryCode="${code}"${error ? \' error="Check the number"\' : \'\'}${disabled ? \' disabled\' : \'\'} />')
    write("Date picker", "DatePicker", "DatePicker", D + "const label = esc(instance.getString('Label'))",
          '<DatePicker label="${label}"${disabled ? \' disabled\' : \'\'} />')
    write("OTP input", "OTPInput", "OTPInput", D + "const error = instance.getEnum('State', { 'Error': true }) === true\nconst helper = instance.getBoolean('Show helper')",
          '<OTPInput label="Enter the 6-digit code" value={code} onChange={setCode}${helper ? \' helper="Sent by SMS"\' : \'\'}${error ? \' error="That code didn\\\'t match"\' : \'\'}${disabled ? \' disabled\' : \'\'} />')
    write("Card input", "CardInput", "CardInput", D + E + "const label = esc(instance.getString('Label'))\nconst helper = instance.getBoolean('Show helper') ? ` helper=\"${esc(instance.getString('Helper'))}\"` : ''",
          '<CardInput label="${label}" value={card} onChange={setCard}${helper}${error ? \' error="Check the card number"\' : \'\'}${disabled ? \' disabled\' : \'\'} />')
    write("Masked value", "MaskedValue", "MaskedValue", "const label = esc(instance.getString('Label'))\nconst size = instance.getEnum('Size', { 'Medium': 'medium', 'Large': 'large' })\nconst copy = instance.getBoolean('Show copy')",
          '<MaskedValue label="${label}" value={accountNumber} size="${size}"${copy ? \'\' : \' copy={false}\'} />')
    write("Combobox", "Combobox", "Combobox", "const disabled = instance.getEnum('State', { 'Disabled': true }) === true\nconst label = esc(instance.getString('Label'))",
          '<Combobox label="${label}" options={options} value={value} onChange={setValue}${disabled ? \' disabled\' : \'\'} />')
    write("Cascader", "Cascader", "Cascader", "const disabled = instance.getEnum('State', { 'Disabled': true }) === true\nconst label = esc(instance.getString('Label'))",
          '<Cascader label="${label}" options={tree} value={path} onChange={setPath}${disabled ? \' disabled\' : \'\'} />')
    write("Option card", "OptionCard", "OptionCard", "const control = instance.getEnum('Control', { 'Radio': 'radio', 'Checkbox': 'checkbox' })\nconst checked = instance.getEnum('State', { 'Selected': true }) === true\nconst disabled = instance.getEnum('State', { 'Disabled': true }) === true\nconst title = esc(instance.getString('Title'))\nconst desc = esc(instance.getString('Description'))\nconst meta = instance.getBoolean('Show meta') ? ` meta=\"${esc(instance.getString('Meta'))}\"` : ''",
          '<OptionCard control="${control}" name="plan" title="${title}" description="${desc}"${meta} checked={${checked}}${disabled ? \' disabled\' : \'\'} onChange={() => {}} />')
    write("Task item", "TaskItem", "TaskItem", "const done = instance.getEnum('State', { 'Done': true }) === true\nconst overdue = instance.getEnum('State', { 'Overdue': true }) === true",
          '<TaskItem title={task.title} due={task.due} done={${done}}${overdue ? \' overdue\' : \'\'} onToggle={setDone} />')
    write("Consent row", "ConsentRow", "ConsentRow", "const checked = instance.getEnum('Value', { 'On': true }) === true\nconst title = esc(instance.getString('Title'))\nconst desc = esc(instance.getString('Description'))",
          '<ConsentRow title="${title}" description="${desc}" checked={${checked}} onChange={setConsent} />')
    write("Keypad", "Keypad", "Keypad", "const type = instance.getEnum('Type', { 'Numeric': 'numeric', 'Decimal': 'decimal' })",
          '<Keypad type="${type}" onKey={append} onDelete={backspace} />', nestable=False)
    write("Keypad key", "KeypadKey", "KeypadKey", "", '<KeypadKey value="1" onClick={() => append("1")} />')
    write("Split button", "SplitButton", "SplitButton", "const variant = instance.getEnum('Style', { 'Primary': 'primary', 'Secondary': 'secondary' })\nconst disabled = instance.getEnum('State', { 'Disabled': true }) === true\nconst label = esc(instance.getString('Label'))",
          '<SplitButton label="${label}" variant="${variant}" onClick={save} options={[{ label: "Save as draft", onSelect: saveDraft }]}${disabled ? \' disabled\' : \'\'} />')
    write("Floating action button", "FloatingActionButton", "FloatingActionButton", "const extended = instance.getEnum('Type', { 'Extended': true }) === true\nconst label = esc(instance.getString('Label'))",
          '<FloatingActionButton icon={<Plus />} label="${label || \'New booking\'}"${extended ? \' extended\' : \'\'} onClick={create} />', imports=["FloatingActionButton"])
    write("Button group", "ButtonGroup", "ButtonGroup", "const layout = instance.getEnum('Layout', { 'Inline': 'inline', 'Stacked': 'stacked' })",
          '<ButtonGroup layout="${layout}"><Button variant="secondary">Cancel</Button><Button>Confirm</Button></ButtonGroup>', imports=["ButtonGroup", "Button"])
    write("Quick action", "QuickAction", "QuickAction", "const tone = instance.getEnum('Style', { 'Stone': 'stone', 'Primary': 'primary' })\nconst disabled = instance.getEnum('State', { 'Disabled': true }) === true\nconst label = esc(instance.getString('Label'))",
          '<QuickAction icon={<Plus />} label="${label}" tone="${tone}"${disabled ? \' disabled\' : \'\'} />')
    write("Sticky CTA bar", "StickyCTABar", "StickyCTABar", "", '<StickyCTABar visible={heroOutOfView}><Button>Start free</Button></StickyCTABar>', imports=["StickyCTABar", "Button"], nestable=False)
    write("Action bar", "ActionBar", "ActionBar", "const count = esc(instance.getString('Count'))",
          '<ActionBar count={selected.length} onClear={clearSelection}><Button size="sm" variant="secondary">Archive</Button></ActionBar>', imports=["ActionBar", "Button"], nestable=False)
    write("Bottom sheet", "BottomSheet", "BottomSheet", "const title = esc(instance.getString('Title'))\nconst showClose = instance.getBoolean('Show close')",
          '<BottomSheet open={open} title="${title}" onClose={close}${showClose ? \'\' : \' showClose={false}\'}>{/* rows */}</BottomSheet>', nestable=False)
    write("Drawer", "Drawer", "Drawer", "const size = instance.getEnum('Size', { 'Large': 'large', 'Medium': 'medium' })\nconst title = esc(instance.getString('Title'))",
          '<Drawer open={open} title="${title}" size="${size}" onClose={close}>{/* details */}</Drawer>', nestable=False)
    write("Scrim", "Scrim", "Scrim", "const tone = instance.getEnum('Tone', { 'Dark': 'dark', 'Light': 'light' })\nconst spinner = instance.getBoolean('Show spinner')",
          '<Scrim tone="${tone}"${spinner ? \' spinner\' : \'\'} />', nestable=False)

if __name__ == "__main__":
    specs(); print("written")
