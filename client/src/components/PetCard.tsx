import React from 'react';
import { Link } from 'react-router-dom';
import type { Pet } from '../types';

interface PetCardProps {
    pet: Pet;
}

const PetCard: React.FC<PetCardProps> = ({ pet }) => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <img
                src={pet.imageUrl || 'https://placehold.co/400x300?text=No+Image'}
                alt={pet.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://placehold.co/400x300?text=No+Image';
                }}
            />
            <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{pet.name}</h3>
                    <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
                        {pet.species}
                    </span>
                </div>
                <p className="text-gray-600 mb-4">
                    {pet.breed} • {pet.age} years old
                </p>
                <Link
                    to={`/pets/${pet._id}`}
                    className="block w-full text-center bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition"

                >
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default PetCard;
