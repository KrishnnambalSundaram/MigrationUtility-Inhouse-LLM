import io.quarkus.hibernate.orm.jpa.JpaEntity;
import javax.persistence.Entity;
import javax.persistence.Id;

@Entity
public class InvoiceExportQueueEntityRecord {

    @Id
    private Long invoiceExportQueueId;

}