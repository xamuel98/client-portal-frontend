import { DynamicForm } from '@shared/ui/dynamic-form';
import registerInitiateFormSchema from './register-initiate-form-schema';
import { Button, Separator } from '@heroui/react';
import { Icon } from '@iconify/react';
import { usePageLoader } from '@shared/hooks/usePageLoader';
import { FullPageLoader } from '@shared/ui/full-page-loader/FullPageLoader';
import { AnimatePresence } from 'framer-motion';
import { showSuccessToast, showErrorToast } from '@shared/ui/toast';
import { useAuth } from '@entities/session/hooks/useAuth';
import { Link } from 'react-router-dom';
import RegisterFormHeader from './register-form-header';

const RegisterInitiateForm = () => {
    const isPageLoading = usePageLoader();
    const formSchema = registerInitiateFormSchema();
    const { registerInitiate } = useAuth();

    const handleSubmit = async (values: typeof formSchema.values) => {
        try {
            const result = await registerInitiate({ email: values.email });

            if (result.success) {
                showSuccessToast('Check your email', 'A verification link has been sent.');
            }
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : 'Something went wrong';
            showErrorToast('Registration failed', message);
        }
    };

    return (
        <div className="relative">
            {true && (
                <>
                    <AnimatePresence>{isPageLoading && <FullPageLoader />}</AnimatePresence>
                    <div className="register-page">
                        <div className="register-page__content">
                            <RegisterFormHeader />
                            <div className="register-page__container">
                                <div className="register-page__header">
                                    <h1 className="register-page__header__title">
                                        Create your workspace
                                    </h1>
                                </div>
                                <div className="register-page__social-buttons">
                                    <Button
                                        className="register-page__social-btn"
                                        size="lg"
                                        variant="outline"
                                    >
                                        <Icon icon="devicon:google" />
                                        Continue with Google
                                    </Button>
                                </div>
                                <Separator className="register-page__divider" />
                                <DynamicForm
                                    schema={formSchema}
                                    onSubmit={handleSubmit}
                                    submitButtonText="Continue with email"
                                />
                                <p className="register-page__terms">
                                    By continuing with Google, or email, you agree to our{' '}
                                    <Link to="#">Terms of Service</Link> and{' '}
                                    <Link to="#">Privacy Policy</Link>.
                                </p>
                                <p className="register-page__login">
                                    Already have an account? <Link to="#">Login</Link>
                                </p>
                            </div>
                        </div>
                        <div className="register-page__image"></div>
                    </div>
                </>
            )}

            {/*  */}
            <div className="">
                <h1>Check your email</h1>
                <div className="">
                    <p>We sent you a verification link.</p>
                    <p>
                        Please check your inbox at <span>example@gmail.com</span>.
                    </p>
                </div>
            </div>
            <div className="flex justify-center flex-nowrap">
                <Button className="w-auto font-normal text-xs" size="sm" variant="ghost">
                    <Icon icon="logos:google-gmail" />
                    Open Gmail
                </Button>
                <Button className="w-auto font-normal text-xs" size="sm" variant="ghost">
                    <Icon icon="vscode-icons:file-type-outlook" />
                    Open Outlook
                </Button>
            </div>
            <div className="">
                <p>Didn't receive an email?</p>
                {/* <Button variant="link">Resend email</Button> */}
            </div>
        </div>
    );
};

export default RegisterInitiateForm;
