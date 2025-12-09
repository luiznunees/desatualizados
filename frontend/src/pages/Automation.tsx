import { useState } from 'react';
import { Play, Settings, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AutomationTable from '@/components/automation/AutomationTable';
import ExecuteModal from '@/components/automation/ExecuteModal';

export default function Automation() {
    const [showExecuteModal, setShowExecuteModal] = useState(false);
    const [status, setStatus] = useState<'ready' | 'running' | 'completed'>('ready');

    const handleExecute = () => {
        setShowExecuteModal(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Automação</h1>
                <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Exportar Relatório
                </Button>
            </div>

            {/* Status Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-lg font-semibold">Status Atual:</span>
                            <Badge variant={status === 'running' ? 'warning' : 'success'}>
                                {status === 'running' ? '🔄 Em execução' : '🟢 Pronto'}
                            </Badge>
                        </div>
                        <p className="text-neutral-600">
                            Próxima execução agendada: <strong>Sexta-feira, 10/12 às 10:00</strong>
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <Button onClick={handleExecute} disabled={status === 'running'}>
                            <Play className="h-4 w-4 mr-2" />
                            Executar Agora
                        </Button>
                        <Button variant="outline">
                            <Settings className="h-4 w-4 mr-2" />
                            Configurar Agenda
                        </Button>
                    </div>
                </div>
            </div>

            {/* History Table */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="text-xl font-semibold mb-4">Histórico de Execuções</h2>
                <AutomationTable />
            </div>

            {/* Execute Modal */}
            {showExecuteModal && (
                <ExecuteModal
                    isOpen={showExecuteModal}
                    onClose={() => setShowExecuteModal(false)}
                />
            )}
        </div>
    );
}
