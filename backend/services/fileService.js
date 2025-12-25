const fs = require('fs').promises;
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const path = require('path');

const parseFile = async (file) => {
    const filePath = file.path;
    const ext = path.extname(file.originalname).toLowerCase();

    try {
        switch (ext) {
            case '.txt':
                return await fs.readFile(filePath, 'utf8');
            case '.pdf':
                const dataBuffer = await fs.readFile(filePath);
                const data = await pdf(dataBuffer);
                return data.text;
            case '.docx':
                const result = await mammoth.extractRawText({ path: filePath });
                return result.value; // The raw text
            default:
                throw new Error('Unsupported file type');
        }
    } finally {
        // Clean up: delete the uploaded file after processing
        await fs.unlink(filePath);
    }
};

module.exports = {
    parseFile,
};