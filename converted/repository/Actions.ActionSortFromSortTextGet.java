import io.quarkus.hibernate.orm.entity.Entity;
import io.quarkus.hibernate.orm.repository.Repository;

@Entity
public class ActionSortFromSortTextGet {

    @Column(name = "o_Sort")
    public String outParamo_Sort;

    public ActionSortFromSortTextGet() {
        Init(new String[] {"o_Sort"}, new String[] {"outParamo_Sort"});
    }

    public static void main(String[] args) {
        HeContext heContext = null; // Assuming HeContext is available
        String inParama_SortText = "ErrorDate"; // Example value
        boolean inParama_SortDescending = true; // Example value

        lcvSortFromSortTextGet localVars = new lcvSortFromSortTextGet(inParama_SortText, inParama_SortDescending);
        lcoSortFromSortTextGet result = new lcoSortFromSortTextGet();
        LocalState localState = Debugger.Push("INV_InvoiceManagement_UI", "7E07kOyjf0GhfTMa9kzkAg:ia8JYgr6iUCm3XuR9_tJow:/UserActions.ia8JYgr6iUCm3XuR9_tJow:8hndbFm9qKU9ioBu1BMYsA", "SortFromSortTextGet", "Flows.UserAction", null, new IVarsBag[] { localVars, result });

        try {
            // Implementation of the action
            if (heContext != null && heContext.RequestTracer != null) {
                heContext.RequestTracer.RegisterInternalCall("ia8JYgr6iUCm3XuR9_tJow", "SortFromSortTextGet", "7E07kOyjf0GhfTMa9kzkAg", "INV_InvoiceManagement_UI");
            }
            if (heContext != null) {
                heContext.RequestCancelation.ThrowIfCanceled();
            }

            // Output
            result.outParamo_Sort = (((localVars.inParama_SortText.equals("ErrorDate")) ? ("{INV_ITEM_FAILURE}.[DateFirstOccurance],{INV_ITEM_FAILURE}.[Id]" : ((((localVars.inParama_SortText.equals("ConnectionEan")) ? ("{GridConnection}.[Id]" : ((((localVars.inParama_SortText.equals("CustomerType")) ? ("{CRM_CUSTOMER_TYPE}.[Description]" : ((((localVars.inParama_SortText.equals("InvoiceType")) ? ("{INV_INVOICE_TYPE}.[Description]" : ((((localVars.inParama_SortText.equals("UsageType")) ? ("{CAL_CAPACITY_TARIFF}.[UsageType]" : ((((localVars.inParama_SortText.equals("ErrorType")) ? ("{INV_INVOICE_ITEM_STATUS}.[Description]" : ((((localVars.inParama_SortText.equals("HandlingStatus")) ? ("{INV_INVOICE_HANDLING_STATUS}.[Description]" : ((((localVars.inParama_SortText.equals("HandlingGroup")) ? ("{Group}.[Name]" : "")))))))))))))))))));
            result.outParamo_Sort = (result.outParamo_Sort + ((localVars.inParama_SortDescending) ? (" DESC") : ("")));
        } catch (Exception innerEx) {
            // Handle exceptions
        } finally {
            // Release resources
        }
    }

    public static class FuncActionSortFromSortTextGet {

        // Add implementation here
    }
}