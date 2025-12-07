import { forwardRef } from 'react';
import {
  composeClassNames,
  InputProps,
  useInputBase,
} from '../../components/InputBase';

export const Page1Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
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
    'ri-page1',
    `ri-page1--${status}`,
    disabled && 'ri-page1--disabled',
    isFocused && 'ri-page1--focused',
    className
  );

  return (
    <div className={wrapperClassName} style={style}>
      <div className="ri-page1__control">
        {prefixIcon && <span className="ri-page1__icon ri-page1__icon--prefix">{prefixIcon}</span>}
        <input
          {...rest}
          ref={ref}
          className="ri-page1__input"
          disabled={disabled}
          value={currentValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
        />
        {suffixIcon && <span className="ri-page1__icon ri-page1__icon--suffix">{suffixIcon}</span>}
      </div>
    </div>
  );
});

Page1Input.displayName = 'Page1Input';
