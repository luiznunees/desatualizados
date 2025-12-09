import { useState } from 'react';
import {
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    useReactTable,
    type SortingState,
    type ColumnDef,
} from '@tanstack/react-table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown } from 'lucide-react';

interface Execution {
    id: string;
    data: string;
    tipo: string;
    corretor: string;
    imoveis: number;
    status: 'ok' | 'parcial' | 'erro';
}

const data: Execution[] = [
    { id: '1', data: '08/12 10:15', tipo: 'Manual', corretor: 'Anderson', imoveis: 245, status: 'ok' },
    { id: '2', data: '01/12 10:00', tipo: 'Agendada', corretor: 'Sistema', imoveis: 298, status: 'ok' },
    { id: '3', data: '24/11 10:00', tipo: 'Agendada', corretor: 'Sistema', imoveis: 312, status: 'parcial' },
    { id: '4', data: '17/11 10:00', tipo: 'Agendada', corretor: 'Sistema', imoveis: 287, status: 'ok' },
];

const columns: ColumnDef<Execution>[] = [
    {
        accessorKey: 'data',
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Data/Hora
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
    },
    {
        accessorKey: 'tipo',
        header: 'Tipo',
    },
    {
        accessorKey: 'corretor',
        header: 'Corretor',
    },
    {
        accessorKey: 'imoveis',
        header: 'Imóveis',
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            const status = row.getValue('status') as string;
            return (
                <Badge variant={status === 'ok' ? 'success' : status === 'parcial' ? 'warning' : 'danger'}>
                    {status === 'ok' ? '✅ OK' : status === 'parcial' ? '⚠️ Parc.' : '❌ Erro'}
                </Badge>
            );
        },
    },
];

export default function AutomationTable() {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        state: {
            sorting,
            globalFilter,
        },
    });

    return (
        <div className="space-y-4">
            {/* Search & Filters */}
            <div className="flex gap-4">
                <Input
                    placeholder="Buscar..."
                    value={globalFilter}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                    className="max-w-sm"
                />
            </div>

            {/* Table */}
            <div className="border rounded-lg">
                <table className="w-full text-sm">
                    <thead className="bg-neutral-50 border-b">
                        {table.getHeaderGroups().map((headerGroup) => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <th key={header.id} className="p-3 text-left font-medium text-neutral-500">
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <tr key={row.id} className="border-b transition-colors hover:bg-neutral-50">
                                    {row.getVisibleCells().map((cell) => (
                                        <td key={cell.id} className="p-3">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="h-24 text-center">
                                    Sem resultados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
