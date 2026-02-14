import type { FieldConfig } from './types';
import { FieldType } from './types';
import { TextField } from './fields/TextField';
import { TextareaField } from './fields/TextareaField';
import { NumberField } from './fields/NumberField';
import { SelectField } from './fields/SelectField';
import { AmountField } from './fields/AmountField';
import { RadioField } from './fields/RadioField';
import { RadioGroupField } from './fields/RadioGroupField';
import { CheckboxField } from './fields/CheckboxField';
import { CheckboxGroupField } from './fields/CheckboxGroupField';

interface DynamicFieldProps {
    config: FieldConfig;
}

export const DynamicField = ({ config }: DynamicFieldProps) => {
    switch (config.type) {
    case FieldType.TEXT:
        return <TextField config={config} />;
    case FieldType.TEXTAREA:
        return <TextareaField config={config} />;
    case FieldType.NUMBER:
        return <NumberField config={config} />;
    case FieldType.SELECT:
        return <SelectField config={config} />;
    case FieldType.AMOUNT:
        return <AmountField config={config} />;
    case FieldType.RADIO:
        return <RadioField config={config} />;
    case FieldType.RADIO_GROUP:
        return <RadioGroupField config={config} />;
    case FieldType.CHECKBOX:
        return <CheckboxField config={config} />;
    case FieldType.CHECKBOX_GROUP:
        return <CheckboxGroupField config={config} />;
    default:
        console.error('Unknown field type:', (config as any).type);
        return null;
    }
};
