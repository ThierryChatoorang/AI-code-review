// DOM Elements
const uploadForm = document.getElementById('uploadForm');
const fileInput = document.getElementById('codeFile');
const uploadLabel = document.querySelector('.file-upload-label');
const uploadText = document.querySelector('.upload-text');
const submitBtn = document.getElementById('submitBtn');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');

// File upload feedback
fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        const fileName = e.target.files[0].name;
        uploadText.textContent = `Geselecteerd: ${fileName}`;
        uploadLabel.style.background = '#d1fae5';
        uploadLabel.style.borderColor = '#10b981';
    }
});

// Drag and drop
uploadLabel.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadLabel.style.background = '#e0e7ff';
    uploadLabel.style.borderColor = '#4f46e5';
});

uploadLabel.addEventListener('dragleave', () => {
    uploadLabel.style.background = '#f3f4f6';
    uploadLabel.style.borderColor = '#6366f1';
});

uploadLabel.addEventListener('drop', (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    
    if (files.length > 0) {
        fileInput.files = files;
        const fileName = files[0].name;
        uploadText.textContent = `Geselecteerd: ${fileName}`;
        uploadLabel.style.background = '#d1fae5';
        uploadLabel.style.borderColor = '#10b981';
    }
});

// Form submission
uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Reset state
    errorDiv.style.display = 'none';
    errorDiv.textContent = '';
    
    // Validate file
    if (!fileInput.files || fileInput.files.length === 0) {
        showError('Selecteer eerst een bestand!');
        return;
    }
    
    // Show loading
    loadingDiv.style.display = 'block';
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').textContent = 'Bezig met analyseren...';
    
    try {
        // Prepare form data
        const formData = new FormData();
        formData.append('codefile', fileInput.files[0]);
        
        const languageSelect = document.getElementById('language');
        if (languageSelect.value) {
            formData.append('language', languageSelect.value);
        }
        
        // Send to server
        const response = await fetch('/api/analyze', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Er is iets misgegaan bij de analyse');
        }
        
        if (data.success) {
            // Redirect to results page
            window.location.href = `/api/report/${data.reportId}`;
        } else {
            throw new Error(data.error || 'Analyse mislukt');
        }
        
    } catch (error) {
        console.error('Error:', error);
        showError(error.message);
        loadingDiv.style.display = 'none';
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').textContent = 'Analyseer Code';
    }
});

// Error handler
function showError(message) {
    errorDiv.textContent = '❌ ' + message;
    errorDiv.style.display = 'block';
    
    // Scroll to error
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// File size check
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const fileSize = file.size / 1024 / 1024; // in MB
        
        if (fileSize > 5) {
            showError('Bestand is te groot! Maximaal 5MB toegestaan.');
            fileInput.value = '';
            uploadText.textContent = 'Klik om code bestand te selecteren';
            uploadLabel.style.background = '#f3f4f6';
            uploadLabel.style.borderColor = '#6366f1';
        }
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to submit
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        if (!submitBtn.disabled) {
            uploadForm.dispatchEvent(new Event('submit'));
        }
    }
});