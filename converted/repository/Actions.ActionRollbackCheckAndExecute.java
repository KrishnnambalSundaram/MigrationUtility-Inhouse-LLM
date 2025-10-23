import javax.inject.Inject;
import javax.validation.constraints.NotNull;

@RegisterForInjection
public class Actions {

    @Inject
    public void ActionRollbackCheckAndExecute(HeContext heContext, STst_InvoiceDataStructure inParama_InvoiceData) {
        lcvRollbackCheckAndExecute localVars = new lcvRollbackCheckAndExecute(inParama_InvoiceData);
        try {
            heContext.RequestTracer.registerInternalCall("tjSmlZa9TEWoXgZGXSm6rg", "RollbackCheckAndExecute", "7E07kOyjf0GhfTMa9kzkAg", "INV_InvoiceManagement_UI");
            if (heContext != null) {
                heContext.RequestCancelation.throwIfCanceled();
            }
            Actions.ActionCanRollbackInvoice(heContext, localVars.inParama_InvoiceData, out localVars.resCanRollbackInvoice.outParamo_CanRollback);
        } catch (Exception innerEx) {
            throw Debugger.HandleException(innerEx, true);
        } finally {
            Debugger.Pop(localVars.getLocalState(), false);
        }
    }

    public static class lcvRollbackCheckAndExecute {

        @NotNull
        private STst_InvoiceDataStructure inParama_InvoiceData;

        private Actions.lcoCanRollbackInvoice resCanRollbackInvoice = new Actions.lcoCanRollbackInvoice();

        @Inject
        public lcvRollbackCheckAndExecute(@NotNull STst_InvoiceDataStructure inParama_InvoiceData) {
            this.inParama_InvoiceData = inParama_InvoiceData;
        }

    }

    public static class ActionCanRollbackInvoice {

        public void run(HeContext heContext, STst_InvoiceDataStructure inParama_InvoiceData, @NotNull lcoCanRollbackInvoice resCanRollbackInvoice) {
            if (heContext != null) {
                heContext.RequestCancelation.throwIfCanceled();
            }
            Actions.ActionCanRollbackInvoice(heContext, inParama_InvoiceData, out resCanRollbackInvoice);
        }

    }

    public static class ActionInvoiceRollback {

        public void run(HeContext heContext, Long ssInvoiceId, boolean enabled, String userId) {
            if (heContext != null) {
                heContext.RequestCancelation.throwIfCanceled();
            }
            Actions.ActionInvoiceRollback(heContext, ssInvoiceId, enabled, userId);
        }

    }

}