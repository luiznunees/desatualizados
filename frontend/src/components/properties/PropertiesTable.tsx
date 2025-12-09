import { useState } from 'react';
import {
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    useReactTable,
    SortingState,
    ColumnDef,
} from '@tanstack/react-table';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowUpDown } from 'lucide-react';
import PropertyActions from './PropertyActions';

export interface Property {
    id: string;
    endereco: string;
    quadra: string;
    lote: string;
    proprietario: string;
    dias_desatualizado: number;
}

const data: Property[] = [
    { id: '1', endereco: 'Rua XV', quadra: '1', lote: '2', proprietario: 'João Silva', dias_desatualizado: 95 },
    { id: '2', endereco: 'Cond. Sol', quadra: '3', lote: '8', proprietario: 'Maria Lima', dias_desatualizado: 62 },
    { id: '3', endereco: 'Av. Mar', quadra: '2', lote: '15', proprietario: 'Pedro Costa', dias_desatualizado: 45 },
    { id: '4', endereco: 'Rua das Flores', quadra: '5', lote: '10', proprietario: 'Ana Souza', dias_desatualizado: 30 },
    { id: '5', endereco: 'Alameda Verde', quadra: '8', lote: '4', proprietario: 'Carlos Bento', dias_desatualizado: 120 },
];

const columns: ColumnDef<Property>[] = [
    {
        id: 'select',
        header: ({ table }) => (
            <Checkbox
                checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: 'endereco',
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Endereço
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
        cell: ({ row }) => (
            <div>
                <p className="font-medium text-neutral-900">{row.original.endereco}</p>
                <p className="text-xs text-neutral-500">
                    Q {row.original.quadra}, L {row.original.lote}
                </p>
            </div>
        ),
    },
    {
        accessorKey: 'proprietario',
        header: 'Proprietário',
        cell: ({ row }) => <span className="text-neutral-700">{row.getValue('proprietario')}</span>,
    },
    {
        accessorKey: 'dias_desatualizado',
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Dias
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
        cell: ({ row }) => {
            const dias = row.original.dias_desatualizado;
            let color: 'danger' | 'warning' | 'neutral' = 'neutral';
            if (dias >= 90) color = 'danger';
            else if (dias >= 60) color = 'warning';

            return (
                <Badge variant={color}>
                    +{dias} dias
                </Badge>
            );
        },
    },
    {
        id: 'actions',
        cell: ({ row }) => <PropertyActions property={row.original} />,
    },
];

export default function PropertiesTable() {
    const [sorting, setSorting] = useState<SortingState>([]);
    const [globalFilter, setGlobalFilter] = useState('');
    const [rowSelection, setRowSelection] = useState({});

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        onRowSelectionChange: setRowSelection,
        state: {
            sorting,
            globalFilter,
            rowSelection,
        },
    });

    return (
        <div className="space-y-4">
            {/* Search & Filters */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <Input
                    placeholder="Buscar endereço, proprietário..."
                    value={globalFilter}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                    className="max-w-sm"
                />
                {/* Placeholder for export/filter buttons */}
                <div className="flex gap-2">
                    <Button variant="outline">Filtros</Button>
                    <Button variant="outline">Exportar</Button>
                </div>
            </div>

            {/* Table */}
            <div className="border rounded-lg bg-white">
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

            {/* Pagination */}
            <div className="flex items-center justify-between">
                <div className="text-sm text-neutral-500">
                    {table.getFilteredSelectedRowModel().rows.length} de{" "}
                    {table.getFilteredRowModel().rows.length} linha(s) selecionada(s).
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Anterior
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Próxima
                    </Button>
                </div>
            </div>
        </div>
    );
}
