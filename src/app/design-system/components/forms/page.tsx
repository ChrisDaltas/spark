import type { Metadata } from "next"
import { ComposerDemo } from "@/components/design-system/demos"
import { DsPage, DsSection, Rules, Spec, Specimen, States } from "@/components/design-system/kit"
import { SelectListOpen } from "@/components/design-system/select-list"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ChoiceGroup, ChoiceItem, ChoicePrice } from "@/components/ui/choice"
import { Field, FieldError, FieldHelp } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { OptionCard, OptionGroup } from "@/components/ui/option"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export const metadata: Metadata = { title: "Forms" }

const fieldStates = ["Empty", "Filled", "Focus", "Error", "Disabled"]

function PlanSelect({ show, invalid, disabled, empty }: { show?: string; invalid?: boolean; disabled?: boolean; empty?: boolean }) {
  return (
    <Select defaultValue={empty ? undefined : "personal"} disabled={disabled}>
      <SelectTrigger aria-label="Plan" data-show={show} aria-invalid={invalid} className="w-full">
        <SelectValue placeholder="Choose a plan" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="free">Free</SelectItem>
        <SelectItem value="personal">Personal</SelectItem>
        <SelectItem value="team">Team</SelectItem>
      </SelectContent>
    </Select>
  )
}

/** A check, radio or switch beside its label, the way it is always used. */
function Row({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <span className="flex items-center gap-2.5 type-body-sm">
      {children}
      {label}
    </span>
  )
}

