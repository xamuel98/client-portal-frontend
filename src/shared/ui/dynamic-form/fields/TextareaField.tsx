import { useField } from 'formik';
import type { TextFieldRootProps } from '@heroui/react';
import {
    TextField as HeroTextField,
    TextArea,
    Label,
    Description,
    FieldError,
} from '@heroui/react';
import type { TextareaFieldConfig } from '../types';

interface TextareaFieldProps {
    config: TextareaFieldConfig;
}

export const TextareaField = ({ config }: TextareaFieldProps) => {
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
            <TextArea
                rows={config.rows || 3}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                placeholder={config.placeholder}
            />
            {config.helperText && !isInvalid && <Description>{config.helperText}</Description>}
            {isInvalid && <FieldError>{meta.error}</FieldError>}
        </HeroTextField>
    );
};
