package ssINV_InvoiceManagement_UI;

import io.quarkus.hibernate.orm.annotation.Entity;
import io.quarkus.hibernate.orm.annotation.Id;
import io.quarkus.hibernate.orm.annotation.Column;

import javax.persistence.*;
import java.util.List;

@Entity
@Table(name = "user_actions")
public class Actions {
    
    @Id
    @Column(name = "action_id", updatable = false)
    private String actionId;

    public static void actionSendEmailWithDownloadedInvoices(HeContext heContext) {
        LocalState localState = debugger.Push("INV_InvoiceManagement_UI", "7E07kOyjf0GhfTMa9kzkAg:SDBv4pMdoE6NIAuRJUbO6g:/UserActions.SDBv4pMdoE6NIAuRJUbO6g:jC8UL6K+MFntYgZpmklkaw", "SendEmailWithDownloadedInvoices", "Flows.UserAction", null, new IVarsBag[] { null, null });
        try {
            debugger.HandleBreakpoint(debugger.Parse("7E07kOyjf0GhfTMa9kzkAg:yCk0a+t1YEav57GkgBnFow"));
            if (heContext != null && heContext.getRequestTracer() != null) {
                heContext.getRequestTracer().registerInternalCall("SDBv4pMdoE6NIAuRJUbO6g", "SendEmailWithDownloadedInvoices", "7E07kOyjf0GhfTMa9kzkAg", "INV_InvoiceManagement_UI");
            }
            if (heContext != null) {
                heContext.getRequestCancelation().throwIfCanceled();
            }
            debugger.HandleBreakpoint(debugger.Parse("7E07kOyjf0GhfTMa9kzkAg:rrzdhze9f0K6NTAP2gvEbg"));
        } catch (Exception innerEx) {
            debugger HandleException(innerEx, true);
            throw;

        }
    }
}