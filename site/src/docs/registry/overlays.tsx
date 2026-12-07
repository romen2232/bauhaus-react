import {
  ButtonPlayful,
  ButtonSoft,
  ButtonSwiss,
  MenuOverlayPlayful,
  MenuOverlaySoft,
  MenuOverlaySwiss,
  ModalPlayful,
  ModalSoft,
  ModalSwiss,
  ToastRegionPlayful,
  ToastRegionSoft,
  ToastRegionSwiss,
  createToastQueue,
  type ToastQueueHandle,
} from "bauhaus-react";
import type { SingleLook } from "../../look/LookContext";
import { cap, flag, imports, nativeImports, skins, text, type AnyComponent } from "./helpers";
import type { DocEntry } from "./types";

const BUTTON: Record<SingleLook, AnyComponent> = { playful: ButtonPlayful, swiss: ButtonSwiss, soft: ButtonSoft };

// One queue per look, so a toast fired in one row never appears in another.
const QUEUES: Record<SingleLook, ToastQueueHandle> = {
  playful: createToastQueue(),
  swiss: createToastQueue(),
  soft: createToastQueue(),
};

export const OVERLAYS: DocEntry[] = [
  {
    slug: "modal",
    title: "Modal",
    group: "Overlays",
    purpose: "A dialog over the page, opened by a trigger. Focus is trapped inside and returns to the trigger on close.",
    principles: ["p2", "p10"],
    looks: skins(
      "Modal",
      { playful: ModalPlayful, swiss: ModalSwiss, soft: ModalSoft },
      (C, v, look) => {
        const Button = BUTTON[look];
        return (
          <C
            title="Publish release"
            size={text(v, "size")}
            isDismissable={flag(v, "dismissable")}
            trigger={<Button>Open modal</Button>}
            footer={({ close }: { close: () => void }) => <Button onClick={close}>Close</Button>}
          >
            <p>Publishing makes the release visible to everyone with the link.</p>
          </C>
        );
      },
      (n, look) => {
        const button = `Button${cap(look)}`;
        return `${imports(n, button)}\n\n<${n}\n  title="Publish release"\n  trigger={<${button}>Open modal</${button}>}\n  footer={({ close }) => <${button} onClick={close}>Close</${button}>}\n>\n  Publishing makes the release visible to everyone with the link.\n</${n}>`;
      },
      (n, look) => {
        const button = `Button${cap(look)}`;
        return `${nativeImports(n, button)}\n\n<${n}\n  title="Publish release"\n  trigger={<${button}>Open modal</${button}>}\n  footer={({ close }) => <${button} onPress={close}>Close</${button}>}\n>\n  Publishing makes the release visible to everyone with the link.\n</${n}>`;
      },
    ),
    controls: [
      { prop: "size", kind: "select", options: ["sm", "md", "lg"], initial: "md" },
      { prop: "dismissable", kind: "boolean", initial: true },
    ],
    dos: ["Name the dialog with a short title.", "Put the primary action in the footer."],
    donts: ["Do not open a modal on page load.", "Do not stack modals."],
    a11y: ["Focus moves in on open, is trapped, and returns to the trigger on close.", "Escape always closes it; isDismissable only controls closing on a scrim click (alertdialog never closes on scrim click).", "Use role alertdialog for destructive confirmations."],
    native: {
      purpose: "A dialog over the screen, opened by a trigger. Screen reader focus moves in and returns to the trigger on close.",
      dos: ["Name the dialog with a short title.", "Put the primary action in the footer."],
      donts: ["Do not open a modal when a screen first appears.", "Do not stack modals."],
      a11y: ["Screen reader focus moves into the dialog on open and back to the trigger on close.", "The Android back button always closes it; isDismissable only controls closing on a scrim press (an alertdialog never closes on a scrim press).", "Use role alertdialog for destructive confirmations."],
    },
  },
  {
    slug: "toast",
    title: "Toast",
    group: "Overlays",
    purpose: "A short message that appears over the page, by default closing on its own after a few seconds. Fired from anywhere through a queue.",
    principles: ["p2", "p11"],
    looks: skins(
      "ToastRegion",
      { playful: ToastRegionPlayful, swiss: ToastRegionSwiss, soft: ToastRegionSoft },
      (C, v, look) => {
        const Button = BUTTON[look];
        const queue = QUEUES[look];
        return (
          <>
            <C queue={queue} />
            <Button onClick={() => queue({ title: text(v, "title"), description: "Your draft is safe.", timeout: 4000, tone: "yellow" })}>
              Show toast
            </Button>
          </>
        );
      },
      (n) =>
        `${imports(n, "toast")}\n\n// Once, near the root of your app:\n<${n} />\n\n// Anywhere:\ntoast({ title: "Saved", description: "Your draft is safe." });`,
    ),
    controls: [{ prop: "title", kind: "text", initial: "Saved" }],
    dos: ["Keep the title to a few words.", "Use an action for anything the person might want to undo.", "Pass tone to colour a toast; a tone the look does not know falls back to that look's default.", "Use dismissible: false (no close button) only when the toast closes by itself or you call close(id) on its queue."],
    donts: ["Do not put essential information only in a toast: it disappears.", "A toast with an action never auto-dismisses, so do not add one casually.", "Do not combine dismissible: false with an action unless it may stay until the action is pressed or you call close(id)."],
    a11y: ["The region is a live region named Notifications; each toast is announced.", "Timers pause on hover and focus."],
    native: {
      a11y: ["Each new toast is announced.", "Timers pause while a screen reader is on and while a finger is held on a toast. Render the region once near the app root and pass insets for the safe area."],
    },
  },
  {
    slug: "menu-overlay",
    title: "MenuOverlay",
    group: "Overlays",
    purpose: "A full-screen navigation menu opened from a trigger, for sites that keep the header minimal.",
    principles: ["p8", "p6"],
    looks: skins(
      "MenuOverlay",
      { playful: MenuOverlayPlayful, swiss: MenuOverlaySwiss, soft: MenuOverlaySoft },
      (C, v) => (
        <C
          title="Menu"
          triggerLabel={text(v, "label")}
          links={[
            { href: "#", label: "Components", current: true },
            { href: "#", label: "Principles" },
            { href: "#", label: "Install" },
          ]}
        />
      ),
      (n) =>
        `${imports(n)}\n\n<${n}\n  title="Menu"\n  triggerLabel="Open menu"\n  links={[{ href: "/components", label: "Components", current: true }, { href: "/principles", label: "Principles" }]}\n/>`,
      (n) =>
        `${nativeImports(n)}\n\n<${n}\n  title="Menu"\n  triggerLabel="Open menu"\n  links={[{ href: "https://example.com/components", label: "Components", current: true }, { href: "https://example.com/principles", label: "Principles" }]}\n/>`,
    ),
    controls: [{ prop: "label", kind: "text", initial: "Open menu" }],
    dos: ["Mark the current page with current: true."],
    donts: ["Do not hide the only navigation behind it on desktop widths."],
    a11y: ["Focus is trapped while open and returns to the trigger; Escape closes it.", "The current link carries aria-current=\"page\"."],
    native: {
      donts: ["Do not hide the only navigation behind it on tablet widths."],
      a11y: ["Screen reader focus moves into the menu and back to the trigger on close; the Android back button closes it.", "The current link is announced as selected."],
    },
  },
];
