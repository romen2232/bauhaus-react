import { describe, expect, it } from "vitest";
import { BUTTON_DEFAULTS } from "../button/defaults.ts";
import { buttonPlayfulRecipe } from "../button/recipe-playful.ts";
import { buttonSoftRecipe } from "../button/recipe-soft.ts";
import { buttonSwissRecipe } from "../button/recipe-swiss.ts";
import { chipPlayfulRecipe } from "../chip/recipe-playful.ts";
import { chipSoftRecipe } from "../chip/recipe-soft.ts";
import { chipSwissRecipe } from "../chip/recipe-swiss.ts";
import { ICON_BUTTON_DEFAULTS } from "../icon-button/defaults.ts";
import { iconButtonPlayfulRecipe } from "../icon-button/recipe-playful.ts";
import { iconButtonSoftRecipe } from "../icon-button/recipe-soft.ts";
import { iconButtonSwissRecipe } from "../icon-button/recipe-swiss.ts";
import { TAG_DEFAULTS } from "../tag/defaults.ts";
import { tagPlayfulRecipe } from "../tag/recipe-playful.ts";
import { tagSoftRecipe } from "../tag/recipe-soft.ts";
import { tagSwissRecipe } from "../tag/recipe-swiss.ts";
import { arrowLinkRecipe } from "../arrow-link/recipe.ts";
import { textLinkPlayfulRecipe } from "../text-link/recipe-playful.ts";
import { textLinkSoftRecipe } from "../text-link/recipe-soft.ts";
import { textLinkSwissRecipe } from "../text-link/recipe-swiss.ts";
import { cardPlayfulRecipe } from "../card/recipe-playful.ts";
import { cardSoftRecipe } from "../card/recipe-soft.ts";
import { cardSwissRecipe } from "../card/recipe-swiss.ts";
import { PROJECT_CARD_DEFAULTS } from "../project-card/defaults.ts";
import { projectCardPlayfulRecipe } from "../project-card/recipe-playful.ts";
import { projectCardSoftRecipe } from "../project-card/recipe-soft.ts";
import { projectCardSwissRecipe } from "../project-card/recipe-swiss.ts";
import { STACK_CARD_DEFAULTS } from "../stack-card/defaults.ts";
import { stackCardPlayfulRecipe } from "../stack-card/recipe-playful.ts";
import { stackCardSoftRecipe } from "../stack-card/recipe-soft.ts";
import { stackCardSwissRecipe } from "../stack-card/recipe-swiss.ts";
import { topBarPlayfulRecipe } from "../top-bar/recipe-playful.ts";
import { topBarSoftRecipe } from "../top-bar/recipe-soft.ts";
import { topBarSwissRecipe } from "../top-bar/recipe-swiss.ts";
import { footerPlayfulRecipe } from "../footer/recipe-playful.ts";
import { footerSoftRecipe } from "../footer/recipe-soft.ts";
import { footerSwissRecipe } from "../footer/recipe-swiss.ts";
import { bottomNavPlayfulRecipe } from "../bottom-nav/recipe-playful.ts";
import { bottomNavSoftRecipe } from "../bottom-nav/recipe-soft.ts";
import { bottomNavSwissRecipe } from "../bottom-nav/recipe-swiss.ts";
import { CHECKBOX_DEFAULTS } from "../checkbox/defaults.ts";
import { checkboxPlayfulRecipe } from "../checkbox/recipe-playful.ts";
import { checkboxSoftRecipe } from "../checkbox/recipe-soft.ts";
import { checkboxSwissRecipe } from "../checkbox/recipe-swiss.ts";
import { SWITCH_DEFAULTS } from "../switch/defaults.ts";
import { switchPlayfulRecipe } from "../switch/recipe-playful.ts";
import { switchSoftRecipe } from "../switch/recipe-soft.ts";
import { switchSwissRecipe } from "../switch/recipe-swiss.ts";
import { RADIO_GROUP_DEFAULTS } from "../radio-group/defaults.ts";
import { radioGroupPlayfulRecipe } from "../radio-group/recipe-playful.ts";
import { radioGroupSoftRecipe } from "../radio-group/recipe-soft.ts";
import { radioGroupSwissRecipe } from "../radio-group/recipe-swiss.ts";
import { selectPlayfulRecipe } from "../select/recipe-playful.ts";
import { selectSoftRecipe } from "../select/recipe-soft.ts";
import { selectSwissRecipe } from "../select/recipe-swiss.ts";
import { textAreaPlayfulRecipe } from "../text-area/recipe-playful.ts";
import { textAreaSoftRecipe } from "../text-area/recipe-soft.ts";
import { textAreaSwissRecipe } from "../text-area/recipe-swiss.ts";
import { textFieldPlayfulRecipe } from "../text-field/recipe-playful.ts";
import { textFieldSoftRecipe } from "../text-field/recipe-soft.ts";
import { textFieldSwissRecipe } from "../text-field/recipe-swiss.ts";
import { tabsPlayfulRecipe } from "../tabs/recipe-playful.ts";
import { tabsSoftRecipe } from "../tabs/recipe-soft.ts";
import { tabsSwissRecipe } from "../tabs/recipe-swiss.ts";
import { dateStripPlayfulRecipe } from "../date-strip/recipe-playful.ts";
import { dateStripSoftRecipe } from "../date-strip/recipe-soft.ts";
import { dateStripSwissRecipe } from "../date-strip/recipe-swiss.ts";
import { carouselPlayfulRecipe } from "../carousel/recipe-playful.ts";
import { carouselSoftRecipe } from "../carousel/recipe-soft.ts";
import { carouselSwissRecipe } from "../carousel/recipe-swiss.ts";
import { modalPlayfulRecipe } from "../modal/recipe-playful.ts";
import { modalSoftRecipe } from "../modal/recipe-soft.ts";
import { modalSwissRecipe } from "../modal/recipe-swiss.ts";
import { menuOverlayPlayfulRecipe } from "../menu-overlay/recipe-playful.ts";
import { menuOverlaySoftRecipe } from "../menu-overlay/recipe-soft.ts";
import { menuOverlaySwissRecipe } from "../menu-overlay/recipe-swiss.ts";
import { tablePlayfulRecipe } from "../table/recipe-playful.ts";
import { toastPlayfulRecipe } from "../toast/recipe-playful.ts";
import { tableSoftRecipe } from "../table/recipe-soft.ts";
import { toastSoftRecipe } from "../toast/recipe-soft.ts";
import { tableSwissRecipe } from "../table/recipe-swiss.ts";
import { toastSwissRecipe } from "../toast/recipe-swiss.ts";
import { audioPlayerPlayfulRecipe } from "../audio-player/recipe-playful.ts";
import { audioPlayerSoftRecipe } from "../audio-player/recipe-soft.ts";
import { audioPlayerSwissRecipe } from "../audio-player/recipe-swiss.ts";
import { chartFramePlayfulRecipe } from "../chart/frame-recipe-playful.ts";
import { chartFrameSoftRecipe } from "../chart/frame-recipe-soft.ts";
import { chartFrameSwissRecipe } from "../chart/frame-recipe-swiss.ts";
import type { Recipe } from "./types.ts";

