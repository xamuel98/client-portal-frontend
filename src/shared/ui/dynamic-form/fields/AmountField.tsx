import { useField } from 'formik';
import { NumberField as HeroNumberField, Label, Description, FieldError } from '@heroui/react';
import type { AmountFieldConfig } from '../types';

interface AmountFieldProps {
    config: AmountFieldConfig;
}

export const AmountField = ({ config }: AmountFieldProps) => {
    const [field, meta, helpers] = useField<number | ''>(config.name);
    const isInvalid = meta.touched && !!meta.error;

    const handleChange = (value: number) => {
        helpers.setValue(value);
    };

    const decimalPlaces = config.currency.decimalPlaces ?? 2;
    // const currencySymbol = config.currency.symbol;
    // const isPrefix = config.currency.position === 'prefix';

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
            step={0.01}
            formatOptions={{
                style: 'currency',
                currency: 'USD',
                currencyDisplay: 'symbol',
                minimumFractionDigits: decimalPlaces,
                maximumFractionDigits: decimalPlaces,
            }}
            variant={config.variant}
        >
            {config.label && <Label>{config.label}</Label>}
            <HeroNumberField.Group>
                {/* <HeroNumberField.DecrementButton /> */}
                <HeroNumberField.Input placeholder={config.placeholder} />
                {/* <HeroNumberField.IncrementButton /> */}
            </HeroNumberField.Group>
            {config.helperText && !isInvalid && <Description>{config.helperText}</Description>}
            {isInvalid && <FieldError>{meta.error}</FieldError>}
        </HeroNumberField>
    );
};
