import javax.inject.Inject;
import java.util.Optional;

public class Actions {

    @Inject
    public void ActionEInvoiceDocumentCreate(HeContext heContext, String inParama_InvoiceNumber, boolean inParama_IncludePdf, Output<String> outParamo_Xml) {
        CreditInvoiceCreate creditInvoiceCreate = new CreditInvoiceCreate();
        creditInvoiceCreate.create(heContext, inParama_InvoiceNumber, inParama_IncludePdf);
    }

}