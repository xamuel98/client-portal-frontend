import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Spinner } from '@heroui/react';
import { Toaster } from 'sonner';

import { useAuth } from '@entities/session/hooks/useAuth';
import { LoginForm } from '@features/auth/login-form/LoginForm';
import { MainLayout } from '@widgets/layout/MainLayout';
import { DashboardPage } from '@pages/dashboard';
// import { DynamicFormExample } from '@shared/ui/dynamic-form/examples/DynamicFormExample';

import './styles/main.scss';
import './styles/tailwind.css';
import RegisterInitiateForm from '@features/auth/register-initiate-form';
import RegisterVerify from '@features/auth/register-verify';
import RegisterComplete from '@features/auth/register-complete';
// import { buildRegisterPath } from '@shared/lib/auth-routes';

// const LegacyRegisterRedirect = ({ step }: { step: 'createnew' | 'verifyemail' | 'complete' }) => {
//     const location = useLocation();

//     return <Navigate to={`${buildRegisterPath(step)}${location.search}`} replace />;
// };

const App = () => {
    const { isAuthenticated, login, logout, isLoading, user } = useAuth();

    if (isLoading) {
        return (
            <div className="flex h-screen w-screen items-center justify-center bg-gray-50">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <>
            <Toaster position="top-right" toastOptions={{ unstyled: true }} />
            <BrowserRouter>
                {!isAuthenticated ? (
                    <Routes>
                        <Route path="/login" element={<LoginForm onLogin={login} />} />
                        <Route
                            path="/intl/:locale/get-started/createnew"
                            element={<RegisterInitiateForm />}
                        />
                        <Route
                            path="/intl/:locale/get-started/verifyemail"
                            element={<RegisterVerify />}
                        />
                        <Route
                            path="/intl/:locale/get-started/complete"
                            element={<RegisterComplete />}
                        />
                        {/* <Route
                            path="/register"
                            element={<LegacyRegisterRedirect step="createnew" />}
                        />
                        <Route
                            path="/register/verify-email"
                            element={<LegacyRegisterRedirect step="verifyemail" />}
                        />
                        <Route
                            path="/register/complete"
                            element={<LegacyRegisterRedirect step="complete" />}
                        /> */}
                        <Route path="*" element={<Navigate to="/login" replace />} />
                    </Routes>
                ) : (
                    <MainLayout onLogout={logout} user={user}>
                        <Routes>
                            <Route path="/" element={<DashboardPage />} />
                            {/* <Route path="/form-demo" element={<DynamicFormExample />} /> */}
                            <Route
                                path="/billing"
                                element={
                                    <div className="py-8">
                                        <h1 className="text-3xl font-bold">Billing Page</h1>
                                        <p className="text-gray-500">Coming soon...</p>
                                    </div>
                                }
                            />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </MainLayout>
                )}
            </BrowserRouter>
        </>
    );
};

export default App;
