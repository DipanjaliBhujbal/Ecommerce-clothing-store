import React, { useState, useEffect } from 'react';
import './BulkProductUpload.css';

const BulkProductUpload = ({ onUpload, onUploadComplete, loading = false }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState('idle');
  const [uploadError, setUploadError] = useState(null);
  const [previewData, setPreviewData] = useState(null);
  const [validationErrors, setValidationErrors] = useState([]);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setUploadStatus('selected');
      setUploadError(null);
      setValidationErrors([]);
      
      // Validate file
      const errors = validateFile(file);
      if (errors.length > 0) {
        setValidationErrors(errors);
        setUploadStatus('error');
        setSelectedFile(null);
        return;
      }
      
      // Preview CSV data
      previewCSVFile(file);
    }
  };

  const validateFile = (file) => {
    const errors = [];
    
    // Check file type
    const allowedTypes = ['text/csv', 'application/vnd.ms-excel'];
    if (!allowedTypes.includes(file.type)) {
      errors.push('Please select a CSV or Excel file');
    }
    
    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      errors.push('File size must be less than 10MB');
    }
    
    // Check file name
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith('.csv') && !fileName.endsWith('.xlsx') && !fileName.endsWith('.xls')) {
      errors.push('File must be a CSV or Excel file');
    }
    
    return errors;
  };

  const previewCSVFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split('\n');
      
      if (lines.length < 2) {
        setValidationErrors(['File appears to be empty or invalid']);
        return;
      }
      
      const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ""));
      const dataRows = lines.slice(1).map(line => 
        line.split(',').map(cell => cell.trim().replace(/"/g, ""))
      );
      
      const preview = {
        headers,
        rows: dataRows.slice(0, 5), // Show first 5 rows for preview
        totalRows: dataRows.length,
        estimatedTotal: dataRows.length * 1000 // Rough estimation
      };
      
      setPreviewData(preview);
    };
    
    reader.onerror = () => {
      setValidationErrors(['Failed to read file']);
      setUploadStatus('error');
    };
    
    reader.readAsText(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setUploadError('Please select a file to upload');
      return;
    }
    
    setUploadStatus('uploading');
    setUploadProgress(0);
    setUploadError(null);
    
    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      
      // In a real implementation, you'd send this to your backend API
      // For now, we'll simulate the upload process
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const newProgress = Math.min(prev + 10, 100);
          return newProgress;
        });
      }, 200);
      
      // Simulate upload completion
      setTimeout(() => {
        clearInterval(interval);
        setUploadProgress(100);
        setUploadStatus('completed');
        
        // Call the onUploadComplete callback
        if (onUploadComplete) {
          onUploadComplete({
            fileName: selectedFile.name,
            fileSize: selectedFile.size,
            uploadDate: new Date().toISOString(),
            status: 'success'
          });
        }
      }, 3000);
      
      // In a real implementation, you'd send the formData to your API
      // const response = await fetch('/api/inventory/products/bulk-upload', {
      //   method: 'POST',
      //   body: formData
      // });
      
      // For now, we'll just simulate the upload
      console.log('Uploading file:', selectedFile.name);
      
    } catch (error) {
      setUploadError('Upload failed. Please try again.');
      setUploadStatus('error');
    }
  };

  const resetUpload = () => {
    setSelectedFile(null);
    setUploadProgress(0);
    setUploadStatus('idle');
    setUploadError(null);
    setValidationErrors([]);
    setPreviewData(null);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' ' + sizes[i];
  };

  const getUploadStatusIcon = () => {
    switch (uploadStatus) {
      case 'idle':
        return '📁';
      case 'selected':
        return '📋';
      case 'uploading':
        return '⏳️';
      case 'completed':
        return '✅';
      case 'error':
        return '❌';
      default:
        return '📋';
    }
  };

  const getUploadStatusText = () => {
    switch (uploadStatus) {
      case 'idle':
        return 'Select a file to upload';
      case 'selected':
        return 'File selected';
      case 'uploading':
        `Uploading... ${uploadProgress}%`;
      case 'completed':
        return 'Upload completed successfully!';
      case 'error':
        return uploadError || 'Upload failed. Please try again.';
      default:
        return 'Ready to upload';
    }
  };

  return (
    <div className="bulk-product-upload">
      <div className="upload-header">
        <h3>📤 Bulk Product Upload</h3>
        <p className="upload-description">
          Upload products in bulk using CSV or Excel files. 
          Supports up to 10MB files with validation and preview.
        </p>
      </div>

      {/* File Selection */}
      <div className="file-selection">
        <div className="file-upload-area">
          <input
            type="file"
            accept=".csv,.xlsx,.xls"
            onChange={handleFileSelect}
            className="file-input"
            disabled={loading}
          />
          <div className="file-upload-content">
            <div className="upload-icon">
              {getUploadStatusIcon()}
            </div>
            <div className="upload-text">
              {getUploadStatusText()}
            </div>
          </div>
        </div>
      </div>

      {/* Validation Errors */}
      {validationErrors.length > 0 && (
        <div className="validation-errors">
          <h4>Validation Errors:</h4>
          <ul>
            {validationErrors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Preview */}
      {previewData && (
        <div className="preview-section">
          <h4>Preview</h4>
          <div className="preview-table">
            <table className="preview-table">
              <thead>
                <tr>
                  {previewData.headers.map((header, index) => (
                    <th key={index}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewData.rows.map((row, index) => (
                  <tr key={index}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="preview-info">
              <p>
                Showing {previewData.rows.length} of {previewData.totalRows} rows
                {previewData.estimatedTotal > previewData.rows.length && 
                  `(and ${previewData.estimatedTotal} more rows)`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Upload Progress */}
      {uploadStatus === 'uploading' && (
        <div className="upload-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
          <div className="progress-text">
            {uploadProgress}% Complete
          </div>
        </div>
      )}

      {/* Upload Actions */}
      <div className="upload-actions">
        <button
          className="upload-button primary"
          onClick={handleUpload}
          disabled={!selectedFile || loading || uploadStatus === 'uploading'}
        >
          {loading ? (
            <>
              <span className="loading-spinner"></span>
              Uploading...
            </>
          ) : (
            <>
              <span className="upload-icon">📤</span>
              Upload Products
            </>
          )}
        </button>
        
        <button
          className="reset-button"
          onClick={resetUpload}
          disabled={loading}
        >
          <span className="reset-icon">🔄</span>
          Reset
        </button>
      </div>

      {/* File Info */}
      {selectedFile && (
        <div className="file-info">
          <h4>Selected File</h4>
          <div className="file-details">
            <div className="file-detail">
              <span className="detail-label">Name:</span>
              <span className="detail-value">{selectedFile.name}</span>
            </div>
            <div className="file-detail">
              <span className="detail-label">Size:</span>
              <span className="detail-value">{formatFileSize(selectedFile.size)}</span>
            </div>
            <div className="file-detail">
              <span className="detail-label">Type:</span>
              <span className="detail-value">{selectedFile.type}</span>
            </div>
            <div className="file-detail">
              <span className="detail-label">Modified:</span>
              <span className="detail-value">
                {selectedFile.lastModifiedDate ? new Date(selectedFile.lastModifiedDate).toLocaleString() : 'Never'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkProductUpload;
