import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

interface Pet {
    _id: string;
    name: string;
    species: string;
    breed: string;
    age: number;
    description: string;
    imageUrl?: string;
    status: 'available' | 'adopted' | 'pending';
}

const PetDetails = () => {
    const { id } = useParams<{ id: string }>();
    const [pet, setPet] = useState<Pet | null>(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [applicationStatus, setApplicationStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');

    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPet = async () => {
            try {
                const { data } = await api.get(`/pets/${id}`);
                setPet(data.data);
            } catch (error) {
                console.error(error);
            }
            setLoading(false);
        };
        fetchPet();
    }, [id]);

    const handleApply = async (e: React.FormEvent) => {
        e.preventDefault();
        setApplicationStatus('idle');
        setErrorMsg('');

        if (!user) {
            navigate('/login');
            return;
        }

        try {
            await api.post('/applications', {
                petId: id,
                message,
            });
            setApplicationStatus('success');
            setMessage('');
            toast.success('Application submitted successfully!');
        } catch (err: any) {
            setApplicationStatus('error');
            const error = err.response?.data?.message || 'Application failed';
            setErrorMsg(error);
            toast.error(error);
        }
    };

    if (loading) return null; // content covered by global loader
    if (!pet) return <div className="text-center mt-8">Pet not found</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden md:flex">
                <div className="md:w-1/2">
                    <img
                        src={pet.imageUrl || 'https://via.placeholder.com/600x400?text=No+Image'}
                        alt={pet.name}
                        className="w-full h-96 object-cover"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://via.placeholder.com/600x400?text=No+Image';
                        }}
                    />
                </div>
                <div className="md:w-1/2 p-8">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-4xl font-bold text-gray-800">{pet.name}</h1>
                        <span
                            className={`px-4 py-1 rounded-full text-sm font-semibold ${pet.status === 'available'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                                }`}
                        >
                            {pet.status.charAt(0).toUpperCase() + pet.status.slice(1)}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <span className="text-gray-500 block">Species</span>
                            <span className="text-lg font-medium">{pet.species}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block">Breed</span>
                            <span className="text-lg font-medium">{pet.breed}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 block">Age</span>
                            <span className="text-lg font-medium">{pet.age} years</span>
                        </div>
                    </div>

                    <p className="text-gray-700 leading-relaxed mb-8">{pet.description}</p>

                    {pet.status === 'available' ? (
                        user ? (
                            user.role === 'admin' ? (
                                <div className="bg-yellow-50 p-6 rounded-lg text-center border border-yellow-200">
                                    <p className="text-yellow-800 font-medium">Admins cannot submit adoption applications.</p>
                                </div>
                            ) : (
                                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                                    <h3 className="text-lg font-semibold mb-4">Adopt {pet.name}</h3>
                                    {applicationStatus === 'success' ? (
                                        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                                            Application submitted successfully! Check your dashboard for updates.
                                        </div>
                                    ) : (
                                        <form onSubmit={handleApply}>
                                            {applicationStatus === 'error' && (
                                                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4 text-sm">
                                                    {errorMsg}
                                                </div>
                                            )}
                                            <div className="mb-4">
                                                <label className="block text-gray-700 text-sm font-bold mb-2">
                                                    Why do you want to adopt {pet.name}?
                                                </label>
                                                <textarea
                                                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-indigo-500"
                                                    rows={4}
                                                    value={message}
                                                    onChange={(e) => setMessage(e.target.value)}
                                                    required
                                                    placeholder="Tell us about your home and experience with pets..."
                                                />
                                            </div>
                                            <button
                                                type="submit"
                                                className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition"
                                            >
                                                Submit Application
                                            </button>
                                        </form>
                                    )}
                                </div>
                            )
                        ) : (
                            <div className="bg-blue-50 p-6 rounded-lg text-center">
                                <p className="text-blue-800 mb-4">Please log in to apply for adoption.</p>
                                <Link
                                    to="/login"
                                    className="inline-block bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition"
                                >
                                    Login to Apply
                                </Link>
                            </div>
                        )
                    ) : (
                        <div className="bg-gray-100 p-6 rounded-lg text-center text-gray-500">
                            This pet is currently {pet.status} and not available for adoption.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PetDetails;
