import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, CheckCheck, AlertCircle, Clock } from 'lucide-react';

interface Message {
    id: string;
    proprietario: string;
    telefone: string;
    status: 'sent' | 'delivered' | 'read' | 'failed' | 'pending';
    data: string;
}

const messages: Message[] = [
    { id: '1', proprietario: 'João Silva', telefone: '51 98098-5330', status: 'read', data: '08/12 10:00' },
    { id: '2', proprietario: 'Maria Lima', telefone: '51 99999-9999', status: 'delivered', data: '08/12 10:00' },
    { id: '3', proprietario: 'Pedro Costa', telefone: '51 88888-8888', status: 'failed', data: '08/12 10:00' },
    { id: '4', proprietario: 'Ana Souza', telefone: '51 77777-7777', status: 'pending', data: '08/12 10:05' },
];

export default function Messages() {
    const getStatusBadge = (status: Message['status']) => {
        switch (status) {
            case 'read':
                return <Badge variant="success" className="gap-1"><CheckCheck className="h-3 w-3" /> Lida</Badge>;
            case 'delivered':
                return <Badge variant="secondary" className="gap-1 bg-green-100 text-green-700 hover:bg-green-200"><CheckCheck className="h-3 w-3" /> Entregue</Badge>;
            case 'sent':
                return <Badge variant="secondary" className="gap-1 bg-blue-100 text-blue-700 hover:bg-blue-200"><Check className="h-3 w-3" /> Enviada</Badge>;
            case 'failed':
                return <Badge variant="danger" className="gap-1"><AlertCircle className="h-3 w-3" /> Falhou</Badge>;
            default:
                return <Badge variant="neutral" className="gap-1"><Clock className="h-3 w-3" /> Pendente</Badge>;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Mensagens</h1>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
                <div className="flex gap-4">
                    <Input placeholder="Buscar por proprietário ou telefone..." className="max-w-sm" />
                    <Button variant="outline">Filtrar</Button>
                </div>

                <div className="border rounded-lg">
                    <table className="w-full text-sm">
                        <thead className="bg-neutral-50 border-b">
                            <tr>
                                <th className="p-3 text-left font-medium text-neutral-500">Proprietário</th>
                                <th className="p-3 text-left font-medium text-neutral-500">Telefone</th>
                                <th className="p-3 text-left font-medium text-neutral-500">Status</th>
                                <th className="p-3 text-left font-medium text-neutral-500">Data</th>
                                <th className="p-3 text-left font-medium text-neutral-500">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {messages.map((msg) => (
                                <tr key={msg.id} className="border-b hover:bg-neutral-50">
                                    <td className="p-3 font-medium">{msg.proprietario}</td>
                                    <td className="p-3">{msg.telefone}</td>
                                    <td className="p-3">{getStatusBadge(msg.status)}</td>
                                    <td className="p-3 text-neutral-500">{msg.data}</td>
                                    <td className="p-3">
                                        <Button variant="ghost" size="sm">Detalhes</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
