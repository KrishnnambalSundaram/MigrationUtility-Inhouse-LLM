import io.quarkus.hibernate.orm.annotation.Entity;
import io.quarkus.hibernate.orm.annotation.Id;

@Entity
public class ActionInvoiceRunRollbackStart {

    @Id
    private Long invoiceRunId;

    private Boolean activeRollbackAlreadyPresent;

    public static void invoke(HeContext heContext, long invoiceRunId, boolean[] activeRollbackAlreadyPresent) {
        RsseSpaceINV_Rollback_BL.MssInvoiceRunRollbackStart.invoke(heContext, invoiceRunId, activeRollbackAlreadyPresent);
    }
}