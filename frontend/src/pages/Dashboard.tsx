
import { Home, MessageSquare, TrendingUp, Clock, AlertCircle, Calendar, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import StatCard from '@/components/dashboard/StatCard';
import MessageChart from '@/components/dashboard/MessageChart';

export default function Dashboard() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-neutral-900">Visão Geral</h1>
                    <p className="text-neutral-500 mt-1">Bem-vindo ao sistema de automação Casa Mar.</p>
                </div>
                <Button>
                    <Calendar className="h-4 w-4 mr-2" />
                    Atualizar Dados
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={Home}
                    title="Imóveis Desatualizados"
                    value="245"
                    subtitle="+12 hoje"
                    color="blue"
                />
                <StatCard
                    icon={MessageSquare}
                    title="Mensagens Enviadas"
                    value="89"
                    subtitle="+23 hoje"
                    color="green"
                />
                <StatCard
                    icon={TrendingUp}
                    title="Taxa de Resposta"
                    value="67%"
                    subtitle="+5% esta semana"
                    trend="up"
                    color="orange"
                />
                <StatCard
                    icon={Clock}
                    title="Próxima Execução"
                    value="Sex 10h"
                    subtitle="em 2 dias"
                    color="red"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm">
                    <h2 className="text-lg font-semibold mb-6">Mensagens Enviadas (Últimos 7 dias)</h2>
                    <MessageChart />
                </div>

                {/* Alerts / Status */}
                <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
                    <div>
                        <h2 className="text-lg font-semibold mb-4">Alertas Recentes</h2>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-warning-50 text-warning-800 text-sm">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                <div>
                                    <p className="font-medium">5 mensagens falharam</p>
                                    <p className="opacity-80 mt-1">Verifique os números de telefone.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 rounded-lg bg-primary-50 text-primary-800 text-sm">
                                <Calendar className="h-5 w-5 shrink-0" />
                                <div>
                                    <p className="font-medium">12 follow-ups pendentes</p>
                                    <p className="opacity-80 mt-1">Agendados para hoje.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 border-t">
                        <h2 className="text-lg font-semibold mb-4">Status Geral</h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="h-4 w-4 text-success-500" />
                                    <span>Mensagens Entregues</span>
                                </div>
                                <span className="font-medium">89%</span>
                            </div>
                            {/* Minimal progress bar */}
                            <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                                <div className="h-full bg-success-500 w-[89%]" />
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <MessageSquare className="h-4 w-4 text-primary-500" />
                                    <span>Respondidas</span>
                                </div>
                                <span className="font-medium">67%</span>
                            </div>
                            <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                                <div className="h-full bg-primary-500 w-[67%]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
