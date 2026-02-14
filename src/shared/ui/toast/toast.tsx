import { Alert, CloseButton } from '@heroui/react';
import { toast } from 'sonner';
import type { AlertVariants } from '@heroui/react';

type ToastStatus = NonNullable<AlertVariants['status']>;

interface ToastOptions {
    title: string;
    description?: string;
    status?: ToastStatus;
}

interface CustomToastProps extends ToastOptions {
    dismiss: () => void;
}

const CustomToast = ({ title, description, status = 'default' }: CustomToastProps) => {
    return (
        <Alert status={status} className="w-[356px]">
            <Alert.Indicator />
            <Alert.Content>
                <Alert.Title>{title}</Alert.Title>
                {description && <Alert.Description>{description}</Alert.Description>}
            </Alert.Content>
            <CloseButton />
        </Alert>
    );
};

export const showToast = ({ title, description, status = 'default' }: ToastOptions) => {
    return toast.custom((id) => (
        <CustomToast
            title={title}
            description={description}
            status={status}
            dismiss={() => toast.dismiss(id)}
        />
    ));
};

export const showSuccessToast = (title: string, description?: string) => {
    return showToast({ title, description, status: 'success' });
};

export const showErrorToast = (title: string, description?: string) => {
    return showToast({ title, description, status: 'danger' });
};

export { CustomToast };
export type { ToastOptions, ToastStatus };
