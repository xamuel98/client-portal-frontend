import { useField } from 'formik';
import { NumberField as HeroNumberField, Label, Description, FieldError } from '@heroui/react';
import type { NumberFieldConfig } from '../types';

interface NumberFieldProps {
    config: NumberFieldConfig;
}

export const NumberField = ({ config }: NumberFieldProps) => {
    const [field, meta, helpers] = useField<number | ''>(config.name);
    const isInvalid = meta.touched && !!meta.error;

    const handleChange = (value: number) => {
        helpers.setValue(value);
    };

    return (
        <HeroNumberField
            name={field.name}
            value={typeof field.value === 'number' ? field.value : undefined}
            onChange={handleChange}
            onBlur={field.onBlur}
            isInvalid={isInvalid}
            isRequired={config.required}
            isDisabled={config.disabled}
            minValue={config.min}
            maxValue={config.max}
            step={config.step}
            variant={config.variant}
        >
            {config.label && <Label>{config.label}</Label>}
            <HeroNumberField.Group>
                {config.showButtons && <HeroNumberField.DecrementButton />}
                <HeroNumberField.Input placeholder={config.placeholder} />
                {config.showButtons && <HeroNumberField.IncrementButton />}
            </HeroNumberField.Group>
            {config.helperText && !isInvalid && <Description>{config.helperText}</Description>}
            {isInvalid && <FieldError>{meta.error}</FieldError>}
        </HeroNumberField>
    );
};
