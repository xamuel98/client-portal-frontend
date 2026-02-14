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
            label: 'Email Address',
            placeholder: 'your.email@example.com',
            required: true,
            variant: 'primary',
            helperText: 'We will never share your email with anyone else',
        },
    ],
    values: {
        email: '',
        ...values,
    },
    validation: validationSchema,
});
