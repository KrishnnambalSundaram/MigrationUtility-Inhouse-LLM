@Entity
@Table(name = "action_document_file_name_get")
public class ActionDocumentFileNameGet {

    private String outParamFile_name;

    public static void actionDocumentFileNameGet(HeContext heContext, String inParama_InvoiceNumber, String inParama_InvoiceDocumentTypeId, java.util.function.Consumer<String> outParam) {
        RsseSpaceINV_Invoice_BL.MssDocumentFileNameGet(heContext, inParama_InvoiceNumber, inParama_InvoiceDocumentTypeId,  (String fileName) -> {
            outParam.accept(fileName);
        });
    }
}