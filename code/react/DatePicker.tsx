import * as React from "react";
import { FieldShell, fieldStyle } from "./_internal";

export type DatePickerProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string; error?: string; helper?: string };

/** One DS Date picker: a native date input (typing on desktop, the system calendar on phones) in a One field. Disable unavailable dates with min and max rather than erroring afterwards. Use three fields or a typed field for a date of birth. */
export const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker({ label, error, helper, id, disabled, ...rest }, ref) {
  const auto = React.useId(); const iid = id ?? auto;
  return (
    <FieldShell id={iid} label={label} error={error} helper={helper} disabled={disabled}>
      <input ref={ref} id={iid} type="date" disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={error || helper ? `${iid}-note` : undefined} {...rest} className="body-lg" style={fieldStyle(error)} />
    </FieldShell>
  );
});
DatePicker.displayName = "DatePicker";
