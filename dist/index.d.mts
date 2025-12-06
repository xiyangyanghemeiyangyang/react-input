import * as react from 'react';
import { InputHTMLAttributes, ChangeEvent, ReactNode, CSSProperties } from 'react';

type InputStatus = 'default' | 'error' | 'success';
interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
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

declare const Page1Input: react.ForwardRefExoticComponent<InputProps & react.RefAttributes<HTMLInputElement>>;

declare const Page2Input: react.ForwardRefExoticComponent<InputProps & react.RefAttributes<HTMLInputElement>>;

declare const Page3Input: react.ForwardRefExoticComponent<InputProps & react.RefAttributes<HTMLInputElement>>;

declare const Page4Input: react.ForwardRefExoticComponent<InputProps & react.RefAttributes<HTMLInputElement>>;

export { type InputProps, type InputStatus, Page1Input, Page2Input, Page3Input, Page4Input };
