import io.quarkus.hibernate.orm.annotation.Entity;
import io.quarkus.hibernate.orm.annotation.Id;

@Entity
public class InvoiceDataStructure {

    @Id
    private String ssParentInvoiceId;

    private String ssCorrectionStatusId;
    private String ssFinancialExportStatusId;
    private String ssDirectDebitStatusId;
    private String ssFulfilmentStatusId;
    private boolean ssHasSiblingInvoice;

    // Getters and Setters

}