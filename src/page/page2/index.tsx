import { forwardRef } from 'react';
import {
  composeClassNames,
  InputProps,
  useInputBase,
} from '../../components/InputBase';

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
    'ri-page2',
    `ri-page2--${status}`,
    disabled && 'ri-page2--disabled',
    isFocused && 'ri-page2--focused',
    className
  );

  return (
    <div className={wrapperClassName} style={style}>
      <div className="ri-page2__field">
        {prefixIcon && <span className="ri-page2__icon">{prefixIcon}</span>}
        <div className="ri-page2__input-shell">
          <label className={composeClassNames('ri-page2__floating-label', labelActive && 'ri-page2__floating-label--active')}>
            {label ?? rest.placeholder ?? 'Label'}
          </label>
          <input
            {...rest}
            ref={ref}
            className="ri-page2__input"
            disabled={disabled}
            value={currentValue}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
          />
        </div>
        {suffixIcon && <span className="ri-page2__icon">{suffixIcon}</span>}
      </div>
    </div>
  );
});

Page2Input.displayName = 'Page2Input';
