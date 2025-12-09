import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
    icon: LucideIcon;
    title: string;
    value: string | number;
    subtitle?: string;
    trend?: 'up' | 'down';
    color?: 'blue' | 'green' | 'orange' | 'red';
}

export default function StatCard({
    icon: Icon,
    title,
    value,
    subtitle,
    trend,
    color = 'blue',
}: StatCardProps) {
    const colorClasses = {
        blue: 'bg-primary-50 text-primary-600',
        green: 'bg-success-50 text-success-600',
        orange: 'bg-warning-50 text-warning-600',
        red: 'bg-danger-50 text-danger-600',
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
                <div className={cn("p-3 rounded-lg", colorClasses[color])}>
                    <Icon className="h-6 w-6" />
                </div>
                {trend && (
                    <span className={cn(
                        "text-sm font-medium",
                        trend === 'up' ? 'text-success-600' : 'text-danger-600'
                    )}>
                        {trend === 'up' ? '↑' : '↓'}
                    </span>
                )}
            </div>
            <h3 className="text-neutral-600 text-sm mt-4">{title}</h3>
            <p className="text-2xl font-bold text-neutral-900 mt-1">{value}</p>
            {subtitle && <p className="text-neutral-500 text-xs mt-1">{subtitle}</p>}
        </div>
    );
}
