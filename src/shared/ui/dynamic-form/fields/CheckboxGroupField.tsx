import { useField } from 'formik';
import { Checkbox, CheckboxGroup, Description, FieldError, Label } from '@heroui/react';
import type { CheckboxGroupFieldConfig } from '../types';

interface CheckboxGroupFieldProps {
    config: CheckboxGroupFieldConfig;
}

export const CheckboxGroupField = ({ config }: CheckboxGroupFieldProps) => {
    const [field, meta, helpers] = useField<string[]>(config.name);

    const isInvalid = meta.touched && !!meta.error;

    const handleValueChange = (values: string[]) => {
        helpers.setValue(values);
    };

    return (
        <div className="flex flex-col gap-1">
            {config.label && <Label isRequired={config.required}>{config.label}</Label>}
            <CheckboxGroup
                name={field.name}
                value={field.value || []}
                onChange={handleValueChange}
                onBlur={field.onBlur}
            >
                {config.options.map((option) => (
                    <Checkbox key={option.value} value={String(option.value)}>
                        <Checkbox.Control>
                            <Checkbox.Indicator />
                        </Checkbox.Control>
                        <Checkbox.Content>
                            <Label>{option.label}</Label>
                            {option.description && <Description>{option.description}</Description>}
                        </Checkbox.Content>
                    </Checkbox>
                ))}
            </CheckboxGroup>
            {config.helperText && !isInvalid && <Description>{config.helperText}</Description>}
            {isInvalid && <FieldError>{meta.error}</FieldError>}
        </div>
    );
};
