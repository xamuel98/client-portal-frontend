import { Link, useParams, useSearchParams } from 'react-router-dom';
import { buildRegisterPath, normalizeLocale } from '@shared/lib/auth-routes';

const RegisterComplete = () => {
    const [searchParams] = useSearchParams();
    const { locale } = useParams();
    const resolvedLocale = normalizeLocale(locale);

    const email = searchParams.get('email');
    const tempToken = searchParams.get('tempToken');
    const hasRequiredParams = Boolean(email && tempToken);

    if (!hasRequiredParams) {
        return (
            <div className="register-page">
                <div className="register-page__content">
                    <div className="register-page__container">
                        <div className="register-page__header">
                            <h1 className="register-page__header__title">Invalid registration link</h1>
                            <p className="register-page__header__subtitle">
                                Missing registration details. Please restart the registration flow.
                            </p>
                            <Link
                                to={buildRegisterPath('createnew', resolvedLocale)}
                                className="mt-4 text-sm text-primary underline hover:no-underline"
                            >
                                Back to registration
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="register-page__image"></div>
            </div>
        );
    }

    return (
        <div className="register-page">
            <div className="register-page__content">
                <div className="register-page__container">
                    <div className="register-page__header">
                        <h1 className="register-page__header__title">Complete your registration</h1>
                        <p className="register-page__header__subtitle">
                            Email verified for <strong>{email}</strong>. Final account setup goes here.
                        </p>
                    </div>
                </div>
            </div>
            <div className="register-page__image"></div>
        </div>
    );
};

export default RegisterComplete;
