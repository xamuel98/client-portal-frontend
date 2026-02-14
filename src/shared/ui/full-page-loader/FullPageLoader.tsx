import { Spinner } from '@heroui/react';
import { motion } from 'framer-motion';

export const FullPageLoader = () => {
    return (
        <motion.div
            className="flex h-screen w-screen items-center justify-center bg-gray-50 dark:bg-black fixed top-0 left-0 z-50"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <Spinner size="lg" />
        </motion.div>
    );
};
