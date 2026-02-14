import { useField } from 'formik';
import { Checkbox, Description, FieldError, Label } from '@heroui/react';
import type { CheckboxFieldConfig } from '../types';

interface CheckboxFieldProps {
    config: CheckboxFieldConfig;
}

export const CheckboxField = ({ config }: CheckboxFieldProps) => {
    const [field, meta, helpers] = useField<boolean>({
        name: config.name,
        type: 'checkbox',
    });

    const isInvalid = meta.touched && !!meta.error;

    const handleChange = (checked: boolean) => {
        helpers.setValue(checked);
    };

    return (
        <div className="flex flex-col gap-1">
            <Checkbox
                name={field.name}
                isSelected={!!field.value}
                onChange={handleChange}
                onBlur={field.onBlur}
                isDisabled={config.disabled}
                isInvalid={isInvalid}
            >
                <Checkbox.Control>
                    <Checkbox.Indicator />
                </Checkbox.Control>
                <Checkbox.Content>
                    <Label>{config.label}</Label>
                    {config.description && <Description>{config.description}</Description>}
                </Checkbox.Content>
            </Checkbox>
            {config.helperText && !isInvalid && <Description>{config.helperText}</Description>}
            {isInvalid && <FieldError>{meta.error}</FieldError>}
        </div>
    );
};
