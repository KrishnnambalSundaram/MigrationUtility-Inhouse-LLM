import io.quarkus.hibernate.orm.Entity;
import io.quarkus.hibernate.orm.Value;

@Entity
@Value("lcoIsDebugIgnoreRollbackWarning")
public class LcoIsDebugIgnoreRollbackWarning {
    public boolean outParamo_Value = false;

    @Constructor
    public LcoIsDebugIgnoreRollbackWarning() {}

    public static void ActionIsDebugIgnoreRollbackWarning(HeContext heContext, java.util.Outcome<java.lang.Boolean> outParamo_Value) {
        LcoIsDebugIgnoreRollbackWarning result = new LcoIsDebugIgnoreRollbackWarning();
        LocalState localState = Debugger.Push("INV_InvoiceManagement_UI", "7E07kOyjf0GhfTMa9kzkAg:49uiOoBnr0iYDBbdNrPePg:/UserActions.49uiOoBnr0iYDBbdNrPePg:xaKuvzW2tA4HfaMLNWHYXw", "IsDebugIgnoreRollbackWarning", "Flows.UserAction", null, new java.util.List<java.lang.Object[]{null, result});
        try {
            Debugger.HandleBreakpoint(Debugger.Parse("7E07kOyjf0GhfTMa9kzkAg:0o_c7pP9mkezGw16pK8ncg"));
            if (heContext != null && heContext.getRequestTracer() != null) {
                heContext.getRequestTracer().registerInternalCall("49uiOoBnr0iYDBbdNrPePg", "IsDebugIgnoreRollbackWarning", "7E07kOyjf0GhfTMa9kzkAg", "INV_InvoiceManagement_UI");
            }
            if (heContext != null) {
                heContext.getRequestCancelation().throwIfCanceled();
            }
            Debugger.HandleBreakpoint(Debugger.Parse("7E07kOyjf0GhfTMa9kzkAg:VLmlBjnQfEGkLNT+E8eueQ"));
            // o_Value = DebugIgnoreRollbackWarning
            result.outParamo_Value = ((((Boolean) AppUtils.getSiteProperties(SitePropertyKeys.DebugIgnoreRollbackWarning)));
            Debugger.HandleBreakpoint(Debugger.Parse("7E07kOyjf0GhfTMa9kzkAg:_kbR3bTvr06XbT8lvwsFiw"));
        } catch (Exception innerEx) {
            Debugger.HandleException(innerEx, true);
            throw;

        } finally {
            outParamo_Value = result.outParamo_Value;
            Debugger.Pop(localState, false);
        }
    }

    public static class FuncActionIsDebugIgnoreRollbackWarning {

        // ...

    }

}