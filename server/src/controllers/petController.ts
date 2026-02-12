import { Request, Response } from 'express';
import Pet from '../models/Pet';
import { ApiResponse } from '../utils/apiResponse';
import { paginate } from '../utils/pagination';
import { v2 as cloudinary } from 'cloudinary';

// Initialize Cloudinary
// connectCloudinary();



// @desc    Get all pets (with filters and pagination)
// @route   GET /api/pets
// @access  Public
export const getPets = async (req: Request, res: Response) => {
    const page = Number(req.query?.page) || 1;
    const limit = Number(req.query?.limit) || 10;

    const keyword = req.query?.keyword
        ? {
            name: {
                $regex: req.query.keyword,
                $options: 'i',
            },
        }
        : {};

    const species = req.query.species ? { species: req.query.species } : {};
    const breed = req.query.breed ? { breed: req.query.breed } : {};

    const query = { ...keyword, ...species, ...breed };

    try {
        const result = await paginate(Pet, query, page, limit);
        return ApiResponse.success(res, 'Pets retrieved successfully', result);
    } catch (error) {
        return ApiResponse.error(res, 'Error fetching pets', 500);
    }
};

// @desc    Get single pet
// @route   GET /api/pets/:id
// @access  Public
export const getPetById = async (req: Request, res: Response) => {
    try {
        const pet = await Pet.findById(req.params.id);
        if (pet) {
            return ApiResponse.success(res, 'Pet found', pet);
        } else {
            return ApiResponse.error(res, 'Pet not found', 404);
        }
    } catch (error) {
        return ApiResponse.error(res, 'Invalid Pet ID', 404);
    }
};

// @desc    Create a pet
// @route   POST /api/pets
// @access  Private/Admin
// @desc    Create a pet
// @route   POST /api/pets
// @access  Private/Admin
export const createPet = async (req: Request, res: Response) => {
    const { name, species, breed, age, description, status } = req.body;
    let imageUrl = req.body.imageUrl;

    // File is already uploaded to Cloudinary by middleware
    if (req.file) {
        imageUrl = req.file?.path;
    }

    try {
        const pet = new Pet({
            name,
            species,
            breed,
            age,
            description,
            imageUrl,
            status,
        });

        const createdPet = await pet.save();
        return ApiResponse.success(res, 'Pet created successfully', createdPet, 201);
    } catch (error) {
        console.error('Error creating pet:', error);
        return ApiResponse.error(res, 'Error creating pet', 500);
    }
};

// @desc    Update a pet
// @route   PUT /api/pets/:id
// @access  Private/Admin
export const updatePet = async (req: Request, res: Response) => {
    const { name, species, breed, age, description, status } = req.body;
    let imageUrl = req.body.imageUrl;

    try {
        const pet = await Pet.findById(req.params.id);

        if (pet) {
            // File is already uploaded to Cloudinary by middleware
            if (req.file) {
                imageUrl = req.file.path;
            }

            pet.name = name || pet.name;
            pet.species = species || pet.species;
            pet.breed = breed || pet.breed;
            pet.age = age || pet.age;
            pet.description = description || pet.description;
            pet.imageUrl = imageUrl || pet.imageUrl;
            pet.status = status || pet.status;

            const updatedPet = await pet.save();
            return ApiResponse.success(res, 'Pet updated successfully', updatedPet);
        } else {
            return ApiResponse.error(res, 'Pet not found', 404);
        }
    } catch (error) {
        return ApiResponse.error(res, 'Error updating pet', 500);
    }
};

// @desc    Delete a pet
// @route   DELETE /api/pets/:id
// @access  Private/Admin
export const deletePet = async (req: Request, res: Response) => {
    try {
        const pet = await Pet.findById(req.params.id);

        if (pet) {
            await pet.deleteOne();
            return ApiResponse.success(res, 'Pet removed');
        } else {
            return ApiResponse.error(res, 'Pet not found', 404);
        }
    } catch (error) {
        return ApiResponse.error(res, 'Error deleting pet', 500);
    }
};
// @desc    Get pet filters (species and breeds)
// @route   GET /api/pets/filters
// @access  Public
export const getPetFilters = async (req: Request, res: Response) => {
    try {
        const species = await Pet.distinct('species');
        const breeds = await Pet.distinct('breed');
        return ApiResponse.success(res, 'Filters retrieved', { species, breeds });
    } catch (error) {
        return ApiResponse.error(res, 'Error fetching filters', 500);
    }
};
