import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, Upload } from 'lucide-react';
import { uploadPdf, runAutomation } from '@/services/automationService';
import toast from 'react-hot-toast';

interface ExecuteModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ExecuteModal({ isOpen, onClose }: ExecuteModalProps) {
    const [isExecuting, setIsExecuting] = useState(false);
    const [progress, setProgress] = useState(0);
    const [file, setFile] = useState<File | null>(null);

    const handleConfirm = async () => {
        setIsExecuting(true);
        setProgress(10); // Start progress

        try {
            if (file) {
                // Upload Flow
                await uploadPdf(file);
            } else {
                // Standard Flow
                await runAutomation();
            }

            // Fake progress for visual feedback if response is fast
            setProgress(100);

            toast.success('Automação iniciada com sucesso!');

            setTimeout(() => {
                setIsExecuting(false);
                onClose();
            }, 1000);

        } catch (error) {
            console.error(error);
            setIsExecuting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Executar Automação</DialogTitle>
                </DialogHeader>

                {!isExecuting ? (
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 p-4 bg-warning-50 rounded-lg">
                            <AlertCircle className="h-5 w-5 text-warning-600 mt-0.5" />
                            <div className="text-sm text-warning-800">
                                <p className="font-medium mb-1">Atenção!</p>
                                <p>Esta ação irá contactar os proprietários extraídos.</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {!file && (
                                <div className="space-y-2 text-sm">
                                    <p><strong>Modo Padrão:</strong> Extração automática do Vista.</p>
                                    <p><strong>Tempo estimado:</strong> ~10 minutos</p>
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="pdf-upload">Ou envie um PDF (Imóveis Desatualizados)</Label>
                                <div className="border-2 border-dashed border-neutral-200 rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-neutral-50 transition-colors">
                                    <Input
                                        id="pdf-upload"
                                        type="file"
                                        accept=".pdf"
                                        className="hidden"
                                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                                    />

                                    {file ? (
                                        <div className="flex items-center gap-2 text-primary-600">
                                            <Upload className="h-4 w-4" />
                                            <span className="text-sm font-medium">{file.name}</span>
                                            <Button variant="ghost" size="sm" onClick={() => setFile(null)} className="text-red-500 h-auto p-1">Remover</Button>
                                        </div>
                                    ) : (
                                        <div className="w-full">
                                            <Input
                                                id="pdf-upload"
                                                type="file"
                                                accept=".pdf"
                                                onChange={(e) => setFile(e.target.files?.[0] || null)}
                                            />
                                        </div>
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground">Selecione um arquivo .PDF exportado do Vista.</p>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button variant="outline" onClick={onClose}>
                                Cancelar
                            </Button>
                            <Button onClick={handleConfirm}>
                                {file ? 'Enviar PDF e Executar' : 'Confirmar e Executar'}
                            </Button>
                        </DialogFooter>
                    </div>
                ) : (
                    <div className="space-y-4 py-4">
                        <div className="text-center">
                            <div className="animate-spin h-12 w-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4" />
                            <p className="font-medium">{file ? 'Enviando e processando...' : 'Executando automação...'}</p>
                            <p className="text-sm text-neutral-600 mt-1">{progress}% concluído</p>
                        </div>
                        <div className="w-full bg-neutral-200 rounded-full h-2">
                            <div
                                className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