export default function FormsPage() {
  return (
    <DsPage
      group="Components"
      title="Forms"
      lede="Fields and choices. Every field has a label above it and at most one line below: help, or the error that replaces it. Errors are ink text behind a red icon, with a red edge on the field."
    >
      <DsSection id="field" title="Field" note="field.tsx, label.tsx, input.tsx. The label is 12px muted; the control is 40px; the line under it is 13px.">
        <div className="grid gap-4 lg:grid-cols-3">
          <Specimen title="With help">
            <Field>
              <Label htmlFor="f-name">Key name</Label>
              <Input id="f-name" placeholder="Production" />
              <FieldHelp>Shown in your list of keys. Only you see it.</FieldHelp>
            </Field>
          </Specimen>
          <Specimen title="With an error" note="the error replaces the help line">
            <Field>
              <Label htmlFor="f-email">Work email</Label>
              <Input id="f-email" defaultValue="maya@" aria-invalid aria-describedby="f-email-err" />
              <FieldError id="f-email-err">Enter a full email address, like maya@example.com.</FieldError>
            </Field>
          </Specimen>
          <Specimen title="Optional" note="mark the optional ones, not the required ones">
            <Field>
              <Label htmlFor="f-team">
                Team name <span className="font-normal">· optional</span>
              </Label>
              <Input id="f-team" placeholder="Ortiz family" />
            </Field>
          </Specimen>
        </div>
        <States
          title="Text fields by state"
          cols={fieldStates}
          first={120}
          rows={[
            {
              label: "Input",
              note: "40px",
              cells: [
                <Input key="e" aria-label="Name" placeholder="Production" />,
                <Input key="f" aria-label="Name" defaultValue="Production" />,
                <Input key="o" aria-label="Name" defaultValue="Production" data-show="focus" />,
                <Input key="x" aria-label="Name" defaultValue="Prod uction" aria-invalid />,
                <Input key="d" aria-label="Name" defaultValue="Production" disabled />,
              ],
            },
            {
              label: "Select",
              note: "40px, or 32px",
              cells: [
                <PlanSelect key="e" empty />,
                <PlanSelect key="f" />,
                <PlanSelect key="o" show="focus" />,
                <PlanSelect key="x" invalid />,
                <PlanSelect key="d" disabled />,
              ],
            },
            {
              label: "Textarea",
              note: "grows with the text",
              cells: [
                <Textarea key="e" aria-label="Note" placeholder="What went wrong?" className="min-h-20" />,
                <Textarea key="f" aria-label="Note" defaultValue="The clip starts late." className="min-h-20" />,
                <Textarea key="o" aria-label="Note" defaultValue="The clip starts late." data-show="focus" className="min-h-20" />,
                <Textarea key="x" aria-label="Note" defaultValue="" aria-invalid className="min-h-20" />,
                <Textarea key="d" aria-label="Note" defaultValue="The clip starts late." disabled className="min-h-20" />,
              ],
            },
          ]}
        />
        <div className="grid gap-4 lg:grid-cols-[auto_minmax(0,1fr)]">
          <Specimen title="Select, open" note="one checked, one highlighted, one disabled" className="flex justify-center">
            <SelectListOpen />
          </Specimen>
          <Spec
            first={120}
            rows={[
              ["Rest", "40px, 8px radius, a 1px input-gray line on a white fill (the field fill; gray-900 in dark). Placeholder in the muted gray: an example, never the label."],
              ["Focus", "The line turns orange and gains a 1px orange outline (2px in all). No glow. Ink on paper."],
              ["Error", <>Set <code>aria-invalid</code> on the control and point <code>aria-describedby</code> at the FieldError. Say how to fix it.</>],
              ["Disabled", "Half strength and not focusable. Use read-only text instead when the value matters."],
              ["Width", "As wide as the answer is long: 320px for names and emails, full width in dialogs and sheets."],
            ]}
          />
        </div>
      </DsSection>

      <DsSection id="checks" title="Checkbox, radio and switch" note="checkbox.tsx, radio-group.tsx, switch.tsx. A checkbox is a choice you confirm with a button. A switch takes effect at once.">
        <States
          title="By state"
          cols={["Off", "On", "Focus", "Disabled", "Disabled, on"]}
          first={120}
          rows={[
            {
              label: "Checkbox",
              note: "16px, 4px radius",
              cells: [
                <Row key="a" label="Email me"><Checkbox aria-label="Email me" /></Row>,
                <Row key="b" label="Email me"><Checkbox aria-label="Email me" defaultChecked /></Row>,
                <Row key="c" label="Email me"><Checkbox aria-label="Email me" data-show="focus" /></Row>,
                <Row key="d" label="Email me"><Checkbox aria-label="Email me" disabled /></Row>,
                <Row key="e" label="Email me"><Checkbox aria-label="Email me" disabled defaultChecked /></Row>,
              ],
            },
            {
              label: "Radio",
              note: "16px, round",
              cells: ["off", "on", "focus", "disabled", "disabled-on"].map((s) => (
                <RadioGroup key={s} defaultValue={s.endsWith("on") ? "a" : undefined} disabled={s.startsWith("disabled")} aria-label={`Period, ${s}`}>
                  <Row label="Yearly">
                    <RadioGroupItem value="a" aria-label="Yearly" data-show={s === "focus" ? "focus" : undefined} />
                  </Row>
                </RadioGroup>
              )),
            },
            {
              label: "Switch",
              note: "36 × 20px, round; gray track off, ink on",
              cells: [
                <Row key="a" label="Auto top-up"><Switch aria-label="Auto top-up" /></Row>,
                <Row key="b" label="Auto top-up"><Switch aria-label="Auto top-up" defaultChecked /></Row>,
                <Row key="c" label="Auto top-up"><Switch aria-label="Auto top-up" data-show="focus" /></Row>,
                <Row key="d" label="Auto top-up"><Switch aria-label="Auto top-up" disabled /></Row>,
                <Row key="e" label="Auto top-up"><Switch aria-label="Auto top-up" disabled defaultChecked /></Row>,
              ],
            },
          ]}
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="A group of checks" note="16px boxes with 4px corners on a white fill; 10px from box to label, 12px between rows" className="grid gap-3">
            <p className="type-key">Email me when</p>
            {["I've used 80% of my credits", "I'm out of credits", "A monthly summary is ready"].map((t, i) => (
              <label key={t} className="flex items-center gap-2.5 type-body-sm">
                <Checkbox defaultChecked={i < 2} /> {t}
              </label>
            ))}
          </Specimen>
          <Specimen title="A setting row" note="the switch sits on the right, on the row's first line" className="grid gap-4">
            <div className="flex items-start justify-between gap-6">
              <div className="grid gap-0.5">
                <p className="type-heading-sm">Auto top-up</p>
                <p className="type-body-sm text-muted-foreground">Add 250 credits when you run out, up to $45 a month.</p>
              </div>
              <Switch defaultChecked aria-label="Auto top-up" />
            </div>
          </Specimen>
        </div>
      </DsSection>

      <DsSection id="choice" title="Choice cards" note="choice.tsx and option.tsx. For a decision worth a sentence each: pick one (radio) or pick any (check).">
        <div className="grid gap-4 lg:grid-cols-2">
          <Specimen title="Pick one" note="the chosen card opens to show its details">
            <ChoiceGroup defaultValue="topup" aria-label="How to get more credits">
              <ChoiceItem
                value="topup"
                title="Top up 250 credits"
                badge={<Badge>Recommended</Badge>}
                description="One time. Used after your weekly credits."
                aside={<ChoicePrice amount="$15" note="6¢ a credit" />}
              >
                <p className="type-body-sm text-muted-foreground">Covers the rest of the week at your pace.</p>
              </ChoiceItem>
              <ChoiceItem value="team" title="Upgrade to Team" description="6,250 credits every week." aside={<ChoicePrice amount="$100" note="a month" />} />
              <ChoiceItem value="team-intro" title="Team, on an introductory price" description="The list price is struck through. The percent off follows the note." aside={<ChoicePrice amount="$80" was="$100" note="a month" off="20% off" />} />
              <ChoiceItem value="business" title="Business" description="Ask your admin to change the plan." disabled aside={<ChoicePrice amount="$500" note="a month" />} />
            </ChoiceGroup>
          </Specimen>
          <Specimen title="Pick any" note="rest, chosen, hover, focus, disabled">
            <OptionGroup defaultValue={["find"]} aria-label="What you want to do" className="grid gap-2">
              <OptionCard value="ask" title="Make a highlight video" description="The best moments, cut together." />
              <OptionCard value="find" title="Find a moment" description="Describe it; Spark finds the clip." />
              <OptionCard value="hover" data-show="hover" title="Chart my health data" description="Hover: the edge darkens." />
              <OptionCard value="focus" data-show="focus" title="Summarise my inbox" description="Focus: a 2px orange outline." />
              <OptionCard value="off" disabled title="Search my team's files" description="Disabled: needs a Team plan." />
            </OptionGroup>
          </Specimen>
        </div>
      </DsSection>

      <DsSection id="composer" title="Prompt box" note="composer.tsx. Where a person says what they are looking for, as the GrowAI kit's composer: a soft gray tray holding a white field. Enter sends; Shift and Enter adds a line.">
        <div className="grid gap-4 lg:grid-cols-3">
          <Specimen title="Empty" note="send is off until there is text">
            <ComposerDemo id="c-empty" placeholder="Describe a moment, or ask for a video" cost="1 credit" />
          </Specimen>
          <Specimen title="Typing" note="send turns ink">
            <ComposerDemo id="c-typed" initial="Every first day of school" cost="1 credit" />
          </Specimen>
          <Specimen title="Off" note="out of free tries or credits">
            <ComposerDemo id="c-off" disabled placeholder="Out of free tries" />
          </Specimen>
        </div>
        <Spec
          first={120}
          rows={[
            ["Anatomy", "A 16px-corner tray in the shell gray with a 4px frame, holding a white field with 12px corners, no border and no shadow; the field takes a quiet edge while you type. Text at 16px. The cost of sending sits left of the 32px round ink send button. Anything passed as top (a row of source pills) sits in the tray above the field."],
            ["Growth", "Starts one or two lines tall and grows to 240px, then scrolls."],
            ["Off", "The whole box fades to 45% (disabled) and the placeholder says why. A banner or the free-try note above explains what to do."],
          ]}
        />
      </DsSection>

      <DsSection id="form" title="A whole form" note="Fields stack 16px apart. Actions sit under the last field, primary first, aligned to the fields' left edge.">
        <Specimen className="max-w-110">
          <form className="grid gap-4">
            <Field>
              <Label htmlFor="w-name">Key name</Label>
              <Input id="w-name" defaultValue="Production" />
            </Field>
            <Field>
              <Label htmlFor="w-scope">Can read</Label>
              <Select defaultValue="all">
                <SelectTrigger id="w-scope" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Everything I&apos;ve connected</SelectItem>
                  <SelectItem value="one">One source</SelectItem>
                </SelectContent>
              </Select>
              <FieldHelp>You can change this later.</FieldHelp>
            </Field>
            <label className="flex items-center gap-2.5 type-body-sm">
              <Checkbox defaultChecked /> Email me if this key is used from a new place
            </label>
            <div className="flex gap-2 pt-2">
              <Button type="button">Create key</Button>
              <Button type="button" variant="ghost">Cancel</Button>
            </div>
          </form>
        </Specimen>
        <Rules
          yes={["Put the label above the field, always visible.", "Check a field when the person leaves it, and say how to fix it.", "Keep what was typed when something fails."]}
          no={["Use the placeholder as the label.", "Color the error text red. The icon and the edge carry it.", "Build a card-number field. Checkout is Stripe's page."]}
        />
      </DsSection>
    </DsPage>
  )
}
