import { useState } from 'react';
import { Card, CardHeader, CardFooter, Input, Button, Checkbox, Link } from '@heroui/react';
import { AnimatePresence } from 'framer-motion';
import { usePageLoader } from '@shared/hooks/usePageLoader';
import { FullPageLoader } from '@shared/ui/full-page-loader/FullPageLoader';

interface LoginFormProps {
    onLogin: (data: {
        email: string;
        password: string;
    }) => Promise<{ success: boolean; message?: string }>;
}

export const LoginForm = ({ onLogin }: LoginFormProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const isPageLoading = usePageLoader();

    const handleSubmit = async (e: React.FormEvent) => {
        try {
            e.preventDefault();
            setError(null);
            setIsLoading(true);

            const result = await onLogin({ email, password });

            if (!result.success) {
                setError(result.message || 'Invalid credentials');
            }
        } catch (error: any) {
            setError(error?.message || 'Invalid credentials');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative">
            <AnimatePresence>{isPageLoading && <FullPageLoader />}</AnimatePresence>
            <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-black p-4">
                <Card className="w-full max-w-[400px] shadow-2xl">
                    <CardHeader className="flex flex-col gap-1 items-center pt-8 pb-4">
                        <h1 className="text-2xl font-bold text-blue-600">Agency Portal</h1>
                        <p className="text-default-500 text-sm italic">
                            Enter your credentials to access your account
                        </p>
                    </CardHeader>
                    <div className="p-4">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-sm">
                                    {error}
                                </div>
                            )}
                            <Input
                                placeholder="Enter your email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <Input
                                placeholder="Enter your password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <div className="flex px-1 justify-between items-center text-sm">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <Checkbox />
                                    <span>Remember me</span>
                                </label>
                                <Link href="#" className="font-medium text-blue-600">
                                    Forgot password?
                                </Link>
                            </div>
                            <Button
                                variant="primary"
                                className="w-full font-bold mt-2 bg-blue-600 text-white py-2 rounded-lg"
                                type="submit"
                                isPending={isLoading}
                            >
                                {({ isPending }) => <>{isPending ? 'Signing In...' : 'Sign In'}</>}
                            </Button>
                        </form>
                    </div>
                    <CardFooter className="flex justify-center pb-8">
                        <p className="text-sm text-default-500">
                            Don't have an account?{' '}
                            <Link href="#" className="font-medium ml-1 text-blue-600">
                                Sign up
                            </Link>
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
};
