import { useField } from 'formik';
import { Description, FieldError, Label, Radio, RadioGroup } from '@heroui/react';
import type { RadioGroupFieldConfig } from '../types';

interface RadioGroupFieldProps {
    config: RadioGroupFieldConfig;
}

export const RadioGroupField = ({ config }: RadioGroupFieldProps) => {
    const [field, meta, helpers] = useField<string>(config.name);

    const isInvalid = meta.touched && !!meta.error;

    const handleValueChange = (value: string) => {
        helpers.setValue(value);
    };

    return (
        <div className="flex flex-col gap-1">
            {config.label && <Label isRequired={config.required}>{config.label}</Label>}

            <RadioGroup
                name={field.name}
                value={field.value ? String(field.value) : ''}
                onChange={handleValueChange}
                onBlur={field.onBlur}
                orientation={config.orientation || 'vertical'}
            >
                {config.options.map((option) => (
                    <Radio value={String(option.value)} key={option.value}>
                        <Radio.Control>
                            <Radio.Indicator />
                        </Radio.Control>
                        <Radio.Content>
                            <Label>{option.label}</Label>
                            {option.description && <Description>{option.description}</Description>}
                        </Radio.Content>
                    </Radio>
                ))}
            </RadioGroup>
            {config.helperText && !isInvalid && <Description>{config.helperText}</Description>}
            {isInvalid && <FieldError>{meta.error}</FieldError>}
        </div>
    );
};
