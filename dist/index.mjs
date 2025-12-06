// src/page/page1/index.tsx
import { forwardRef } from "react";

// src/components/InputBase.tsx
import {
  useCallback,
  useEffect,
  useState
} from "react";
var useInputBase = ({
  value,
  defaultValue,
  disabled,
  onFocus,
  onBlur,
  onChange
}) => {
  var _a;
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState(
    (_a = value != null ? value : defaultValue) != null ? _a : ""
  );
  useEffect(() => {
    if (value !== void 0) {
      setInternalValue(value);
    }
  }, [value]);
  useEffect(() => {
    if (value === void 0 && defaultValue !== void 0) {
      setInternalValue(defaultValue);
    }
  }, [defaultValue, value]);
  const handleFocus = useCallback(
    (event) => {
      if (disabled) return;
      setIsFocused(true);
      onFocus == null ? void 0 : onFocus(event);
    },
    [disabled, onFocus]
  );
  const handleBlur = useCallback(
    (event) => {
      if (disabled) return;
      setIsFocused(false);
      onBlur == null ? void 0 : onBlur(event);
    },
    [disabled, onBlur]
  );
  const handleChange = useCallback(
    (event) => {
      if (disabled) return;
      const nextValue = event.target.value;
      if (value === void 0) {
        setInternalValue(nextValue);
      }
      onChange == null ? void 0 : onChange(nextValue, event);
    },
    [disabled, onChange, value]
  );
  return {
    isFocused,
    value: value != null ? value : internalValue,
    handleFocus,
    handleBlur,
    handleChange
  };
};
var composeClassNames = (...classes) => classes.filter(Boolean).join(" ");

// src/page/page1/index.tsx
import { jsx, jsxs } from "react/jsx-runtime";
var Page1Input = forwardRef((props, ref) => {
  const {
    status = "default",
    prefixIcon,
    suffixIcon,
    className,
    disabled = false,
    style,
    onFocus,
    onBlur,
    onChange,
    value,
    defaultValue,
    ...rest
  } = props;
  const { isFocused, value: currentValue, handleBlur, handleFocus, handleChange } = useInputBase({
    disabled,
    onBlur,
    onFocus,
    onChange,
    value,
    defaultValue
  });
  const wrapperClassName = composeClassNames(
    "page1-input",
    `page1-input--${status}`,
    disabled && "is-disabled",
    isFocused && "is-focused",
    className
  );
  return /* @__PURE__ */ jsxs("div", { className: wrapperClassName, style, children: [
    prefixIcon && /* @__PURE__ */ jsx("span", { className: "page1-input__icon", children: prefixIcon }),
    /* @__PURE__ */ jsx(
      "input",
      {
        ...rest,
        ref,
        className: "page1-input__control",
        disabled,
        value: currentValue,
        onFocus: handleFocus,
        onBlur: handleBlur,
        onChange: handleChange
      }
    ),
    suffixIcon && /* @__PURE__ */ jsx("span", { className: "page1-input__icon", children: suffixIcon })
  ] });
});
Page1Input.displayName = "Page1Input";

// src/page/page2/index.tsx
import { forwardRef as forwardRef2 } from "react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var Page2Input = forwardRef2((props, ref) => {
  var _a;
  const {
    status = "default",
    prefixIcon,
    suffixIcon,
    className,
    disabled = false,
    style,
    label,
    onFocus,
    onBlur,
    onChange,
    value,
    defaultValue,
    ...rest
  } = props;
  const { isFocused, value: currentValue, handleBlur, handleFocus, handleChange } = useInputBase({
    disabled,
    onBlur,
    onFocus,
    onChange,
    value,
    defaultValue
  });
  const hasValue = currentValue.length > 0;
  const labelActive = isFocused || hasValue;
  const wrapperClassName = composeClassNames(
    "page2-input",
    `page2-input--${status}`,
    disabled && "is-disabled",
    labelActive && "is-active",
    className
  );
  return /* @__PURE__ */ jsxs2("label", { className: wrapperClassName, style, children: [
    /* @__PURE__ */ jsx2("span", { className: "page2-input__label", children: (_a = label != null ? label : rest.placeholder) != null ? _a : "Label" }),
    /* @__PURE__ */ jsxs2("div", { className: "page2-input__field", children: [
      prefixIcon && /* @__PURE__ */ jsx2("span", { className: "page2-input__icon", children: prefixIcon }),
      /* @__PURE__ */ jsx2(
        "input",
        {
          ...rest,
          ref,
          className: "page2-input__control",
          disabled,
          value: currentValue,
          onFocus: handleFocus,
          onBlur: handleBlur,
          onChange: handleChange
        }
      ),
      suffixIcon && /* @__PURE__ */ jsx2("span", { className: "page2-input__icon", children: suffixIcon })
    ] })
  ] });
});
Page2Input.displayName = "Page2Input";

