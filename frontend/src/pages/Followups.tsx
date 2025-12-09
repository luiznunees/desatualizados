import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, X, Calendar } from 'lucide-react';

export default function Followups() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Follow-ups</h1>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
                <Tabs defaultValue="pending" className="w-full">
                    <TabsList className="mb-4">
                        <TabsTrigger value="pending">Pendentes (12)</TabsTrigger>
                        <TabsTrigger value="completed">Concluídos</TabsTrigger>
                        <TabsTrigger value="all">Todos</TabsTrigger>
                    </TabsList>

                    <TabsContent value="pending" className="space-y-4">
                        <div className="border rounded-lg">
                            <table className="w-full text-sm">
                                <thead className="bg-neutral-50 border-b">
                                    <tr>
                                        <th className="p-3 text-left font-medium text-neutral-500">Proprietário</th>
                                        <th className="p-3 text-left font-medium text-neutral-500">Enviado em</th>
                                        <th className="p-3 text-left font-medium text-neutral-500">Follow-up</th>
                                        <th className="p-3 text-left font-medium text-neutral-500">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b hover:bg-neutral-50">
                                        <td className="p-3 font-medium">João Silva</td>
                                        <td className="p-3">01/12 10:30</td>
                                        <td className="p-3"><Badge variant="danger">Hoje</Badge></td>
                                        <td className="p-3 flex gap-2">
                                            <Button size="icon" variant="outline" className="h-8 w-8 text-green-600"><Check className="h-4 w-4" /></Button>
                                            <Button size="icon" variant="outline" className="h-8 w-8 text-red-600"><X className="h-4 w-4" /></Button>
                                            <Button size="icon" variant="outline" className="h-8 w-8"><Calendar className="h-4 w-4" /></Button>
                                        </td>
                                    </tr>
                                    <tr className="border-b hover:bg-neutral-50">
                                        <td className="p-3 font-medium">Maria Lima</td>
                                        <td className="p-3">28/11 14:15</td>
                                        <td className="p-3"><Badge variant="danger">Atrasado</Badge></td>
                                        <td className="p-3 flex gap-2">
                                            <Button size="icon" variant="outline" className="h-8 w-8 text-green-600"><Check className="h-4 w-4" /></Button>
                                            <Button size="icon" variant="outline" className="h-8 w-8 text-red-600"><X className="h-4 w-4" /></Button>
                                            <Button size="icon" variant="outline" className="h-8 w-8"><Calendar className="h-4 w-4" /></Button>
                                        </td>
                                    </tr>
                                    <tr className="border-b hover:bg-neutral-50">
                                        <td className="p-3 font-medium">Pedro Costa</td>
                                        <td className="p-3">05/12 09:00</td>
                                        <td className="p-3"><Badge variant="warning">Amanhã</Badge></td>
                                        <td className="p-3 flex gap-2">
                                            <Button size="icon" variant="outline" className="h-8 w-8 text-green-600"><Check className="h-4 w-4" /></Button>
                                            <Button size="icon" variant="outline" className="h-8 w-8 text-red-600"><X className="h-4 w-4" /></Button>
                                            <Button size="icon" variant="outline" className="h-8 w-8"><Calendar className="h-4 w-4" /></Button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </TabsContent>

                    <TabsContent value="completed">
                        <p className="text-neutral-500 py-8 text-center">Nenhum follow-up concluído recentemente.</p>
                    </TabsContent>

                    <TabsContent value="all">
                        <p className="text-neutral-500 py-8 text-center">Carregando histórico...</p>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
