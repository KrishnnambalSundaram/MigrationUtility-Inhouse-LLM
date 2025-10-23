import io.quarkus.hibernate.orm.Entity;
import io.quarkus.hibernate.orm.Index;

@Entity
@Index(name = "index_invoice_report_generate")
public class InvoiceReportGenerate {

    private String invoiceNumber;

    private STDocumentDataStructure documentData;

    public void execute(HeContext heContext, String invoiceNumber) {
        IRecord proxy_o_DocumentData;
        DownloadZipFile.downloadZipFile(heContext, invoiceNumber);
        FulfillmentCheckCanStart.fulfillmentCheckCanStart(heContext, invoiceNumber);
        InvoiceListGetForExport.invoiceListGetForExport(heContext, invoiceNumber);
    }
}