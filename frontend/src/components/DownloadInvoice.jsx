import React, { useState, useEffect } from 'react';
import './DownloadInvoice.css';

const DownloadInvoice = ({ orderId, orderNumber, buttonStyle = 'primary', showPreview = false }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState('standard');
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [emailModal, setEmailModal] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const [emailLoading, setEmailLoading] = useState(false);

  useEffect(() => {
    fetchInvoiceTemplates();
  }, []);

  const fetchInvoiceTemplates = async () => {
    try {
      // Templates would typically come from API
      const availableTemplates = [
        { id: 'standard', name: 'Standard Invoice', description: 'Basic invoice layout' },
        { id: 'detailed', name: 'Detailed Invoice', description: 'Comprehensive invoice with all details' },
        { id: 'simple', name: 'Simple Invoice', description: 'Clean, minimal design' },
        { id: 'gst', name: 'GST Invoice', description: 'GST-compliant invoice format' }
      ];
      setTemplates(availableTemplates);
    } catch (err) {
      console.error('Failed to fetch templates:', err);
    }
  };

  const downloadInvoice = async (template = selectedTemplate) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/orders/${orderId}/invoice?template=${template}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/pdf'
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to download invoice');
      }
      
      // Create blob from response
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      // Create download link
      const link = document.createElement('a');
      link.href = url;
      link.download = `invoice_${orderNumber || orderId}_${template}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up
      window.URL.revokeObjectURL(url);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const previewInvoice = async (template = selectedTemplate) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/orders/${orderId}/invoice?template=${template}`, {
        method: 'GET',
        headers: {
          'Accept': 'application/pdf'
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate invoice preview');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      setPreviewUrl(url);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const emailInvoice = async () => {
    try {
      setEmailLoading(true);
      setError(null);
      
      const response = await fetch(`/api/orders/${orderId}/invoice/email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: emailAddress,
          template: selectedTemplate
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to email invoice');
      }
      
      const data = await response.json();
      
      // Show success message
      alert(`Invoice has been emailed to ${emailAddress}`);
      setEmailModal(false);
      setEmailAddress('');
      
    } catch (err) {
      setError(err.message);
    } finally {
      setEmailLoading(false);
    }
  };

  const getButtonClass = () => {
    const baseClass = 'download-invoice-button';
    const styleClass = buttonStyle === 'secondary' ? 'secondary' : 'primary';
    return `${baseClass} ${styleClass}`;
  };

  const getButtonText = () => {
    if (loading) return 'Generating...';
    if (buttonStyle === 'icon') return '📄';
    return 'Download Invoice';
  };

  return (
    <div className="download-invoice">
      <button
        className={getButtonClass()}
        onClick={() => {
          if (showPreview) {
            setShowTemplateSelector(true);
          } else {
            downloadInvoice();
          }
        }}
        disabled={loading}
      >
        {loading && <span className="loading-spinner"></span>}
        {getButtonText()}
      </button>

      {error && (
        <div className="invoice-error">
          <span className="error-icon">⚠️</span>
          <span className="error-message">{error}</span>
          <button 
            className="error-retry"
            onClick={() => setError(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Template Selector Modal */}
      {showTemplateSelector && (
        <div className="invoice-modal-overlay">
          <div className="invoice-modal">
            <div className="modal-header">
              <h3>Choose Invoice Template</h3>
              <button 
                className="modal-close"
                onClick={() => setShowTemplateSelector(false)}
              >
                ×
              </button>
            </div>
            
            <div className="template-grid">
              {templates.map(template => (
                <div
                  key={template.id}
                  className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <div className="template-preview">
                    <div className="preview-icon">📄</div>
                  </div>
                  <div className="template-info">
                    <h4>{template.name}</h4>
                    <p>{template.description}</p>
                  </div>
                  {selectedTemplate === template.id && (
                    <div className="template-selected">✓</div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="modal-actions">
              <div className="action-buttons">
                <button
                  className="btn-secondary"
                  onClick={() => previewInvoice()}
                  disabled={loading}
                >
                  {loading ? 'Generating...' : 'Preview'}
                </button>
                <button
                  className="btn-primary"
                  onClick={() => {
                    downloadInvoice();
                    setShowTemplateSelector(false);
                  }}
                  disabled={loading}
                >
                  {loading ? 'Downloading...' : 'Download'}
                </button>
              </div>
              
              <div className="additional-actions">
                <button
                  className="btn-email"
                  onClick={() => setEmailModal(true)}
                >
                  📧 Email Invoice
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewUrl && (
        <div className="invoice-modal-overlay">
          <div className="invoice-modal preview-modal">
            <div className="modal-header">
              <h3>Invoice Preview</h3>
              <div className="preview-actions">
                <button
                  className="btn-primary"
                  onClick={() => downloadInvoice()}
                  disabled={loading}
                >
                  {loading ? 'Downloading...' : 'Download'}
                </button>
                <button 
                  className="modal-close"
                  onClick={() => {
                    setPreviewUrl(null);
                    window.URL.revokeObjectURL(previewUrl);
                  }}
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="preview-container">
              <iframe
                src={previewUrl}
                className="invoice-preview-frame"
                title="Invoice Preview"
              />
            </div>
          </div>
        </div>
      )}

      {/* Email Modal */}
      {emailModal && (
        <div className="invoice-modal-overlay">
          <div className="invoice-modal email-modal">
            <div className="modal-header">
              <h3>Email Invoice</h3>
              <button 
                className="modal-close"
                onClick={() => setEmailModal(false)}
              >
                ×
              </button>
            </div>
            
            <div className="email-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  placeholder="Enter email address"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Template</label>
                <div className="selected-template">
                  {templates.find(t => t.id === selectedTemplate)?.name || 'Standard Invoice'}
                </div>
              </div>
            </div>
            
            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={() => setEmailModal(false)}
                disabled={emailLoading}
              >
                Cancel
              </button>
              <button
                className="btn-primary"
                onClick={emailInvoice}
                disabled={emailLoading || !emailAddress}
              >
                {emailLoading ? 'Sending...' : 'Send Email'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DownloadInvoice;
