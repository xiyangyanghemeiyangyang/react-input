import { forwardRef } from 'react';
import {
  composeClassNames,
  InputProps,
  useInputBase,
} from '../../components/InputBase';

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
    'ri-page3',
    `ri-page3--${status}`,
    disabled && 'ri-page3--disabled',
    className
  );

  return (
    <div className={wrapperClassName} style={style}>
      <div className="ri-page3__control">
        {prefixIcon && <span className="ri-page3__icon ri-page3__icon--prefix">{prefixIcon}</span>}
        <input
          {...rest}
          ref={ref}
          className="ri-page3__input"
          disabled={disabled}
          value={currentValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
        />
        {suffixIcon && <span className="ri-page3__icon ri-page3__icon--suffix">{suffixIcon}</span>}
      </div>
    </div>
  );
});

Page3Input.displayName = 'Page3Input';
