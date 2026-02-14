import { useField } from 'formik';
import type { TextFieldRootProps } from '@heroui/react';
import { TextField as HeroTextField, Input, Label, Description, FieldError } from '@heroui/react';
import type { TextFieldConfig } from '../types';

interface TextFieldProps {
    config: TextFieldConfig;
}

export const TextField = ({ config }: TextFieldProps) => {
    const [field, meta] = useField<string>(config.name);

    const isInvalid = meta.touched && !!meta.error;

    return (
        <HeroTextField
            {...(field as TextFieldRootProps)}
            isInvalid={isInvalid}
            isRequired={config.required}
            isDisabled={config.disabled}
            isReadOnly={config.readOnly}
            variant={config.variant}
        >
            {config.label && <Label>{config.label}</Label>}
            <Input
                type="text"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                placeholder={config.placeholder}
                className="h-10"
                autoComplete="off"
            />
            {config.helperText && !isInvalid && <Description>{config.helperText}</Description>}
            {isInvalid && <FieldError>{meta.error}</FieldError>}
        </HeroTextField>
    );
};
