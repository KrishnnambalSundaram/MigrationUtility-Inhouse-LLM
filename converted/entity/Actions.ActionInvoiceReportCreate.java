package ssINV_InvoiceManagement_UI;

import javax.enterprise.context.ApplicationScoped;
import javax.inject.Inject;
import javax.persistence.*;
import java.io.ByteArrayOutputStream;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "Actions")
@ApplicationScoped
public class Actions {

    @Inject
    public void setHeContext(HeContext heContext) {
        // equivalent to C# heContext parameter
    }

    @Inject
    public void setinParama_InvoiceNumber(String inParama_InvoiceNumber) {
        // equivalent to C# inParama_InvoiceNumber parameter
    }

    @Inject
    public void outParamo_ReportBinary(byte[] outParamo_ReportBinary) {
        // equivalent to C# outParamo_ReportBinary output parameter
    }

    public static void ActionInvoiceReportCreate(HeContext heContext, String inParama_InvoiceNumber, byte[] outParamo_ReportBinary) {
        MssInvoiceReportCreate mssInvoiceReportCreate = new MssInvoiceReportCreate();
        // equivalent to C# RsseSpaceINV_Reporting_BL.MssInvoiceReportCreate method call
    }

}