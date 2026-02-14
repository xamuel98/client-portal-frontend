import { useEffect, useRef, useState } from 'react';
import { useSearchParams, useNavigate, Link, useParams } from 'react-router-dom';
import { Spinner } from '@heroui/react';
import { useAuth } from '@entities/session/hooks/useAuth';
import { showSuccessToast, showErrorToast } from '@shared/ui/toast';
import { buildRegisterPath, normalizeLocale } from '@shared/lib/auth-routes';

type VerifyStatus = 'loading' | 'success' | 'error';

const RegisterVerify = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { locale } = useParams();
    const { registerVerify } = useAuth();
    const [status, setStatus] = useState<VerifyStatus>('loading');
    const [errorMessage, setErrorMessage] = useState('');
    const hasVerified = useRef(false);
    const resolvedLocale = normalizeLocale(locale);

    useEffect(() => {
        if (hasVerified.current) return;
        hasVerified.current = true;

        const token = searchParams.get('token');
        if (!token) {
            setStatus('error');
            setErrorMessage('No verification token found in the URL.');
            showErrorToast('Verification failed', 'No verification token found in the URL.');
            return;
        }

        const verify = async () => {
            const result = await registerVerify({ token });

            if (result.success) {
                setStatus('success');
                showSuccessToast('Email verified', 'Redirecting to complete your registration...');
                navigate(
                    `${buildRegisterPath('complete', resolvedLocale)}?tempToken=${encodeURIComponent(result.tempToken!)}&email=${encodeURIComponent(result.email!)}`,
                    { replace: true },
                );
            } else {
                setStatus('error');
                setErrorMessage(result.message || 'Verification failed');
                showErrorToast('Verification failed', result.message);
            }
        };

        verify();
    }, [searchParams, registerVerify, navigate, resolvedLocale]);

    return (
        <div className="register-page">
            <div className="register-page__content">
                <div className="register-page__container">
                    <div className="register-page__header">
                        {status === 'loading' && (
                            <>
                                <h1 className="register-page__header__title">
                                    Verifying your email...
                                </h1>
                                <p className="register-page__header__subtitle">
                                    Please wait while we verify your email address.
                                </p>
                                <Spinner size="lg" className="mt-6" />
                            </>
                        )}

                        {status === 'error' && (
                            <>
                                <h1 className="register-page__header__title">
                                    Verification failed
                                </h1>
                                <p className="register-page__header__subtitle">{errorMessage}</p>
                                <Link
                                    to={buildRegisterPath('createnew', resolvedLocale)}
                                    className="mt-4 text-sm text-primary underline hover:no-underline"
                                >
                                    Back to registration
                                </Link>
                            </>
                        )}

                        {status === 'success' && (
                            <>
                                <h1 className="register-page__header__title">Email verified!</h1>
                                <p className="register-page__header__subtitle">
                                    Redirecting to complete your registration...
                                </p>
                                <Spinner size="lg" className="mt-6" />
                            </>
                        )}
                    </div>
                </div>
            </div>
            <div className="register-page__image"></div>
        </div>
    );
};

export default RegisterVerify;
