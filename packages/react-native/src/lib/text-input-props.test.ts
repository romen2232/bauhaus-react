import { autoCompleteFor, inputPropsFor } from "./text-input-props";

describe("inputPropsFor", () => {
  it("maps each text field type to the keyboard it needs", () => {
    expect(inputPropsFor("email")).toEqual({ keyboardType: "email-address", autoCapitalize: "none" });
    expect(inputPropsFor("url")).toEqual({ keyboardType: "url", autoCapitalize: "none" });
    expect(inputPropsFor("tel")).toEqual({ keyboardType: "phone-pad" });
    expect(inputPropsFor("search")).toEqual({ returnKeyType: "search" });
    expect(inputPropsFor("password")).toEqual({ secureTextEntry: true, autoCapitalize: "none" });
    expect(inputPropsFor("text")).toEqual({});
  });
});

describe("autoCompleteFor", () => {
  it("passes through values React Native accepts", () => {
    expect(autoCompleteFor("email")).toBe("email");
    expect(autoCompleteFor("one-time-code")).toBe("one-time-code");
  });

  it("drops anything else", () => {
    expect(autoCompleteFor("section-blue shipping street-address")).toBeUndefined();
    expect(autoCompleteFor("nope")).toBeUndefined();
    expect(autoCompleteFor(undefined)).toBeUndefined();
  });
});
