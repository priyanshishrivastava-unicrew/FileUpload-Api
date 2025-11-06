const File = require('../models/fileModel');

const uploadFile = async (req, res) => {
    try {
        const file = new File({
            filename: req.file.originalname,
            filepath: req.file.path,
            mimetype: req.file.mimetype,
            size: req.file.size
        });

        await file.save();
        res.status(200).json({ message: 'File uploaded successfully', file });
    } catch (error) {
        res.status(500).json({ message: 'File upload failed', error });
    }
};

module.exports = { uploadFile };
