import { forwardRef } from 'react';
import {
  composeClassNames,
  InputProps,
  useInputBase,
} from '../../components/InputBase';
import './style.css';

export const Page3Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    status = 'default',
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
    'page3-input',
    `page3-input--${status}`,
    disabled && 'is-disabled',
    isFocused && 'is-focused',
    className
  );

  return (
    <div className={wrapperClassName} style={style}>
      {prefixIcon && <span className="page3-input__icon">{prefixIcon}</span>}
      <input
        {...rest}
        ref={ref}
        className="page3-input__control"
        disabled={disabled}
        value={currentValue}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
      />
      {suffixIcon && <span className="page3-input__icon">{suffixIcon}</span>}
    </div>
  );
});

Page3Input.displayName = 'Page3Input';
