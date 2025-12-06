import { forwardRef } from 'react';
import {
  composeClassNames,
  InputProps,
  useInputBase,
} from '../../components/InputBase';
import './style.css';

export const Page2Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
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

  const hasValue = currentValue.length > 0;
  const labelActive = isFocused || hasValue;

  const wrapperClassName = composeClassNames(
    'page2-input',
    `page2-input--${status}`,
    disabled && 'is-disabled',
    labelActive && 'is-active',
    className
  );

  return (
    <label className={wrapperClassName} style={style}>
      <span className="page2-input__label">{label ?? rest.placeholder ?? 'Label'}</span>
      <div className="page2-input__field">
        {prefixIcon && <span className="page2-input__icon">{prefixIcon}</span>}
        <input
          {...rest}
          ref={ref}
          className="page2-input__control"
          disabled={disabled}
          value={currentValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
        />
        {suffixIcon && <span className="page2-input__icon">{suffixIcon}</span>}
      </div>
    </label>
  );
});

Page2Input.displayName = 'Page2Input';
