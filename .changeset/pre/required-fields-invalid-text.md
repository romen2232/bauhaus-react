---
"bauhaus-react": minor
"bauhaus-react-native": minor
---

An empty `isRequired` field (TextField, TextArea, Select, RadioGroup, Checkbox, Switch) is now marked invalid with the text "This field is required." once the user leaves it, not on first render. Web also marks it on form submit and clears it on form reset; native marks a text field on blur, a select closed without a choice and a toggle the user turns back off (also when a controlled app commits that change later). Every invalid field now shows text, never colour alone: `errorMessage`, then the `validate` message, then the required text, then "This value is not valid.". An explicit `isInvalid` (`true` or `false`) still wins, disabled and read-only fields show nothing (an error already shown returns once the field is editable again, for example after a failed submit that disabled the form), and a value the app clears afterwards shows no error.
