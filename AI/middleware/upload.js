const multer = require('multer');
const path = require('path');

// Storage configuratie
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

// File filter voor alleen code bestanden
const fileFilter = (req, file, cb) => {
  const allowedExtensions = [
    '.js', '.jsx', '.ts', '.tsx',
    '.py', '.java', '.cpp', '.c', 
    '.cs', '.php', '.rb', '.go'
  ];
  
  const ext = path.extname(file.originalname).toLowerCase();
  
  if (allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Alleen code bestanden zijn toegestaan! Toegestane formaten: ' + allowedExtensions.join(', ')), false);
  }
};

// Upload configuratie
const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: { 
    fileSize: 5 * 1024 * 1024 // 5MB limiet
  }
});

module.exports = upload;