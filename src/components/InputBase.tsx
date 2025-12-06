import {
  ChangeEvent,
  CSSProperties,
  FocusEvent,
  InputHTMLAttributes,
  ReactNode,
  useCallback,
  useEffect,
  useState,
} from 'react';

export type InputStatus = 'default' | 'error' | 'success';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
  status?: InputStatus;
  prefixIcon?: ReactNode;
  suffixIcon?: ReactNode;
  label?: string;
  className?: string;
  style?: CSSProperties;
}

interface UseInputBaseOptions {
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onFocus?: (event: FocusEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  onChange?: (value: string, event: ChangeEvent<HTMLInputElement>) => void;
}

export const useInputBase = ({
  value,
  defaultValue,
  disabled,
  onFocus,
  onBlur,
  onChange,
}: UseInputBaseOptions) => {
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState<string>(
    value ?? defaultValue ?? ''
  );

  useEffect(() => {
    if (value !== undefined) {
      setInternalValue(value);
    }
  }, [value]);

  useEffect(() => {
    if (value === undefined && defaultValue !== undefined) {
      setInternalValue(defaultValue);
    }
  }, [defaultValue, value]);

  const handleFocus = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      if (disabled) return;
      setIsFocused(true);
      onFocus?.(event);
    },
    [disabled, onFocus]
  );

  const handleBlur = useCallback(
    (event: FocusEvent<HTMLInputElement>) => {
      if (disabled) return;
      setIsFocused(false);
      onBlur?.(event);
    },
    [disabled, onBlur]
  );

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      const nextValue = event.target.value;
      if (value === undefined) {
        setInternalValue(nextValue);
      }
      onChange?.(nextValue, event);
    },
    [disabled, onChange, value]
  );

  return {
    isFocused,
    value: value ?? internalValue,
    handleFocus,
    handleBlur,
    handleChange,
  };
};

export const composeClassNames = (
  ...classes: Array<string | false | null | undefined>
) => classes.filter(Boolean).join(' ');