type Entry = { look: "playful" | "soft" | "swiss"; name: string; recipe: Recipe<string> };

/**
 * Soft draws no borders, except the 1px charcoal outline of an interactive form control (WCAG 1.4.11:
 * a control's boundary must reach 3:1). Each form entry lists the slots that carry it.
 */
const SOFT_OUTLINE_SLOTS: Record<string, string[]> = {
  "TextFieldSoft": ["input"],
  "TextAreaSoft": ["textarea"],
  "CheckboxSoft": ["box"],
  "SwitchSoft": ["track", "thumb"],
  "RadioGroupSoft": ["circle"],
  "SelectSoft": ["trigger"],
  // The card outline lets the light surface read on paper, sand and white grounds; the footer rule matches it.
  "CardSoft linked=false": ["root", "footer"],
  "CardSoft linked=true": ["root", "footer"],
};

/** Every family task appends its recipes here. */
const RECIPES: Entry[] = [
  ...(["solid", "outline", "color"] as const).flatMap((variant): Entry[] =>
    [false, true].flatMap((disabled) => [
      { look: "playful", name: `ButtonPlayful ${variant} disabled=${disabled}`, recipe: buttonPlayfulRecipe({ ...BUTTON_DEFAULTS.playful, variant, disabled }) },
      { look: "soft", name: `ButtonSoft ${variant} disabled=${disabled}`, recipe: buttonSoftRecipe({ ...BUTTON_DEFAULTS.soft, variant, disabled }) },
      { look: "swiss", name: `ButtonSwiss ${variant} disabled=${disabled}`, recipe: buttonSwissRecipe({ ...BUTTON_DEFAULTS.swiss, variant, disabled }) },
    ]),
  ),
  { look: "playful", name: "TagPlayful", recipe: tagPlayfulRecipe(TAG_DEFAULTS.playful) },
  { look: "soft", name: "TagSoft", recipe: tagSoftRecipe(TAG_DEFAULTS.soft) },
  { look: "swiss", name: "TagSwiss", recipe: tagSwissRecipe() },
  { look: "playful", name: "ChipPlayful", recipe: chipPlayfulRecipe() },
  { look: "soft", name: "ChipSoft", recipe: chipSoftRecipe() },
  { look: "swiss", name: "ChipSwiss", recipe: chipSwissRecipe() },
  ...(["solid", "outline"] as const).flatMap((variant): Entry[] =>
    [false, true].flatMap((disabled) => [
      { look: "playful", name: `IconButtonPlayful ${variant} disabled=${disabled}`, recipe: iconButtonPlayfulRecipe({ ...ICON_BUTTON_DEFAULTS.playful, variant, disabled }) },
      { look: "soft", name: `IconButtonSoft ${variant} disabled=${disabled}`, recipe: iconButtonSoftRecipe({ ...ICON_BUTTON_DEFAULTS.soft, variant, disabled }) },
      { look: "swiss", name: `IconButtonSwiss ${variant} disabled=${disabled}`, recipe: iconButtonSwissRecipe({ ...ICON_BUTTON_DEFAULTS.swiss, variant, disabled }) },
    ]),
  ),
  { look: "playful", name: "TextLinkPlayful", recipe: textLinkPlayfulRecipe() },
  { look: "soft", name: "TextLinkSoft", recipe: textLinkSoftRecipe() },
  { look: "swiss", name: "TextLinkSwiss", recipe: textLinkSwissRecipe() },
  ...[false, true].flatMap((linked): Entry[] => [
    { look: "playful", name: `CardPlayful linked=${linked}`, recipe: cardPlayfulRecipe({ linked }) },
    { look: "soft", name: `CardSoft linked=${linked}`, recipe: cardSoftRecipe({ linked }) },
    { look: "swiss", name: `CardSwiss linked=${linked}`, recipe: cardSwissRecipe({ linked }) },
  ]),
  { look: "playful", name: "StackCardPlayful", recipe: stackCardPlayfulRecipe(STACK_CARD_DEFAULTS.playful) },
  { look: "soft", name: "StackCardSoft", recipe: stackCardSoftRecipe(STACK_CARD_DEFAULTS.soft) },
  { look: "swiss", name: "StackCardSwiss", recipe: stackCardSwissRecipe() },
  { look: "playful", name: "ProjectCardPlayful", recipe: projectCardPlayfulRecipe(PROJECT_CARD_DEFAULTS.playful) },
  { look: "soft", name: "ProjectCardSoft", recipe: projectCardSoftRecipe(PROJECT_CARD_DEFAULTS.soft) },
  { look: "swiss", name: "ProjectCardSwiss", recipe: projectCardSwissRecipe() },
  { look: "playful", name: "TopBarPlayful", recipe: topBarPlayfulRecipe() },
  { look: "soft", name: "TopBarSoft", recipe: topBarSoftRecipe() },
  { look: "swiss", name: "TopBarSwiss", recipe: topBarSwissRecipe() },
  { look: "playful", name: "FooterPlayful", recipe: footerPlayfulRecipe() },
  { look: "soft", name: "FooterSoft", recipe: footerSoftRecipe() },
  { look: "swiss", name: "FooterSwiss", recipe: footerSwissRecipe() },
  { look: "playful", name: "BottomNavPlayful", recipe: bottomNavPlayfulRecipe() },
  { look: "soft", name: "BottomNavSoft", recipe: bottomNavSoftRecipe() },
  { look: "swiss", name: "BottomNavSwiss", recipe: bottomNavSwissRecipe() },
  { look: "playful", name: "TextFieldPlayful", recipe: textFieldPlayfulRecipe() },
  { look: "soft", name: "TextFieldSoft", recipe: textFieldSoftRecipe() },
  { look: "swiss", name: "TextFieldSwiss", recipe: textFieldSwissRecipe() },
  { look: "playful", name: "TextAreaPlayful", recipe: textAreaPlayfulRecipe() },
  { look: "soft", name: "TextAreaSoft", recipe: textAreaSoftRecipe() },
  { look: "swiss", name: "TextAreaSwiss", recipe: textAreaSwissRecipe() },
  { look: "playful", name: "CheckboxPlayful", recipe: checkboxPlayfulRecipe(CHECKBOX_DEFAULTS.playful) },
  { look: "soft", name: "CheckboxSoft", recipe: checkboxSoftRecipe(CHECKBOX_DEFAULTS.soft) },
  { look: "swiss", name: "CheckboxSwiss", recipe: checkboxSwissRecipe() },
  { look: "playful", name: "SwitchPlayful", recipe: switchPlayfulRecipe(SWITCH_DEFAULTS.playful) },
  { look: "soft", name: "SwitchSoft", recipe: switchSoftRecipe(SWITCH_DEFAULTS.soft) },
  { look: "swiss", name: "SwitchSwiss", recipe: switchSwissRecipe() },
  { look: "playful", name: "RadioGroupPlayful", recipe: radioGroupPlayfulRecipe(RADIO_GROUP_DEFAULTS.playful) },
  { look: "soft", name: "RadioGroupSoft", recipe: radioGroupSoftRecipe(RADIO_GROUP_DEFAULTS.soft) },
  { look: "swiss", name: "RadioGroupSwiss", recipe: radioGroupSwissRecipe() },
  { look: "playful", name: "SelectPlayful", recipe: selectPlayfulRecipe() },
  { look: "soft", name: "SelectSoft", recipe: selectSoftRecipe() },
  { look: "swiss", name: "SelectSwiss", recipe: selectSwissRecipe() },
  { look: "playful", name: "TabsPlayful", recipe: tabsPlayfulRecipe() },
  { look: "soft", name: "TabsSoft", recipe: tabsSoftRecipe() },
  { look: "swiss", name: "TabsSwiss", recipe: tabsSwissRecipe() },
  { look: "playful", name: "DateStripPlayful", recipe: dateStripPlayfulRecipe() },
  { look: "soft", name: "DateStripSoft", recipe: dateStripSoftRecipe() },
  { look: "swiss", name: "DateStripSwiss", recipe: dateStripSwissRecipe() },
  { look: "playful", name: "CarouselPlayful", recipe: carouselPlayfulRecipe() },
  { look: "soft", name: "CarouselSoft", recipe: carouselSoftRecipe() },
  { look: "swiss", name: "CarouselSwiss", recipe: carouselSwissRecipe() },
  { look: "playful", name: "ModalPlayful", recipe: modalPlayfulRecipe() },
  { look: "soft", name: "ModalSoft", recipe: modalSoftRecipe() },
  { look: "swiss", name: "ModalSwiss", recipe: modalSwissRecipe() },
  { look: "playful", name: "MenuOverlayPlayful", recipe: menuOverlayPlayfulRecipe() },
  { look: "soft", name: "MenuOverlaySoft", recipe: menuOverlaySoftRecipe() },
  { look: "swiss", name: "MenuOverlaySwiss", recipe: menuOverlaySwissRecipe() },
  { look: "playful", name: "TablePlayful", recipe: tablePlayfulRecipe() },
  { look: "soft", name: "TableSoft", recipe: tableSoftRecipe() },
  { look: "swiss", name: "TableSwiss", recipe: tableSwissRecipe() },
  { look: "playful", name: "ToastPlayful", recipe: toastPlayfulRecipe({ tone: "blue" }) },
  { look: "soft", name: "ToastSoft", recipe: toastSoftRecipe({ tone: "neutral" }) },
  { look: "swiss", name: "ToastSwiss", recipe: toastSwissRecipe() },
  { look: "playful", name: "ChartFramePlayful", recipe: chartFramePlayfulRecipe },
  { look: "soft", name: "ChartFrameSoft", recipe: chartFrameSoftRecipe },
  { look: "swiss", name: "ChartFrameSwiss", recipe: chartFrameSwissRecipe },
  { look: "playful", name: "AudioPlayerPlayful", recipe: audioPlayerPlayfulRecipe() },
  { look: "soft", name: "AudioPlayerSoft", recipe: audioPlayerSoftRecipe() },
  { look: "swiss", name: "AudioPlayerSwiss", recipe: audioPlayerSwissRecipe() },
  // ArrowLink is look-agnostic: every look's rules must hold for it.
  ...(["playful", "soft", "swiss"] as const).map((look): Entry => ({ look, name: `ArrowLink (${look})`, recipe: arrowLinkRecipe({ size: "hero", direction: "up-right" }) })),
];

