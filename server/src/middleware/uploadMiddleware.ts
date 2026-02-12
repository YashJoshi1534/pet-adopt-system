import multer from 'multer';
import path from 'path';
import { v2 as cloudinary } from 'cloudinary';
import { Request } from 'express';

// Custom Storage Engine to stream directly to Cloudinary
class CloudinaryStorage {
    _handleFile(req: Request, file: Express.Multer.File, cb: (error: any, info?: any) => void) {
        const uploadStream = cloudinary.uploader.upload_stream(
            { folder: 'pets' },
            (error, result) => {
                if (error) {
                    return cb(error);
                }
                // Attach the Cloudinary URL to the file object
                cb(null, {
                    path: result?.secure_url,
                    filename: result?.public_id,
                    size: result?.bytes
                });
            }
        );
        file.stream.pipe(uploadStream);
    }

    _removeFile(req: Request, file: Express.Multer.File, cb: (error: Error | null) => void) {
        // Optional: Implement deletion if needed, or just callback
        cb(null);
    }
}

const storage = new CloudinaryStorage();

const fileFilter = (req: any, file: any, cb: any) => {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb('Error: Images Only!');
    }
};

const upload = multer({
    storage,
    fileFilter,
});

export default upload;
