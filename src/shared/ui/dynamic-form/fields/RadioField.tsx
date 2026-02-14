import { useField } from 'formik';
import { Description, FieldError, Label, Radio } from '@heroui/react';
import type { RadioFieldConfig } from '../types';

interface RadioFieldProps {
    config: RadioFieldConfig;
}

export const RadioField = ({ config }: RadioFieldProps) => {
    const [field, meta] = useField<string>({
        name: config.name,
        type: 'radio',
        value: String(config.value),
    });

    const isInvalid = meta.touched && !!meta.error;

    return (
        <div className="flex flex-col gap-1">
            <Radio {...field} value={String(config.value)} isDisabled={config.disabled}>
                <Radio.Control>
                    <Radio.Indicator />
                </Radio.Control>
                <Radio.Content>
                    <Label>{config.label}</Label>
                    {config.description && <Description>{config.description}</Description>}
                </Radio.Content>
            </Radio>
            {config.helperText && !isInvalid && <Description>{config.helperText}</Description>}
            {isInvalid && <FieldError>{meta.error}</FieldError>}
        </div>
    );
};
