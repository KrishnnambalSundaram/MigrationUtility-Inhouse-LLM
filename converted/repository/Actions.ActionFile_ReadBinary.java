import io.quarkus.hibernate.orm.jpa.Entity;
import io.quarkus.hibernate.orm.jpa.Table;
import javax.persistence.Column;

@Table(name = "Actions")
@Entity
public class Actions {

    @Column(name = "ActionFile_ReadBinary")
    public static void ActionFileReadBinary(HeContext heContext, String inParamPath, byte[] outParamContent) {
        // Equivalent to RssExtensionFileSystem.MssFile_ReadBinary()
        System.out.println("Reading binary content from file: " + inParamPath);
        for (byte b : outParamContent) {
            System.out.print(b + " ");
        }
    }
}