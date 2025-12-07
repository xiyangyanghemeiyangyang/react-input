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
    "ri-page1",
    `ri-page1--${status}`,
    disabled && "ri-page1--disabled",
    isFocused && "ri-page1--focused",
    className
  );
  return /* @__PURE__ */ jsx("div", { className: wrapperClassName, style, children: /* @__PURE__ */ jsxs("div", { className: "ri-page1__control", children: [
    prefixIcon && /* @__PURE__ */ jsx("span", { className: "ri-page1__icon ri-page1__icon--prefix", children: prefixIcon }),
    /* @__PURE__ */ jsx(
      "input",
      {
        ...rest,
        ref,
        className: "ri-page1__input",
        disabled,
        value: currentValue,
        onFocus: handleFocus,
        onBlur: handleBlur,
        onChange: handleChange
      }
    ),
    suffixIcon && /* @__PURE__ */ jsx("span", { className: "ri-page1__icon ri-page1__icon--suffix", children: suffixIcon })
  ] }) });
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
    "ri-page2",
    `ri-page2--${status}`,
    disabled && "ri-page2--disabled",
    isFocused && "ri-page2--focused",
    className
  );
  return /* @__PURE__ */ jsx2("div", { className: wrapperClassName, style, children: /* @__PURE__ */ jsxs2("div", { className: "ri-page2__field", children: [
    prefixIcon && /* @__PURE__ */ jsx2("span", { className: "ri-page2__icon", children: prefixIcon }),
    /* @__PURE__ */ jsxs2("div", { className: "ri-page2__input-shell", children: [
      /* @__PURE__ */ jsx2("label", { className: composeClassNames("ri-page2__floating-label", labelActive && "ri-page2__floating-label--active"), children: (_a = label != null ? label : rest.placeholder) != null ? _a : "Label" }),
      /* @__PURE__ */ jsx2(
        "input",
        {
          ...rest,
          ref,
          className: "ri-page2__input",
          disabled,
          value: currentValue,
          onFocus: handleFocus,
          onBlur: handleBlur,
          onChange: handleChange
        }
      )
    ] }),
    suffixIcon && /* @__PURE__ */ jsx2("span", { className: "ri-page2__icon", children: suffixIcon })
  ] }) });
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
    "ri-page3",
    `ri-page3--${status}`,
    disabled && "ri-page3--disabled",
    className
  );
  return /* @__PURE__ */ jsx3("div", { className: wrapperClassName, style, children: /* @__PURE__ */ jsxs3("div", { className: "ri-page3__control", children: [
    prefixIcon && /* @__PURE__ */ jsx3("span", { className: "ri-page3__icon ri-page3__icon--prefix", children: prefixIcon }),
    /* @__PURE__ */ jsx3(
      "input",
      {
        ...rest,
        ref,
        className: "ri-page3__input",
        disabled,
        value: currentValue,
        onFocus: handleFocus,
        onBlur: handleBlur,
        onChange: handleChange
      }
    ),
    suffixIcon && /* @__PURE__ */ jsx3("span", { className: "ri-page3__icon ri-page3__icon--suffix", children: suffixIcon })
  ] }) });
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
    "ri-page4",
    `ri-page4--${status}`,
    disabled && "ri-page4--disabled",
    isFocused && "ri-page4--focused",
    className
  );
  return /* @__PURE__ */ jsxs4("div", { className: wrapperClassName, style, children: [
    label && /* @__PURE__ */ jsx4("div", { className: "ri-page4__label", children: label }),
    /* @__PURE__ */ jsxs4("div", { className: "ri-page4__control", children: [
      prefixIcon && /* @__PURE__ */ jsx4("span", { className: "ri-page4__icon ri-page4__icon--prefix", children: prefixIcon }),
      /* @__PURE__ */ jsx4(
        "input",
        {
          ...rest,
          ref,
          className: "ri-page4__input",
          disabled,
          value: currentValue,
          onFocus: handleFocus,
          onBlur: handleBlur,
          onChange: handleChange
        }
      ),
      suffixIcon && /* @__PURE__ */ jsx4("span", { className: "ri-page4__icon ri-page4__icon--suffix", children: suffixIcon })
    ] })
  ] });
});
Page4Input.displayName = "Page4Input";
export {
  Page1Input,
  Page2Input,
  Page3Input,
  Page4Input
};
//# sourceMappingURL=index.mjs.map