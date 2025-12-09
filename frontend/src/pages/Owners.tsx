import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { User } from 'lucide-react';

export default function Owners() {
    const owners = [
        { id: 1, nome: 'João Silva', telefone: '51 98098-5330', imoveis: 3, ult_msg: '08/12' },
        { id: 2, nome: 'Maria Lima', telefone: '51 99999-9999', imoveis: 1, ult_msg: '01/12' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Proprietários (89)</h1>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
                <div className="flex gap-4">
                    <Input placeholder="Buscar por nome, telefone..." className="max-w-md" />
                </div>

                <div className="border rounded-lg">
                    <table className="w-full text-sm">
                        <thead className="bg-neutral-50 border-b">
                            <tr>
                                <th className="p-3 text-left font-medium text-neutral-500">Nome</th>
                                <th className="p-3 text-left font-medium text-neutral-500">Telefone</th>
                                <th className="p-3 text-left font-medium text-neutral-500">Imóveis</th>
                                <th className="p-3 text-left font-medium text-neutral-500">Última Msg</th>
                                <th className="p-3 text-left font-medium text-neutral-500">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {owners.map((owner) => (
                                <tr key={owner.id} className="border-b hover:bg-neutral-50">
                                    <td className="p-3 font-medium flex items-center gap-2">
                                        <div className="h-8 w-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600">
                                            <User className="h-4 w-4" />
                                        </div>
                                        {owner.nome}
                                    </td>
                                    <td className="p-3">{owner.telefone}</td>
                                    <td className="p-3"><Badge variant="outline">{owner.imoveis} imóveis</Badge></td>
                                    <td className="p-3 text-neutral-500">{owner.ult_msg}</td>
                                    <td className="p-3">
                                        <Button variant="ghost" size="sm">Ver Perfil</Button>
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
