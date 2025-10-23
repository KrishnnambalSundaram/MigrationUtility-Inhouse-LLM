import io.quarkus.hibernate.orm.jpa.JpaEntity;
import io.quarkus.hibernate.orm.jpa.JpaRepository;

@JpaEntity
public class DocumentDataStructure {

    @Id
    private String id;

    private String fileName;

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }
}