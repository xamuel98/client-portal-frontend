import { useField } from 'formik';
import type { Key } from '@heroui/react';
import { Select, Label, Description, ListBox, FieldError } from '@heroui/react';
import type { SelectFieldConfig } from '../types';

interface SelectFieldProps {
    config: SelectFieldConfig;
}

export const SelectField = ({ config }: SelectFieldProps) => {
    const [field, meta, helpers] = useField<string | string[]>(config.name);

    const isInvalid = meta.touched && !!meta.error;

    const handleSelectionChange = (keys: Key | Key[] | null) => {
        if (!keys) {
            helpers.setValue(config.multiple ? [] : '');
            return;
        }

        if (config.multiple) {
            helpers.setValue(Array.from(keys as Key[]).map(String));
        } else {
            const value = Array.isArray(keys) ? keys[0] : keys;
            helpers.setValue(value ? String(value) : '');
        }
    };

    return (
        <Select
            {...field}
            name={field.name}
            placeholder={config.placeholder}
            isInvalid={isInvalid}
            isRequired={config.required}
            isDisabled={config.disabled}
            onChange={handleSelectionChange}
            selectionMode={config.multiple ? 'multiple' : 'single'}
            onBlur={field.onBlur}
            variant={config.variant}
        >
            {config.label && <Label>{config.label}</Label>}
            <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
            </Select.Trigger>
            {config.helperText && !isInvalid && <Description>{config.helperText}</Description>}
            {isInvalid && <FieldError>{meta.error}</FieldError>}
            <Select.Popover>
                <ListBox>
                    {config.options.map((option) => (
                        <ListBox.Item
                            key={option.value}
                            id={String(option.value)}
                            textValue={option.label}
                        >
                            {option.label}
                            {option.description && <Description>{option.description}</Description>}
                            <ListBox.ItemIndicator />
                        </ListBox.Item>
                    ))}
                </ListBox>
            </Select.Popover>
        </Select>
    );
};
