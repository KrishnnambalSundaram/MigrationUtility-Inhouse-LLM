import org.hibernate.query.Query;

import javax.inject.Inject;
import javax.enterprise.context.ApplicationScoped;
import java.util.Optional;

public class Actions {

    @Inject

    public static void actionEInvoiceGenerate(HeContext heContext, String inParama_InvoiceNumber, boolean inParama_IsStore, Optional<STDocumentDataStructure> outParamo_DocumentData) {
        if (outParamo_DocumentData.isPresent()) {
            STDocumentDataStructure documentData = outParamo_DocumentData.get();
            // Assuming hibernateOrm.getTemplate is similar to RsseSpaceINV_Invoice_IS.MssEInvoiceGenerate in C#
            hibernateOrm.getTemplate().executeQuery("MssEInvoiceGenerate", heContext, inParama_InvoiceNumber, inParama_IsStore)
                    .forEach(proxy_o_DocumentData -> {
                        documentData = (STDocumentDataStructure) proxy_o_DocumentData;
                    });
        }
    }
}