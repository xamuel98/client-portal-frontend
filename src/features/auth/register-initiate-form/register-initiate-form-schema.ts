import { object, string } from 'yup';
import { FieldType } from '@shared/ui/dynamic-form';
import type { FormSchema } from '@shared/ui/dynamic-form';

export const validationSchema = object().shape({
    email: string().email('Invalid email address').required('Email is required'),
});

export default (values = {}): FormSchema => ({
    fields: [
        {
            type: FieldType.TEXT,
            name: 'email',
            label: 'Email',
            placeholder: 'Enter your email...',
            required: true,
            variant: 'secondary',
        },
    ],
    validation: validationSchema,
    values: {
        email: '',
        ...values,
    },
});
