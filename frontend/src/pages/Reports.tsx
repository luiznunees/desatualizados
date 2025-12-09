import { Button } from '@/components/ui/button';
import StatCard from '@/components/dashboard/StatCard';
import MessageChart from '@/components/dashboard/MessageChart';
import { Home, TrendingUp, Download, FileText } from 'lucide-react';

export default function Reports() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Relatórios</h1>
                <div className="flex gap-2">
                    <Button variant="outline"><Download className="h-4 w-4 mr-2" /> PDF</Button>
                    <Button variant="outline"><FileText className="h-4 w-4 mr-2" /> Excel</Button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatCard title="Total Imóveis Desatualizados" value="245" icon={Home} color="blue" />
                <StatCard title="Taxa de Atualização" value="34%" icon={TrendingUp} color="green" />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold mb-6">Evolução Temporal</h2>
                <MessageChart />
            </div>
        </div>
    );
}
