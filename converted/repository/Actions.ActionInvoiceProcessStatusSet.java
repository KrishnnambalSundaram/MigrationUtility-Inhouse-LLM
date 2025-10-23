package ssINV_InvoiceManagement_UI;

@Entity
public class InvoiceProcessStatusSet {

    @Id
    private int invoiceId;

    private String invoiceDocumentStatusId;
    private String electronicInvoiceStatusId;
    private String invoiceReportStatusId;
    private String flexPricingStatusId;
    private String roverExplanationStatusId;
    private String fulfillmentStatusId;
    private String directDebitStatusId;
    private String financialExportStatusId;
    private String tsdExportStatusId;

    public InvoiceProcessStatusSet(HeContext heContext, int invoiceId, String invoiceDocumentStatusId,
                                   String electronicInvoiceStatusId, String invoiceReportStatusId,
                                   String flexPricingStatusId, String roverExplanationStatusId,
                                   String fulfillmentStatusId, String directDebitStatusId,
                                   String financialExportStatusId, String tsdExportStatusId) {
        this.invoiceId = invoiceId;
        this.invoiceDocumentStatusId = invoiceDocumentStatusId;
        this.electronicInvoiceStatusId = electronicInvoiceStatusId;
        this.invoiceReportStatusId = invoiceReportStatusId;
        this.flexPricingStatusId = flexPricingStatusId;
        this.roverExplanationStatusId = roverExplanationStatusId;
        this.fulfillmentStatusId = fulfillmentStatusId;
        this.directDebitStatusId = directDebitStatusId;
        this.financialExportStatusId = financialExportStatusId;
        this.tsdeportStatusId = tsdExportStatusId;
    }

    public int getInvoiceId() {
        return invoiceId;
    }

    public String getInvoiceDocumentStatusId() {
        return invoiceDocumentStatusId;
    }

    public String getElectronicInvoiceStatusId() {
        return electronicInvoiceStatusId;
    }

    public String getInvoiceReportStatusId() {
        return invoiceReportStatusId;
    }

    public String getFlexPricingStatusId() {
        return flexPricingStatusId;
    }

    public String getRoverExplanationStatusId() {
        return roverExplanationStatusId;
    }

    public String getFulfillmentStatusId() {
        return fulfillmentStatusId;
    }

    public String getDirectDebitStatusId() {
        return directDebitStatusId;
    }

    public String getFinancialExportStatusId() {
        return financialExportStatusId;
    }

    public String getTsdExportStatusId() {
        return tsdExportStatusId;
    }
}