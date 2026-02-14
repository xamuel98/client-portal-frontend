import { Formik, Form } from 'formik';
import { Button, Spinner } from '@heroui/react';
import type { DynamicFormProps } from './types';
import { DynamicField } from './DynamicField';
import { Icon } from '@shopify/polaris';

export const DynamicForm = <T extends Record<string, any>>({
    schema,
    onSubmit,
    submitButtonText = 'Submit',
    submitButtonVariant = 'primary',
    showResetButton = false,
    resetButtonText = 'Reset',
    submitButtonIcon,
}: DynamicFormProps<T>) => {
    return (
        <Formik
            initialValues={schema.values}
            validationSchema={schema.validation}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
                try {
                    await onSubmit(values);
                } catch (error) {
                    console.error('Form submission error:', error);
                } finally {
                    setSubmitting(false);
                    resetForm();
                }
            }}
            enableReinitialize
            validateOnBlur
            validateOnChange
        >
            {({ isValid, isSubmitting, resetForm, touched }) => (
                <Form className="w-full flex flex-col gap-4">
                    {Array.isArray(schema.fields)
                        ? schema.fields.map((fieldConfig) => (
                              <DynamicField key={fieldConfig.name} config={fieldConfig} />
                          ))
                        : null}

                    <div className="flex gap-3">
                        <Button
                            type="submit"
                            variant={submitButtonVariant}
                            isPending={isSubmitting}
                            isDisabled={
                                isSubmitting ||
                                !isValid ||
                                (Object.keys(touched).length === 0 &&
                                    touched.constructor === Object)
                            }
                            className="flex-1 h-11"
                            size="lg"
                        >
                            {({ isPending }) => (
                                <>
                                    {isPending ? 'Submitting...' : submitButtonText}{' '}
                                    {isPending ? (
                                        <Spinner color="current" size="sm" />
                                    ) : submitButtonIcon ? (
                                        <Icon source={submitButtonIcon} />
                                    ) : null}
                                </>
                            )}
                        </Button>

                        {showResetButton && (
                            <Button
                                type="button"
                                variant="outline"
                                onPress={() => resetForm()}
                                isDisabled={isSubmitting}
                            >
                                {resetButtonText}
                            </Button>
                        )}
                    </div>
                </Form>
            )}
        </Formik>
    );
};