const slotsOf = (look: Entry["look"]) =>
  RECIPES.filter((e) => e.look === look).flatMap((e) => Object.entries(e.recipe).map(([slot, r]) => ({ id: `${e.name} / ${slot}`, r, outline: SOFT_OUTLINE_SLOTS[e.name]?.includes(slot) === true })));

describe("look rules", () => {
  it("has recipes for every look", () => {
    for (const look of ["playful", "soft", "swiss"] as const) expect(slotsOf(look).length).toBeGreaterThan(0);
  });

  describe("Soft", () => {
    it.each(slotsOf("soft"))("$id has no border, lift or shadow", ({ r, outline }) => {
      if (outline) expect(r.box.border).toEqual({ width: 1, color: "charcoal" });
      else expect(r.box.border).toBeUndefined();
      expect(r.lift).toBeFalsy();
      expect(r.shadow).toBeUndefined();
    });
  });

  describe("Swiss", () => {
    it.each(slotsOf("swiss"))("$id has no lift or shadow and square corners", ({ id, r }) => {
      expect(r.lift).toBeFalsy();
      expect(r.shadow).toBeUndefined();
      // The radio circle and its dot stay round: a square one would read as a checkbox.
      const allowed = /^RadioGroupSwiss.* \/ (circle|dot)$/.test(id) ? ["full"] : ["none"];
      if (r.box.radius !== undefined) expect(allowed).toContain(r.box.radius);
    });
  });

  describe("Playful", () => {
    it.each(slotsOf("playful"))("$id never uses the soft radius", ({ r }) => {
      expect(r.box.radius).not.toBe("soft");
    });
  });
});
