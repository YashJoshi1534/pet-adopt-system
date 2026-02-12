import { useState, useEffect } from 'react';
import loadingObserver from '../utils/loadingObserver';

const GlobalLoader = () => {
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const handleLoadingChange = (loading: boolean) => {
            setIsLoading(loading);
        };

        loadingObserver.subscribe(handleLoadingChange);

        return () => {
            loadingObserver.unsubscribe(handleLoadingChange);
        };
    }, []);

    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm transition-opacity">
            <div className="bg-white p-5 rounded-full shadow-lg">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600"></div>
            </div>
        </div>
    );
};

export default GlobalLoader;
