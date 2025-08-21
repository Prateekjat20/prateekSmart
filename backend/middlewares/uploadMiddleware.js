    const multer = require('multer');
    const { storage } = require('../config/cloudinary');

    // Sirf 4 images upload karne ki anumati
    const upload = multer({ storage }).array('images', 4);

    module.exports = upload;
    