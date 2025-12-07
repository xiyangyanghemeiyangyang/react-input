import { forwardRef } from 'react';
import {
  composeClassNames,
  InputProps,
  useInputBase,
} from '../../components/InputBase';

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
    'ri-page4',
    `ri-page4--${status}`,
    disabled && 'ri-page4--disabled',
    isFocused && 'ri-page4--focused',
    className
  );

  return (
    <div className={wrapperClassName} style={style}>
      {label && <div className="ri-page4__label">{label}</div>}
      <div className="ri-page4__control">
        {prefixIcon && <span className="ri-page4__icon ri-page4__icon--prefix">{prefixIcon}</span>}
        <input
          {...rest}
          ref={ref}
          className="ri-page4__input"
          disabled={disabled}
          value={currentValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
        />
        {suffixIcon && <span className="ri-page4__icon ri-page4__icon--suffix">{suffixIcon}</span>}
      </div>
    </div>
  );
});

Page4Input.displayName = 'Page4Input';
