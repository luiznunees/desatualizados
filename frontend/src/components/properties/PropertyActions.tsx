import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, Check, User, MessageSquare } from 'lucide-react';
import { type Property } from '@/types';

interface PropertyActionsProps {
    property: Property;
}

export default function PropertyActions({ property }: PropertyActionsProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Ações (ID: {property.id})</DropdownMenuLabel>
                <DropdownMenuItem>
                    <Eye className="mr-2 h-4 w-4" />
                    Ver detalhes
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    Ver proprietário
                </DropdownMenuItem>
                <DropdownMenuItem>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Histórico mensagens
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-success-600 focus:text-success-700">
                    <Check className="mr-2 h-4 w-4" />
                    Marcar atualizado
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
