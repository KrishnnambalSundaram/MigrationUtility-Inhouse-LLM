package ssINV_InvoiceManagement_UI;

import io.quarkus.hibernate.orm.annotation.Entity;
import javax.persistence.Column;
import java.util.List;

@Entity
@Table(name = "invoice_data_structure")
public class InvoiceDataStructure {

    @Id
    private String id;

}