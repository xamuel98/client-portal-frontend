import type { IconSource } from '@shopify/polaris';

export const FieldType = {
    TEXT: 'text',
    TEXTAREA: 'textarea',
    NUMBER: 'number',
    SELECT: 'select',
    AMOUNT: 'amount',
    RADIO: 'radio',
    RADIO_GROUP: 'radioGroup',
    CHECKBOX: 'checkbox',
    CHECKBOX_GROUP: 'checkboxGroup',
} as const;

export type FieldTypeValue = (typeof FieldType)[keyof typeof FieldType];

export interface CurrencyConfig {
    symbol: string;
    position: 'prefix' | 'suffix';
    decimalPlaces?: number;
}

export interface BaseFieldConfig {
    name: string;
    label: string;
    id?: string;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    helperText?: string;
}

export interface TextFieldConfig extends BaseFieldConfig {
    type: typeof FieldType.TEXT;
    variant?: 'primary' | 'secondary';
}

export interface TextareaFieldConfig extends BaseFieldConfig {
    type: typeof FieldType.TEXTAREA;
    rows?: number;
    variant?: 'primary' | 'secondary';
}

export interface NumberFieldConfig extends BaseFieldConfig {
    type: typeof FieldType.NUMBER;
    min?: number;
    max?: number;
    step?: number;
    variant?: 'primary' | 'secondary';
    showButtons?: boolean;
}

export interface SelectOption {
    label: string;
    value: string | number;
    description?: string;
}

export interface SelectFieldConfig extends BaseFieldConfig {
    type: typeof FieldType.SELECT;
    options: SelectOption[];
    multiple?: boolean;
    variant?: 'primary' | 'secondary';
}

export interface AmountFieldConfig extends BaseFieldConfig {
    type: typeof FieldType.AMOUNT;
    currency: CurrencyConfig;
    min?: number;
    max?: number;
    variant?: 'primary' | 'secondary';
}

export interface RadioFieldConfig extends BaseFieldConfig {
    type: typeof FieldType.RADIO;
    value: string | number | boolean;
    description?: string;
}

export interface RadioGroupFieldConfig extends BaseFieldConfig {
    type: typeof FieldType.RADIO_GROUP;
    options: SelectOption[];
    orientation?: 'horizontal' | 'vertical';
}

export interface CheckboxFieldConfig extends BaseFieldConfig {
    type: typeof FieldType.CHECKBOX;
    description?: string;
}

export interface CheckboxGroupFieldConfig extends BaseFieldConfig {
    type: typeof FieldType.CHECKBOX_GROUP;
    options: SelectOption[];
    orientation?: 'horizontal' | 'vertical';
}

export type FieldConfig =
    | TextFieldConfig
    | TextareaFieldConfig
    | NumberFieldConfig
    | SelectFieldConfig
    | AmountFieldConfig
    | RadioFieldConfig
    | RadioGroupFieldConfig
    | CheckboxFieldConfig
    | CheckboxGroupFieldConfig;

export interface FormSchema<T = any> {
    fields: FieldConfig[];
    values: T;
    validation?: any;
}

export interface DynamicFormProps<T = any> {
    schema: FormSchema<T>;
    onSubmit: (values: T) => Promise<void> | void;
    submitButtonText?: string;
    submitButtonIcon?: IconSource;
    submitButtonVariant?:
        | 'primary'
        | 'secondary'
        | 'tertiary'
        | 'danger'
        | 'danger-soft'
        | 'outline'
        | 'ghost';
    showResetButton?: boolean;
    resetButtonText?: string;
}
