import type { TextFieldType } from "@bauhaus/core";
import type { TextInputProps } from "react-native";

const BY_TYPE: Record<TextFieldType, TextInputProps> = {
  text: {},
  email: { keyboardType: "email-address", autoCapitalize: "none" },
  password: { secureTextEntry: true, autoCapitalize: "none" },
  search: { returnKeyType: "search" },
  url: { keyboardType: "url", autoCapitalize: "none" },
  tel: { keyboardType: "phone-pad" },
};

/** The keyboard and input behaviour a web `type` stands for. */
export const inputPropsFor = (type: TextFieldType): TextInputProps => BY_TYPE[type];

// React Native accepts only these `autoComplete` values; any other string is dropped.
const AUTO_COMPLETE = new Set<string>([
  "2fa-app-otp", "additional-name", "address-line1", "address-line2", "birthdate-day", "birthdate-full", "birthdate-month",
  "birthdate-year", "cc-csc", "cc-exp", "cc-exp-day", "cc-exp-month", "cc-exp-year", "cc-number", "cc-name", "cc-given-name",
  "cc-middle-name", "cc-family-name", "cc-type", "country", "current-password", "email", "email-otp", "flight-confirmation-code",
  "flight-number", "family-name", "gender", "gift-card-number", "gift-card-pin", "given-name", "honorific-prefix",
  "honorific-suffix", "loyalty-account-number", "name", "name-family", "name-given", "name-middle", "name-middle-initial",
  "name-prefix", "name-suffix", "new-password", "nickname", "one-time-code", "organization", "organization-title", "password",
  "password-new", "postal-address", "postal-address-country", "postal-address-dependent-locality", "postal-address-extended",
  "postal-address-extended-postal-code", "postal-address-locality", "postal-address-region", "postal-address-unit", "postal-code",
  "promo-code", "street-address", "sms-otp", "tel", "tel-country-code", "tel-national", "tel-device", "upi-vpa", "url",
  "wifi-password", "username", "username-new", "off",
]);

/** `autoComplete` for a `TextInput`: the web token when React Native accepts it, otherwise nothing. */
export const autoCompleteFor = (value: string | undefined): TextInputProps["autoComplete"] =>
  value !== undefined && AUTO_COMPLETE.has(value) ? (value as TextInputProps["autoComplete"]) : undefined;
