import { forwardRef } from 'react';
import {
  composeClassNames,
  InputProps,
  useInputBase,
} from '../../components/InputBase';
import './style.css';

export const Page4Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    status = 'default',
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

  const { isFocused, value: currentValue, handleBlur, handleFocus, handleChange } =
    useInputBase({
      disabled,
      onBlur,
      onFocus,
      onChange,
      value,
      defaultValue,
    });

  const wrapperClassName = composeClassNames(
    'page4-input',
    `page4-input--${status}`,
    disabled && 'is-disabled',
    isFocused && 'is-focused',
    className
  );

  return (
    <div className={wrapperClassName} style={style}>
      {label && <div className="page4-input__label">{label}</div>}
      <div className="page4-input__field">
        {prefixIcon && <span className="page4-input__icon">{prefixIcon}</span>}
        <input
          {...rest}
          ref={ref}
          className="page4-input__control"
          disabled={disabled}
          value={currentValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
        />
        {suffixIcon && <span className="page4-input__icon">{suffixIcon}</span>}
      </div>
      <span className="page4-input__underline" />
    </div>
  );
});

Page4Input.displayName = 'Page4Input';