// src/page/page3/index.tsx
import { forwardRef as forwardRef3 } from "react";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var Page3Input = forwardRef3((props, ref) => {
  const {
    status = "default",
    prefixIcon,
    suffixIcon,
    className,
    disabled = false,
    style,
    onFocus,
    onBlur,
    onChange,
    value,
    defaultValue,
    ...rest
  } = props;
  const { isFocused, value: currentValue, handleBlur, handleFocus, handleChange } = useInputBase({
    disabled,
    onBlur,
    onFocus,
    onChange,
    value,
    defaultValue
  });
  const wrapperClassName = composeClassNames(
    "page3-input",
    `page3-input--${status}`,
    disabled && "is-disabled",
    isFocused && "is-focused",
    className
  );
  return /* @__PURE__ */ jsxs3("div", { className: wrapperClassName, style, children: [
    prefixIcon && /* @__PURE__ */ jsx3("span", { className: "page3-input__icon", children: prefixIcon }),
    /* @__PURE__ */ jsx3(
      "input",
      {
        ...rest,
        ref,
        className: "page3-input__control",
        disabled,
        value: currentValue,
        onFocus: handleFocus,
        onBlur: handleBlur,
        onChange: handleChange
      }
    ),
    suffixIcon && /* @__PURE__ */ jsx3("span", { className: "page3-input__icon", children: suffixIcon })
  ] });
});
Page3Input.displayName = "Page3Input";

// src/page/page4/index.tsx
import { forwardRef as forwardRef4 } from "react";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var Page4Input = forwardRef4((props, ref) => {
  const {
    status = "default",
    prefixIcon,
    suffixIcon,
    className,
    disabled = false,
    style,
    label,
    onFocus,
    onBlur,
    onChange,
    value,
    defaultValue,
    ...rest
  } = props;
  const { isFocused, value: currentValue, handleBlur, handleFocus, handleChange } = useInputBase({
    disabled,
    onBlur,
    onFocus,
    onChange,
    value,
    defaultValue
  });
  const wrapperClassName = composeClassNames(
    "page4-input",
    `page4-input--${status}`,
    disabled && "is-disabled",
    isFocused && "is-focused",
    className
  );
  return /* @__PURE__ */ jsxs4("div", { className: wrapperClassName, style, children: [
    label && /* @__PURE__ */ jsx4("div", { className: "page4-input__label", children: label }),
    /* @__PURE__ */ jsxs4("div", { className: "page4-input__field", children: [
      prefixIcon && /* @__PURE__ */ jsx4("span", { className: "page4-input__icon", children: prefixIcon }),
      /* @__PURE__ */ jsx4(
        "input",
        {
          ...rest,
          ref,
          className: "page4-input__control",
          disabled,
          value: currentValue,
          onFocus: handleFocus,
          onBlur: handleBlur,
          onChange: handleChange
        }
      ),
      suffixIcon && /* @__PURE__ */ jsx4("span", { className: "page4-input__icon", children: suffixIcon })
    ] }),
    /* @__PURE__ */ jsx4("span", { className: "page4-input__underline" })
  ] });
});
Page4Input.displayName = "Page4Input";
export {
  Page1Input,
  Page2Input,
  Page3Input,
  Page4Input
};
