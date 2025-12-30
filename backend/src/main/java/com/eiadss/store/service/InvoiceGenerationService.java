package com.eiadss.store.service;

import com.eiadss.store.entity.Order;
import com.eiadss.store.entity.OrderItem;
import com.eiadss.store.entity.Payment;
import com.eiadss.store.entity.User;
import com.eiadss.store.dao.OrderRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

@Service
@Transactional
public class InvoiceGenerationService {

    @Autowired
    private OrderRepo orderRepo;

    // Invoice Generation Methods
    
    /**
     * Generate invoice for order
     */
    public byte[] generateInvoice(Long orderId) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        try {
            // Generate invoice PDF
            byte[] pdfBytes = generateInvoicePdf(order);
            
            // Store invoice generation record (optional)
            recordInvoiceGeneration(order);
            
            return pdfBytes;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate invoice: " + e.getMessage(), e);
        }
    }

    /**
     * Generate invoice with custom template
     */
    public byte[] generateInvoice(Long orderId, String templateType) {
        Order order = orderRepo.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderId));
        
        try {
            switch (templateType.toLowerCase()) {
                case "standard":
                    return generateStandardInvoice(order);
                case "detailed":
                    return generateDetailedInvoice(order);
                case "simple":
                    return generateSimpleInvoice(order);
                case "gst":
                    return generateGSTInvoice(order);
                default:
                    return generateStandardInvoice(order);
            }
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate invoice with template " + templateType + ": " + e.getMessage(), e);
        }
    }

    /**
     * Generate multiple invoices for batch processing
     */
    public Map<Long, byte[]> generateInvoicesBatch(Long[] orderIds) {
        Map<Long, byte[]> invoices = new HashMap<>();
        
        for (Long orderId : orderIds) {
            try {
                byte[] invoice = generateInvoice(orderId);
                invoices.put(orderId, invoice);
            } catch (Exception e) {
                System.err.println("Failed to generate invoice for order " + orderId + ": " + e.getMessage());
                // Continue with other orders
            }
        }
        
        return invoices;
    }

    // Invoice Template Methods
    
    private byte[] generateStandardInvoice(Order order) throws IOException {
        Map<String, Object> invoiceData = prepareInvoiceData(order, "standard");
        return createPdfFromTemplate("standard_invoice.html", invoiceData);
    }

    private byte[] generateDetailedInvoice(Order order) throws IOException {
        Map<String, Object> invoiceData = prepareInvoiceData(order, "detailed");
        return createPdfFromTemplate("detailed_invoice.html", invoiceData);
    }

    private byte[] generateSimpleInvoice(Order order) throws IOException {
        Map<String, Object> invoiceData = prepareInvoiceData(order, "simple");
        return createPdfFromTemplate("simple_invoice.html", invoiceData);
    }

    private byte[] generateGSTInvoice(Order order) throws IOException {
        Map<String, Object> invoiceData = prepareInvoiceData(order, "gst");
        return createPdfFromTemplate("gst_invoice.html", invoiceData);
    }

    // Invoice Data Preparation
    
    private Map<String, Object> prepareInvoiceData(Order order, String templateType) {
        Map<String, Object> data = new HashMap<>();
        
        // Order Information
        data.put("orderNumber", order.getOrderNumber());
        data.put("orderDate", order.getCreatedAt().format(DateTimeFormatter.ofPattern("dd MMM yyyy")));
        data.put("orderTime", order.getCreatedAt().format(DateTimeFormatter.ofPattern("hh:mm a")));
        data.put("invoiceNumber", "INV-" + order.getOrderNumber().substring(4));
        data.put("invoiceDate", LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd MMM yyyy")));
        
        // Customer Information
        User customer = order.getUser();
        data.put("customerName", customer.getUserName());
        data.put("customerEmail", customer.getEmail());
        data.put("customerPhone", customer.getPhone());
        
        // For guest orders
        if (order.getIsGuestOrder()) {
            data.put("customerName", "Guest Customer");
            data.put("customerEmail", order.getGuestEmail());
            data.put("customerPhone", order.getGuestPhone());
        }
        
        // Shipping Address
        if (order.getShippingAddress() != null) {
            data.put("shippingAddress", formatAddress(order.getShippingAddress()));
        } else {
            data.put("shippingAddress", order.getShippingAddress());
        }
        
        // Billing Address (same as shipping for now)
        data.put("billingAddress", data.get("shippingAddress"));
        
        // Order Items
        data.put("items", prepareOrderItems(order.getItems()));
        
        // Order Totals
        data.put("subtotal", order.getSubtotal());
        data.put("taxAmount", order.getTaxAmount());
        data.put("taxRate", order.getTaxRate() * 100);
        data.put("shippingAmount", order.getShippingAmount());
        data.put("discountAmount", order.getDiscountAmount());
        data.put("couponCode", order.getCouponCode());
        data.put("totalAmount", order.getTotalAmount());
        data.put("currency", order.getCurrency());
        
        // Payment Information
        if (order.getPayment() != null) {
            Payment payment = order.getPayment();
            data.put("paymentMethod", getPaymentMethodDescription(payment.getMethod()));
            data.put("paymentStatus", payment.getStatus().toString());
            data.put("transactionId", payment.getTransactionId());
            data.put("paymentDate", payment.getCompletedAt() != null ? 
                payment.getCompletedAt().format(DateTimeFormatter.ofPattern("dd MMM yyyy")) : "Pending");
        }
        
        // Company Information
        data.put("companyName", "E-Commerce Clothing Store");
        data.put("companyAddress", "123 Fashion Street, Style City, SC 12345");
        data.put("companyPhone", "+1 (555) 123-4567");
        data.put("companyEmail", "support@ecommercestore.com");
        data.put("companyWebsite", "www.ecommercestore.com");
        data.put("companyTaxId", "TAX123456789");
        
        // GST/VAT Information (for GST invoice)
        if ("gst".equals(templateType)) {
            data.put("gstNumber", "GST1234567890");
            data.put("panNumber", "PAN1234567");
            data.put("placeOfSupply", "Style City");
            data.put("reverseCharge", "No");
            data.put("hsnSacCode", "6201");
        }
        
        // Additional fields for different templates
        switch (templateType) {
            case "detailed":
                data.put("orderStatus", order.getStatus().toString());
                data.put("fulfillmentStatus", order.getFulfillmentStatus().toString());
                data.put("trackingNumber", order.getTrackingNumber());
                data.put("courierName", order.getCourierName());
                data.put("estimatedDelivery", order.getEstimatedDelivery() != null ? 
                    order.getEstimatedDelivery().format(DateTimeFormatter.ofPattern("dd MMM yyyy")) : "TBD");
                break;
                
            case "gst":
                // GST specific calculations
                data.put("cgstAmount", order.getTaxAmount() / 2);
                data.put("sgstAmount", order.getTaxAmount() / 2);
                data.put("igstAmount", 0.0); // For intra-state, IGST is 0
                break;
        }
        
        return data;
    }

    private Map<String, Object> prepareOrderItems(java.util.List<OrderItem> items) {
        Map<String, Object> itemsData = new HashMap<>();
        
        java.util.List<Map<String, Object>> itemList = new java.util.ArrayList<>();
        
        for (OrderItem item : items) {
            Map<String, Object> itemData = new HashMap<>();
            itemData.put("productName", item.getProductName());
            itemData.put("variant", item.getProductVariant().getSize() + " - " + item.getProductVariant().getColor());
            itemData.put("sku", item.getProductVariant().getSku());
            itemData.put("quantity", item.getQuantity());
            itemData.put("unitPrice", item.getUnitPrice());
            itemData.put("totalPrice", item.getTotalPrice());
            
            // GST specific fields
            if (item.getProductVariant().getProduct() != null) {
                itemData.put("hsnCode", "6201"); // Default HSN code for clothing
                itemData.put("gstRate", 18.0); // Default GST rate
            }
            
            itemList.add(itemData);
        }
        
        itemsData.put("list", itemList);
        itemsData.put("count", items.size());
        
        return itemsData;
    }

    // PDF Generation Methods
    
    private byte[] generateInvoicePdf(Order order) throws IOException {
        Map<String, Object> invoiceData = prepareInvoiceData(order, "standard");
        return createPdfFromTemplate("invoice_template.html", invoiceData);
    }

    private byte[] createPdfFromTemplate(String templateName, Map<String, Object> data) throws IOException {
        // This would typically use a PDF generation library like iText, Flying Saucer, or PDFBox
        // For now, we'll create a simple text-based invoice
        
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
        
        try {
            // Generate HTML content
            String htmlContent = generateHtmlInvoice(data);
            
            // Convert HTML to PDF (implementation would use a library like Flying Saucer)
            byte[] pdfBytes = convertHtmlToPdf(htmlContent);
            
            return pdfBytes;
            
        } finally {
            outputStream.close();
        }
    }

    private String generateHtmlInvoice(Map<String, Object> data) {
        StringBuilder html = new StringBuilder();
        
        html.append("<!DOCTYPE html><html><head>");
        html.append("<title>Invoice #").append(data.get("invoiceNumber")).append("</title>");
        html.append("<style>");
        html.append("body { font-family: Arial, sans-serif; margin: 20px; }");
        html.append(".header { text-align: center; margin-bottom: 30px; }");
        html.append(".company-info { margin-bottom: 20px; }");
        html.append(".customer-info { margin-bottom: 20px; }");
        html.append(".items-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }");
        html.append(".items-table th, .items-table td { border: 1px solid #ddd; padding: 8px; text-align: left; }");
        html.append(".items-table th { background-color: #f2f2f2; }");
        html.append(".totals { text-align: right; margin-bottom: 20px; }");
        html.append(".footer { margin-top: 50px; text-align: center; font-size: 12px; color: #666; }");
        html.append("</style></head><body>");
        
        // Header
        html.append("<div class='header'>");
        html.append("<h1>INVOICE</h1>");
        html.append("<h2>#").append(data.get("invoiceNumber")).append("</h2>");
        html.append("<p>Date: ").append(data.get("invoiceDate")).append("</p>");
        html.append("</div>");
        
        // Company Info
        html.append("<div class='company-info'>");
        html.append("<h3>").append(data.get("companyName")).append("</h3>");
        html.append("<p>").append(data.get("companyAddress")).append("</p>");
        html.append("<p>Phone: ").append(data.get("companyPhone")).append("</p>");
        html.append("<p>Email: ").append(data.get("companyEmail")).append("</p>");
        html.append("</div>");
        
        // Customer Info
        html.append("<div class='customer-info'>");
        html.append("<h3>Bill To:</h3>");
        html.append("<p>").append(data.get("customerName")).append("</p>");
        html.append("<p>").append(data.get("customerEmail")).append("</p>");
        html.append("<p>").append(data.get("customerPhone")).append("</p>");
        html.append("<p>").append(data.get("shippingAddress")).append("</p>");
        html.append("</div>");
        
        // Order Info
        html.append("<div class='order-info'>");
        html.append("<p><strong>Order Number:</strong> ").append(data.get("orderNumber")).append("</p>");
        html.append("<p><strong>Order Date:</strong> ").append(data.get("orderDate")).append("</p>");
        html.append("<p><strong>Payment Method:</strong> ").append(data.get("paymentMethod")).append("</p>");
        html.append("</div>");
        
        // Items Table
        html.append("<table class='items-table'>");
        html.append("<tr><th>Product</th><th>Variant</th><th>Qty</th><th>Price</th><th>Total</th></tr>");
        
        @SuppressWarnings("unchecked")
        java.util.List<Map<String, Object>> items = (java.util.List<Map<String, Object>>) ((Map<String, Object>) data.get("items")).get("list");
        
        for (Map<String, Object> item : items) {
            html.append("<tr>");
            html.append("<td>").append(item.get("productName")).append("</td>");
            html.append("<td>").append(item.get("variant")).append("</td>");
            html.append("<td>").append(item.get("quantity")).append("</td>");
            html.append("<td>$").append(String.format("%.2f", (Double) item.get("unitPrice"))).append("</td>");
            html.append("<td>$").append(String.format("%.2f", (Double) item.get("totalPrice"))).append("</td>");
            html.append("</tr>");
        }
        
        html.append("</table>");
        
        // Totals
        html.append("<div class='totals'>");
        html.append("<p>Subtotal: $").append(String.format("%.2f", (Double) data.get("subtotal"))).append("</p>");
        html.append("<p>Tax (").append(data.get("taxRate")).append("%): $").append(String.format("%.2f", (Double) data.get("taxAmount"))).append("</p>");
        html.append("<p>Shipping: $").append(String.format("%.2f", (Double) data.get("shippingAmount"))).append("</p>");
        
        if ((Double) data.get("discountAmount") > 0) {
            html.append("<p>Discount: -$").append(String.format("%.2f", (Double) data.get("discountAmount"))).append("</p>");
        }
        
        html.append("<h3>Total: $").append(String.format("%.2f", (Double) data.get("totalAmount"))).append("</h3>");
        html.append("</div>");
        
        // Footer
        html.append("<div class='footer'>");
        html.append("<p>Thank you for your business!</p>");
        html.append("<p>This is a computer-generated invoice and does not require a signature.</p>");
        html.append("</div>");
        
        html.append("</body></html>");
        
        return html.toString();
    }

    private byte[] convertHtmlToPdf(String htmlContent) throws IOException {
        // This would use a library like Flying Saucer to convert HTML to PDF
        // For now, we'll return the HTML content as bytes (in production, this must be properly implemented)
        return htmlContent.getBytes("UTF-8");
    }

    // Helper Methods
    
    private String formatAddress(Object address) {
        if (address == null) return "Address not available";
        
        // This would format the address object properly
        // For now, just return the toString
        return address.toString();
    }

    private String getPaymentMethodDescription(Payment.PaymentMethod method) {
        switch (method) {
            case CREDIT_CARD:
                return "Credit Card";
            case DEBIT_CARD:
                return "Debit Card";
            case NET_BANKING:
                return "Net Banking";
            case UPI:
                return "UPI";
            case WALLET:
                return "Digital Wallet";
            case CASH_ON_DELIVERY:
                return "Cash on Delivery";
            case PAYPAL:
                return "PayPal";
            case STRIPE_CARD:
                return "Credit/Debit Card";
            case STRIPE_BANK:
                return "Bank Transfer";
            case RAZORPAY_CARD:
                return "Credit/Debit Card";
            case RAZORPAY_NETBANKING:
                return "Net Banking";
            case RAZORPAY_UPI:
                return "UPI";
            case RAZORPAY_WALLET:
                return "Digital Wallet";
            default:
                return "Other";
        }
    }

    private void recordInvoiceGeneration(Order order) {
        // This would record the invoice generation in a separate table or log
        // For now, just print a message
        System.out.println("Invoice generated for order: " + order.getOrderNumber());
    }

    // Invoice Validation Methods
    
    public boolean validateInvoiceData(Long orderId) {
        Order order = orderRepo.findById(orderId).orElse(null);
        if (order == null) return false;
        
        // Validate required fields
        if (order.getOrderNumber() == null || order.getOrderNumber().isEmpty()) return false;
        if (order.getUser() == null && !order.getIsGuestOrder()) return false;
        if (order.getItems() == null || order.getItems().isEmpty()) return false;
        if (order.getTotalAmount() == null || order.getTotalAmount() <= 0) return false;
        
        // Validate guest order information
        if (order.getIsGuestOrder()) {
            if (order.getGuestEmail() == null || order.getGuestEmail().isEmpty()) return false;
        }
        
        return true;
    }

    // Invoice Template Management
    
    public Map<String, String> getAvailableTemplates() {
        Map<String, String> templates = new HashMap<>();
        templates.put("standard", "Standard Invoice - Basic invoice with all essential details");
        templates.put("detailed", "Detailed Invoice - Comprehensive invoice with tracking and status information");
        templates.put("simple", "Simple Invoice - Minimal design with basic information");
        templates.put("gst", "GST Invoice - GST-compliant invoice with tax breakdown");
        return templates;
    }

    public boolean isTemplateAvailable(String templateType) {
        return getAvailableTemplates().containsKey(templateType.toLowerCase());
    }

    // Invoice Analytics
    
    public Map<String, Object> getInvoiceStatistics(LocalDateTime startDate, LocalDateTime endDate) {
        Map<String, Object> stats = new HashMap<>();
        
        // This would query invoice generation records
        // For now, return placeholder data
        stats.put("totalInvoices", 0);
        stats.put("totalAmount", 0.0);
        stats.put("averageAmount", 0.0);
        stats.put("mostUsedTemplate", "standard");
        
        return stats;
    }

    // Bulk Operations
    
    public Map<String, Object> generateMonthlyInvoices(int year, int month) {
        Map<String, Object> result = new HashMap<>();
        
        // Get all orders for the specified month
        LocalDateTime startDate = LocalDateTime.of(year, month, 1, 0, 0);
        LocalDateTime endDate = startDate.plusMonths(1).minusSeconds(1);
        
        java.util.List<Order> orders = orderRepo.findByCreatedAtBetween(startDate, endDate);
        
        Map<Long, byte[]> invoices = new HashMap<>();
        int successCount = 0;
        int failureCount = 0;
        
        for (Order order : orders) {
            try {
                byte[] invoice = generateInvoice(order.getId());
                invoices.put(order.getId(), invoice);
                successCount++;
            } catch (Exception e) {
                failureCount++;
                System.err.println("Failed to generate invoice for order " + order.getOrderNumber() + ": " + e.getMessage());
            }
        }
        
        result.put("totalOrders", orders.size());
        result.put("successCount", successCount);
        result.put("failureCount", failureCount);
        result.put("invoices", invoices);
        
        return result;
    }

    // Email Integration
    
    public void emailInvoice(Long orderId, String recipientEmail) {
        try {
            byte[] invoiceBytes = generateInvoice(orderId);
            
            // This would integrate with an email service to send the invoice
            // For now, just print a message
            System.out.println("Invoice for order " + orderId + " would be emailed to " + recipientEmail);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to email invoice: " + e.getMessage(), e);
        }
    }

    public void emailInvoiceWithTemplate(Long orderId, String recipientEmail, String templateType) {
        try {
            byte[] invoiceBytes = generateInvoice(orderId, templateType);
            
            // This would integrate with an email service to send the invoice
            System.out.println("Invoice (" + templateType + ") for order " + orderId + " would be emailed to " + recipientEmail);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to email invoice: " + e.getMessage(), e);
        }
    }
}
