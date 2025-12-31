import { type ReactNode } from 'react';
import Sidebar from '../components/Sidebar';

interface MainLayoutProps {
    children: ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
    return (
        <div className="min-h-screen bg-gray-100 pl-64">
            <Sidebar />
            <main className="p-8">
                {children}
            </main>
        </div>
    );
};

export default MainLayout;
