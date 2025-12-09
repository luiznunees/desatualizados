import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';

export default function Settings() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Configurações</h1>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
                <Tabs defaultValue="credentials" className="w-full">
                    <TabsList className="mb-6 grid w-full grid-cols-4 lg:w-[400px]">
                        <TabsTrigger value="credentials">Credenciais</TabsTrigger>
                        <TabsTrigger value="message">Mensagem</TabsTrigger>
                        <TabsTrigger value="schedule">Agenda</TabsTrigger>
                        <TabsTrigger value="users">Usuários</TabsTrigger>
                    </TabsList>

                    <TabsContent value="credentials" className="space-y-6">
                        <div className="space-y-4 border p-4 rounded-lg">
                            <h3 className="font-semibold">Vista Soft CRM</h3>
                            <div className="grid gap-2">
                                <Label>URL</Label>
                                <Input defaultValue="https://crmx.novovista.com.br/..." />
                            </div>
                            <div className="grid gap-2">
                                <Label>API Key</Label>
                                <Input type="password" value="••••••••" readOnly />
                            </div>
                            <Button variant="outline">Testar Conexão</Button>
                        </div>

                        <div className="space-y-4 border p-4 rounded-lg">
                            <h3 className="font-semibold">WAHA (WhatsApp API)</h3>
                            <div className="grid gap-2">
                                <Label>URL</Label>
                                <Input defaultValue="https://waha.zapbroker.com.br" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Token</Label>
                                <Input type="password" value="••••••••" readOnly />
                            </div>
                            <Button variant="outline">Testar Conexão</Button>
                        </div>
                        <Button>Salvar Alterações</Button>
                    </TabsContent>

                    <TabsContent value="message" className="space-y-6">
                        <div className="space-y-2">
                            <Label>Template de Mensagem</Label>
                            <p className="text-sm text-neutral-500">Variáveis: [NOME_PROPRIETARIO], [NOME_CORRETOR], [LISTA_IMOVEIS]</p>
                            <Textarea
                                className="min-h-[200px]"
                                defaultValue="Olá, [NOME_PROPRIETARIO]! Tudo bem? Aqui é o [NOME_CORRETOR] da Casa Mar Imóveis..."
                            />
                        </div>
                        <Button>Salvar Template</Button>
                    </TabsContent>

                    <TabsContent value="schedule" className="space-y-6">
                        <div className="space-y-4">
                            <div className="flex items-center space-x-2">
                                <Checkbox id="auto-exec" checked />
                                <Label htmlFor="auto-exec">Ativar execução automática</Label>
                            </div>
                            <div className="grid gap-2 max-w-xs">
                                <Label>Dia da semana</Label>
                                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                                    <option>Segunda-feira</option>
                                    <option>Sexta-feira</option>
                                </select>
                            </div>
                            <div className="grid gap-2 max-w-xs">
                                <Label>Horário</Label>
                                <Input type="time" defaultValue="10:00" />
                            </div>
                        </div>
                        <Button>Salvar Agenda</Button>
                    </TabsContent>

                    <TabsContent value="users">
                        <p>Gerenciamento de usuários (Apenas Admin)</p>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
