import PropertiesTable from '@/components/properties/PropertiesTable';

export default function Properties() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Imóveis Desatualizados</h1>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <PropertiesTable />
            </div>
        </div>
    );
}
