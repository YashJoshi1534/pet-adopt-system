import { useState, useEffect } from 'react';
import api from '../api/axios';
import type { Pet } from '../types';
import { toast } from 'react-toastify';
import DataTable from 'react-data-table-component';
const ManagePets = () => {
    const [pets, setPets] = useState<Pet[]>([]);
    const [showForm, setShowForm] = useState(false);

    const [totalRows, setTotalRows] = useState(0);
    const [perPage, setPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    // Form Data now needs to handle File
    const [name, setName] = useState('');
    const [species, setSpecies] = useState('');
    const [breed, setBreed] = useState('');
    const [age, setAge] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('available');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [editId, setEditId] = useState<string | null>(null);

    const fetchPets = async (page: number, limit: number) => {
        try {
            const { data } = await api.get(`/pets?limit=${limit}&page=${page}`);
            setPets(data?.data?.data || []);
            setTotalRows(data?.data?.pagination?.total || 0);
        } catch (error) {
            console.error(error);
            toast.error('Failed to load pets');
        }
    };

    useEffect(() => {
        fetchPets(1, 10);
    }, []);

    const handlePageChange = (page: number) => {
        fetchPets(page, perPage);
        setCurrentPage(page);
    };

    const handlePerRowsChange = async (newPerPage: number, page: number) => {
        setPerPage(newPerPage);
        // The data table component handles the page reset usually, 
        // but we need to fetch the new data
        fetchPets(page, newPerPage);
    };

    const handleDeletePet = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this pet?')) {
            try {
                await api.delete(`/pets/${id}`);
                // Refresh current page
                fetchPets(currentPage, perPage);
                toast.success('Pet deleted successfully');
            } catch (error) {
                console.error(error);
                toast.error('Failed to delete pet');
            }
        }
    };

    const handleEditPet = (pet: Pet) => {
        setEditId(pet._id);
        setName(pet.name);
        setSpecies(pet.species);
        setBreed(pet.breed);
        setAge(pet.age.toString());
        setDescription(pet.description);
        setStatus(pet.status);
        setImageFile(null); // specific reset
        setShowForm(true);
        // Scroll to form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', name);
        formData.append('species', species);
        formData.append('breed', breed);
        formData.append('age', age);
        formData.append('description', description);
        formData.append('status', status);
        if (imageFile) {
            formData.append('image', imageFile);
        }

        try {
            if (editId) {
                await api.put(`/pets/${editId}`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                toast.success('Pet updated successfully');
            } else {
                await api.post('/pets', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                });
                toast.success('Pet created successfully');
            }
            fetchPets(currentPage, perPage);
            resetForm();
        } catch (error) {
            console.error('Error saving pet:', error);
            toast.error('Failed to save pet');
        }
    };

    const resetForm = () => {
        setEditId(null);
        setName('');
        setSpecies('');
        setBreed('');
        setAge('');
        setDescription('');
        setStatus('available');
        setImageFile(null);
        setShowForm(false);
    };

    const columns = [
        {
            name: 'Image',
            cell: (row: Pet) => (
                <div className="py-2">
                    {row.imageUrl ? (
                        <img src={row.imageUrl} alt={row.name} className="h-10 w-10 rounded-full object-cover" />
                    ) : (
                        <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs">No Img</div>
                    )}
                </div>
            ),
            width: '80px',
        },
        {
            name: 'Name',
            selector: (row: Pet) => row.name,
            sortable: true,
        },
        {
            name: 'Species',
            selector: (row: Pet) => row.species,
            sortable: true,
        },
        {
            name: 'Breed',
            selector: (row: Pet) => row.breed,
            sortable: true,
        },
        {
            name: 'Status',
            cell: (row: Pet) => (
                <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${row.status === 'available'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                        }`}
                >
                    {row.status}
                </span>
            ),
            sortable: true,
        },
        {
            name: 'Actions',
            cell: (row: Pet) => (
                <div className="flex space-x-2">
                    <button
                        onClick={() => handleEditPet(row)}
                        className="text-blue-600 hover:text-blue-900"
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => handleDeletePet(row._id)}
                        className="text-red-600 hover:text-red-900"
                    >
                        Delete
                    </button>
                </div>
            ),
            ignoreRowClick: true,
            allowOverflow: true,
            button: true,
        },
    ];

    // Removed initial loading check to allow DataTable to handle loading state/display effectively or keep it if desired
    // if (loading) return <div className="p-8 text-center">Loading...</div>;  

    return (
        <div className="container mx-auto p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Manage Pets</h1>
                <button
                    onClick={() => {
                        resetForm();
                        setShowForm(!showForm);
                    }}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                >
                    {showForm ? 'Cancel' : 'Add New Pet'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="mb-8 p-6 bg-white rounded-lg shadow-md border border-gray-200">
                    <h2 className="text-xl font-semibold mb-4">{editId ? 'Edit Pet' : 'Add New Pet'}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            placeholder="Pet Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="p-2 border rounded"
                            required
                        />
                        <input
                            placeholder="Species (Dog, Cat...)"
                            value={species}
                            onChange={(e) => setSpecies(e.target.value)}
                            className="p-2 border rounded"
                            required
                        />
                        <input
                            placeholder="Breed"
                            value={breed}
                            onChange={(e) => setBreed(e.target.value)}
                            className="p-2 border rounded"
                        />
                        <input
                            type="number"
                            placeholder="Age"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            className="p-2 border rounded"
                            required
                        />
                        <input
                            type="file"
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={handleFileChange}
                            className="p-2 border rounded"
                        />
                        <textarea
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="p-2 border rounded md:col-span-2"
                            rows={3}
                            required
                        />
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="p-2 border rounded"
                        >
                            <option value="available">Available</option>
                            <option value="pending">Pending</option>
                            <option value="adopted">Adopted</option>
                        </select>
                    </div>
                    <div className="mt-4 flex space-x-2">
                        <button
                            type="submit"
                            className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
                        >
                            {editId ? 'Update Pet' : 'Create Pet'}
                        </button>
                    </div>
                </form>
            )}

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <DataTable
                    columns={columns}
                    data={pets}
                    pagination
                    paginationServer
                    paginationTotalRows={totalRows}
                    onChangeRowsPerPage={handlePerRowsChange}
                    onChangePage={handlePageChange}
                    highlightOnHover
                    pointerOnHover
                    responsive
                    noDataComponent={<div className="p-4">No pets found</div>}
                />
            </div>
        </div>
    );
};

export default ManagePets;
