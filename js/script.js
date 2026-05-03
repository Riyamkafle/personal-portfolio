// Resume Upload and Download Functionality

// Toggle admin panel visibility with Ctrl+Shift+R
window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'R') {
        const adminPanel = document.getElementById('resumeAdminPanel');
        adminPanel.style.display = adminPanel.style.display === 'none' ? 'block' : 'none';
    }
});

// Save resume to localStorage
const saveResumeButton = document.getElementById('saveResume');
if (saveResumeButton) {
    saveResumeButton.addEventListener('click', () => {
        const fileInput = document.getElementById('resumeUpload');
        const file = fileInput.files[0];

        if (file && file.type === 'application/pdf') {
            const reader = new FileReader();
            reader.onload = () => {
                localStorage.setItem('resume_pdf', reader.result);
                document.getElementById('uploadSuccess').style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else {
            alert('Please upload a valid PDF file.');
        }
    });
}

// Download resume from localStorage
const downloadResumeButton = document.getElementById('downloadResume');
if (downloadResumeButton) {
    downloadResumeButton.addEventListener('click', () => {
        const resumeData = localStorage.getItem('resume_pdf');
        if (resumeData) {
            const link = document.createElement('a');
            link.href = resumeData;
            link.download = 'Riyam_Kafle_Resume.pdf';
            link.click();
        } else {
            alert('Resume not yet uploaded. Check back soon!');
        }
    });
}