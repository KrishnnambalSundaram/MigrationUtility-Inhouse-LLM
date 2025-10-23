import javax.persistence.*;
import java.util.List;

@PersistEntity
public class InvoiceRollback {
    
    @Column(name = "InvoiceId")
    private int invoiceId;
    
    @Column(name = "Unfinalize")
    private boolean unFinalize;
    
    @Column(name = "DeletedBy")
    private int deletedBy;

    public InvoiceRollback() {}

    public static void ActionInvoiceRollback(HeContext heContext, int invoiceId, boolean unFinalize, int deletedBy) {
        MssInvoiceRollback mssInvoiceRollback = new MssInvoiceRollback();
        mssInvoiceRollback.setInvoiceId(invoiceId);
        mssInvoiceRollback.setUnfinalize(unFinalize);
        mssInvoiceRollback.setDeletedBy(deletedBy);

        // Call the corresponding native method to perform the rollback
        RsseSpaceINV_Rollback_BL.MssInvoiceRollback(heContext, invoiceId, unFinalize, deletedBy);
    }

    public static void main(String[] args) {
        HeContext heContext = new HeContext();
        ActionInvoiceRollback.ActionInvoiceRollback(heContext, 1, true, 2);
    }
}