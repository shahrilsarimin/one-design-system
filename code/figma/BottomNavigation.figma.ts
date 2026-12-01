// url=https://www.figma.com/design/N3Vi9ZgJbnfcNKDOgpXxJY/DS-02-Core-Components?node-id=535-1573
// source=code/react/BottomNavigation.tsx
// component=BottomNavigation
import figma from 'figma'
const instance = figma.selectedInstance
const esc = (s: unknown) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
const child = (s: unknown) => { const t = String(s ?? ''); return /[{}<>&]/.test(t) ? '{' + JSON.stringify(t) + '}' : t }

export default {
  example: figma.code`<BottomNavigation items={[{ label: "Home", icon: <House aria-hidden strokeWidth={1.5} />, href: "/", active: true }, { label: "Bookings", icon: <Calendar aria-hidden strokeWidth={1.5} />, href: "/bookings" }, { label: "Inbox", icon: <Inbox aria-hidden strokeWidth={1.5} />, href: "/inbox" }, { label: "Profile", icon: <User aria-hidden strokeWidth={1.5} />, href: "/profile" }]} />`,
  imports: ['import { BottomNavigation } from "@one-ds/react"', 'import { House, Calendar, Inbox, User } from "lucide-react"'], id: 'bottom-navigation', metadata: { nestable: true },
}
