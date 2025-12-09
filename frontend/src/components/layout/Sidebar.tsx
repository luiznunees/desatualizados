import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard, Calendar, Home, MessageSquare,
    Users, ClipboardList, FileText, Settings, X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Calendar, label: 'Automação', path: '/automation', badge: 'running' },
    { icon: Home, label: 'Imóveis', path: '/properties', badge: '245' },
    { icon: MessageSquare, label: 'Mensagens', path: '/messages' },
    { icon: Users, label: 'Proprietários', path: '/owners' },
    { icon: ClipboardList, label: 'Follow-ups', path: '/followups', badge: '12' },
    { icon: FileText, label: 'Relatórios', path: '/reports' },
    { icon: Settings, label: 'Configurações', path: '/settings' },
];

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    return (
        <>
            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 md:hidden"
                    onClick={onClose}
                />
            )}

            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r transform transition-transform duration-200 ease-in-out md:translate-x-0 md:static md:inset-auto md:border-r-neutral-200",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <div className="flex items-center justify-between p-6 border-b">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-primary-600">Casa Mar</span>
                    </div>
                    <Button variant="ghost" size="icon" className="md:hidden" onClick={onClose}>
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-80px)]">
                    {sidebarItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => onClose()} // Close on mobile navigation
                            className={({ isActive }) => cn(
                                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary-50 text-primary-700"
                                    : "text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900"
                            )}
                        >
                            <item.icon className="h-5 w-5" />
                            <span className="flex-1">{item.label}</span>
                            {item.badge && (
                                <span className={cn(
                                    "px-2 py-0.5 text-xs rounded-full",
                                    item.badge === 'running'
                                        ? "bg-success-100 text-success-700"
                                        : "bg-primary-100 text-primary-700"
                                )}>
                                    {item.badge === 'running' ? '•' : item.badge}
                                </span>
                            )}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    );
}
