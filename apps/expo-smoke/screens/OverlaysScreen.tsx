import {
  ButtonPlayful,
  ButtonSoft,
  ButtonSwiss,
  createToastQueue,
  MenuOverlayPlayful,
  MenuOverlaySoft,
  MenuOverlaySwiss,
  ModalPlayful,
  ModalSoft,
  ModalSwiss,
  ToastRegionPlayful,
  ToastRegionSoft,
  ToastRegionSwiss,
} from "bauhaus-react-native";
import { Text } from "react-native";
import { Section, Stack } from "./shared";

const LINKS = [
  { href: "https://example.com/home", label: "Home" },
  { href: "https://example.com/work", label: "Work", current: true },
  { href: "https://example.com/contact", label: "Contact" },
];
const SIZES = ["sm", "md", "lg"] as const;

// One queue per look so each region shows only its own toasts.
const queues = { Playful: createToastQueue(), Soft: createToastQueue(), Swiss: createToastQueue() };

const LOOKS = [
  { name: "Playful", Modal: ModalPlayful, Menu: MenuOverlayPlayful, Region: ToastRegionPlayful, Button: ButtonPlayful },
  { name: "Soft", Modal: ModalSoft, Menu: MenuOverlaySoft, Region: ToastRegionSoft, Button: ButtonSoft },
  { name: "Swiss", Modal: ModalSwiss, Menu: MenuOverlaySwiss, Region: ToastRegionSwiss, Button: ButtonSwiss },
] as const;

/** Modals (every size and an alertdialog), a menu overlay and toasts in every look. Each region mounts here and would sit at the app root in a real app. */
export function OverlaysScreen() {
  return (
    <>
      {LOOKS.map(({ name, Modal, Menu, Region, Button }) => {
        const queue = queues[name];
        return (
          <Stack key={`o-${name}`} title={`Overlays ${name}`}>
            <Section title="Modal sizes">
              {SIZES.map((size) => (
                <Modal key={size} title={`Edit (${size})`} size={size} trigger={<Button>{`Open ${size}`}</Button>} footer={({ close }) => <Button onPress={close}>Done</Button>}>
                  <Text>Body text inside a {size} modal.</Text>
                </Modal>
              ))}
              <Modal title="Delete this?" role="alertdialog" trigger={<Button>Alert dialog</Button>} footer={({ close }) => <Button onPress={close}>Cancel</Button>}>
                <Text>A scrim press never closes an alert dialog. Android back does.</Text>
              </Modal>
            </Section>
            <Section title="Menu overlay">
              <Menu triggerLabel="Menu" title="Site menu" links={LINKS} secondary={<Text>hello@example.com</Text>} />
            </Section>
            <Section title="Toasts">
              <Button onPress={() => queue({ title: "Message sent", description: "Delivered", color: "blue", tone: "blue" })}>Toast</Button>
              <Button onPress={() => queue({ title: "Item deleted", action: { label: "Undo", onAction: () => {} } })}>Action toast</Button>
              <Button onPress={() => ["One", "Two", "Three", "Four"].forEach((title) => queue({ title, timeout: 8000 }))}>Burst of 4</Button>
            </Section>
            <Region queue={queue} insets={{ top: 48, bottom: 24 }} placement={name === "Swiss" ? "top" : "bottom-end"} />
          </Stack>
        );
      })}
    </>
  );
}
