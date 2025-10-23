package ssINV_InvoiceManagement_UI;

import io.quarkus.hibernate.orm.annotation.Entity;
import io.quarkus.hibernate.orm.annotation.Id;
import java.util.Optional;

@Entity
public class DocumentDataStructure {
    
    @Id
    private String id;
    
    private String documentNumber;
    
    private String fiscalDocumentNumber;
    
    public Optional<String> getFiscalDocumentNumber() {
        return Optional.ofNullable(fiscalDocumentNumber);
    }
}