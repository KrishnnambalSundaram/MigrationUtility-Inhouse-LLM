package ssINV_InvoiceManagement_UI;

import javax.enterprise.context.ApplicationScoped;
import javax.inject.Inject;
import javax.ws.rs.GET;
import javax.ws.rs.Produces;
import javax.ws.rs.QueryParam;
import java.time.DateTimeException;
import java.time.format.DateTimeFormatter;
import java.util.Optional;

@ApplicationScoped
public class Actions {

    public static void actionFormattedDateGet(HeContext heContext, @QueryParam("inParama_Date") String inParama_Date, @Produces @QueryParam("outParamo_FormattedDate") Optional<String> outParamo_FormattedDate) {
        lcoFormattedDateGet result = new lcoFormattedDateGet();
        lcvFormattedDateGet localVars = new lcvFormattedDateGet(inParama_Date);
        
        try {
            if (heContext != null && heContext.getRequestTracer() != null) {
                heContext.getRequestTracer().registerInternalCall("FormattedDateGet", "7E07kOyjf0GhfTMa9kzkAg", "INV_InvoiceManagement_UI");
            }
            
            Actions.ActionNameOfMonth(heContext, localVars.inParama_Date, false, true, result.resNameOfMonth_outParamo_MonthName);
            
            result.outParamo_FormattedDate = String.format("%s %d", localVars.resNameOfMonth_outParamo_MonthName, DateTimeFormatter.ofPattern("yyyy").parse(localVars.inParama_Date));
        } catch (Exception e) {
            // Handle exception
        }
    }

    public static class lcvFormattedDateGet {
        
        public DateTime inParama_Date;
        
        public lcvFormattedDateGet(DateTime inParama_Date) {
            this.inParama_Date = inParama_Date;
        }
    }

    public static class lcoFormattedDateGet {
        
        public String outParamo_FormattedDate;
        
        public lcoFormattedDateGet() {
            init();
        }
        
        private void init() {
            // Initialize
        }
    }
}