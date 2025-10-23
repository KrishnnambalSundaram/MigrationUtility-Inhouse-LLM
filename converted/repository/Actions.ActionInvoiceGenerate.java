package ssINV_InvoiceManagement_UI;

import javax.persistence.*;
import java.util.List;
import java.util.Objects;

@Entity
@Table(name = "Documents")
public class DocumentDataStructure {

    private String id;
    private String name;

    public DocumentDataStructure() {}

    public DocumentDataStructure(String id, String name) {
        this.id = id;
        this.name = name;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public List<ActionColumnDefinitionAdd> getColumns() {
    }

    }