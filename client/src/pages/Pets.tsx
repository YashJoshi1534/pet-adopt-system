import { useState, useEffect } from 'react';
import api from '../api/axios';
import type { Pet } from '../types';
import DataTable from 'react-data-table-component';

const Pets = () => {
    const [pets, setPets] = useState<Pet[]>([]);
    const [loading, setLoading] = useState(true);
    const [keyword, setKeyword] = useState('');
    const [species, setSpecies] = useState('');
    const [breed, setBreed] = useState('');
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const [totalRows, setTotalRows] = useState(0);

    const [speciesList, setSpeciesList] = useState<string[]>([]);
    const [breedsList, setBreedsList] = useState<string[]>([]);

    useEffect(() => {
        const fetchFilters = async () => {
            try {
                const { data } = await api.get('/pets/filters');
                if (data?.success) {
                    setSpeciesList(data?.data?.species);
                    setBreedsList(data?.data?.breeds);
                }
            } catch (error) {
                console.error('Failed to fetch filters:', error);
            }
        };
        fetchFilters();
    }, []);


    useEffect(() => {
        const timer = setTimeout(async () => {
            setLoading(true);
            try {
                const { data } = await api.get(
                    `/pets?limit=${limit}&page=${page}&keyword=${keyword}&species=${species}&breed=${breed}`
                );

                setPets(data?.data?.data || []);
                setTotalRows(data?.data?.pagination?.total || 0);
            } catch (error) {
                console.error(error);
            }
            setLoading(false);
        }, 300);

        return () => clearTimeout(timer);

    }, [keyword, species, breed, page, limit]);

    const customStyles = {
        headRow: {
            style: {
                backgroundColor: '#f9fafb',
                borderBottomWidth: '1px',
                borderBottomColor: '#e5e7eb',
            },
        },
        headCells: {
            style: {
                fontWeight: '600',
                color: '#374151',
                fontSize: '0.875rem',
                textTransform: 'uppercase' as const,
                letterSpacing: '0.05em',
            },
        },
        rows: {
            style: {
                minHeight: '72px',
                '&:not(:last-of-type)': {
                    borderBottomStyle: 'solid',
                    borderBottomWidth: '1px',
                    borderBottomColor: '#f3f4f6',
                },
                '&:hover': {
                    backgroundColor: '#f9fafb',
                    cursor: 'pointer',
                },
            },
        },
    };

    const columns = [
        {
            name: 'Image',
            selector: (row: Pet) => row.imageUrl || '',
            cell: (row: Pet) => (
                <div className="py-2">
                    <img
                        src={row.imageUrl || 'https://placehold.co/600x400?text=No+Image'}
                        alt={row.name}
                        className="w-12 h-12 object-cover rounded-full border border-gray-200"
                    />
                </div>
            ),
            width: '80px',
        },
        {
            name: 'Name',
            selector: (row: Pet) => row.name,
            sortable: true,
            cell: (row: Pet) => <span className="font-medium text-gray-900">{row.name}</span>,
            grow: 2,
        },
        {
            name: 'Species',
            selector: (row: Pet) => row.species,
            sortable: true,
            hide: 'sm',
        },
        {
            name: 'Breed',
            selector: (row: Pet) => row.breed,
            sortable: true,
            hide: 'sm',
        },
        {
            name: 'Age',
            selector: (row: Pet) => row.age,
            sortable: true,
            width: '80px',
            hide: 'sm',
        },
        {
            name: 'Status',
            selector: (row: Pet) => row.status,
            sortable: true,
            cell: (row: Pet) => (
                <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${row.status === 'available' ? 'bg-green-100 text-green-700' :
                    row.status === 'adopted' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                    }`}>
                    {row.status.toUpperCase()}
                </span>
            ),
            width: '120px',
        },
        {
            name: '',
            cell: (row: Pet) => (
                <div className="flex justify-end w-full">
                    <a
                        href={`/pets/${row._id}`}
                        className="text-indigo-600 hover:text-indigo-900 font-medium text-sm transition-colors"
                        onClick={(e) => e.stopPropagation()}
                    >
                        View
                    </a>
                </div>
            ),
            width: '80px',
            right: true,
        }
    ];

    return (
        <div className="container mx-auto px-4 py-8 max-w-7xl">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">Available Pets</h1>

            {/* Filters */}
            <div className="flex flex-col lg:flex-row justify-between mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100 gap-4">
                <div className="flex-1 w-full">
                    <input
                        type="text"
                        placeholder="Search pets..."
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                        value={keyword}
                        onChange={(e) => {
                            setKeyword(e.target.value);
                            setPage(1);
                        }}
                    />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <select
                        className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white w-full sm:w-auto"
                        value={species}
                        onChange={(e) => {
                            setSpecies(e.target.value);
                            setBreed(''); // Reset breed when species changes
                            setPage(1);
                        }}
                    >
                        <option value="">All Species</option>
                        {speciesList.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>

                    <select
                        className="px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white w-full sm:w-auto"
                        value={breed}
                        onChange={(e) => {
                            setBreed(e.target.value);
                            setPage(1);
                        }}
                    >
                        <option value="">All Breeds</option>
                        {breedsList.map((b) => (
                            <option key={b} value={b}>
                                {b}
                            </option>
                        ))}
                    </select>

                    {/* Conditional Clear Filters Button */}
                    {(keyword || species || breed) && (
                        <button
                            onClick={() => {
                                setKeyword('');
                                setSpecies('');
                                setBreed('');
                                setPage(1);
                                setLimit(10);
                            }}
                            className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors font-medium w-full sm:w-auto text-center"
                            type="button"
                        >
                            Reset
                        </button>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <DataTable
                    columns={columns as any}
                    data={pets}
                    progressPending={loading}
                    pagination
                    paginationServer
                    paginationTotalRows={totalRows}
                    onChangeRowsPerPage={(currentRowsPerPage) => {
                        setLimit(currentRowsPerPage);
                        setPage(1);
                    }}
                    onChangePage={(page) => setPage(page)}
                    paginationDefaultPage={page}
                    paginationPerPage={limit}
                    paginationRowsPerPageOptions={[5, 10, 20, 50]}
                    customStyles={customStyles as any}
                    highlightOnHover
                    pointerOnHover
                    responsive
                    onRowClicked={(row) => window.location.href = `/pets/${row._id}`}
                    noDataComponent={
                        <div className="p-10 text-center text-gray-500">
                            No pets found matching your criteria.
                        </div>
                    }
                />
            </div>
        </div>
    );
};

export default Pets;
