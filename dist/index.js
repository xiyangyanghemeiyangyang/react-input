"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Page1Input: () => Page1Input,
  Page2Input: () => Page2Input,
  Page3Input: () => Page3Input,
  Page4Input: () => Page4Input
});
module.exports = __toCommonJS(index_exports);

// src/page/page1/index.tsx
var import_react2 = require("react");

// src/components/InputBase.tsx
var import_react = require("react");
var useInputBase = ({
  value,
  defaultValue,
  disabled,
  onFocus,
  onBlur,
  onChange
}) => {
  var _a;
  const [isFocused, setIsFocused] = (0, import_react.useState)(false);
  const [internalValue, setInternalValue] = (0, import_react.useState)(
    (_a = value != null ? value : defaultValue) != null ? _a : ""
  );
  (0, import_react.useEffect)(() => {
    if (value !== void 0) {
      setInternalValue(value);
    }
  }, [value]);
  (0, import_react.useEffect)(() => {
    if (value === void 0 && defaultValue !== void 0) {
      setInternalValue(defaultValue);
    }
  }, [defaultValue, value]);
  const handleFocus = (0, import_react.useCallback)(
    (event) => {
      if (disabled) return;
      setIsFocused(true);
      onFocus == null ? void 0 : onFocus(event);
    },
    [disabled, onFocus]
  );
  const handleBlur = (0, import_react.useCallback)(
    (event) => {
      if (disabled) return;
      setIsFocused(false);
      onBlur == null ? void 0 : onBlur(event);
    },
    [disabled, onBlur]
  );
  const handleChange = (0, import_react.useCallback)(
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
var import_jsx_runtime = require("react/jsx-runtime");
var Page1Input = (0, import_react2.forwardRef)((props, ref) => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: wrapperClassName, style, children: [
    prefixIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "page1-input__icon", children: prefixIcon }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
    suffixIcon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "page1-input__icon", children: suffixIcon })
  ] });
});
Page1Input.displayName = "Page1Input";

// src/page/page2/index.tsx
var import_react3 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var Page2Input = (0, import_react3.forwardRef)((props, ref) => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: wrapperClassName, style, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "page2-input__label", children: (_a = label != null ? label : rest.placeholder) != null ? _a : "Label" }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "page2-input__field", children: [
      prefixIcon && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "page2-input__icon", children: prefixIcon }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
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
      suffixIcon && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "page2-input__icon", children: suffixIcon })
    ] })
  ] });
});
Page2Input.displayName = "Page2Input";

// src/page/page3/index.tsx
var import_react4 = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var Page3Input = (0, import_react4.forwardRef)((props, ref) => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: wrapperClassName, style, children: [
    prefixIcon && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "page3-input__icon", children: prefixIcon }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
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
    suffixIcon && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "page3-input__icon", children: suffixIcon })
  ] });
});
Page3Input.displayName = "Page3Input";

// src/page/page4/index.tsx
var import_react5 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var Page4Input = (0, import_react5.forwardRef)((props, ref) => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: wrapperClassName, style, children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "page4-input__label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "page4-input__field", children: [
      prefixIcon && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "page4-input__icon", children: prefixIcon }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
      suffixIcon && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "page4-input__icon", children: suffixIcon })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "page4-input__underline" })
  ] });
});
Page4Input.displayName = "Page4Input";
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Page1Input,
  Page2Input,
  Page3Input,
  Page4Input
});
