import api from './api';

export const runAutomation = () => api.post('/automation/run');

export const uploadPdf = (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/automation/upload-pdf', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};
