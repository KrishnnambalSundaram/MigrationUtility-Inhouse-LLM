import io.quarkus.hibernate.orm.Entity;
import io.quarkus.hibernate.orm.Id;
import javax.inject.Inject;
import javax.transaction.Transactional;
import java.util.UUID;

@Entity
public class CreditInvoiceCreate {

    @Id
    private UUID id;

    private int invoiceId;
    private String correctionActionId;
    private boolean isSuccess;
    private String message;

    public void executeHeContext(HeContext heContext, int invoiceId, String correctionActionId) {
        MssCreditInvoiceCreate mssCreditInvoiceCreate = new MssCreditInvoiceCreate();
        mssCreditInvoiceCreate.execute(heContext, invoiceId, correctionActionId, this.message, this.isSuccess);
    }
}