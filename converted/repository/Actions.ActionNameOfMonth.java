package ssINV_InvoiceManagement_UI;

import javax.enterprise.context.ApplicationScoped;
import javax.inject.Inject;
import java.util.Date;
import javax.mail.internet.MimeMessage;
import java.io.File;

@ApplicationScoped
public class Actions {

    @Inject
    public void ActionNameOfMonth(HeContext heContext, Date inParama_Date, boolean inParama_IsShortVersion, boolean inParama_IsIncludeYear, String outParamo_MonthName) {
        MssNameOfMonth(heContext, inParama_Date, inParama_IsShortVersion, inParama_IsIncludeYear, outParamo_MonthName);
    }

    public void MssNameOfMonth(HeContext heContext, Date inParama_Date, boolean inParama_IsShortVersion, boolean inParama_IsIncludeYear, String outParamo_MonthName) {
        // Logic for MssNameOfMonth method
    }
}