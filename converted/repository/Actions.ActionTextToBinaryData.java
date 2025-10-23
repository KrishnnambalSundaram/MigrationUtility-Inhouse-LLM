import io.quarkus.hibernate.orm.annotation.Entity;
import io.quarkus.hibernate.orm.annotation.Table;
import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;

@Entity
@Table(name = "actions")
public class Actions {

    @Id
    @Column(name = "id")
    private String id;

    public static void actionTextToBinaryData(HeContext heContext, String inParamText, String inParamEncoding, byte[] outParamBinaryData) {
        // equivalent to C# code
        try {
            String encodedText = new String(inParamEncoding.getBytes(), "UTF-8");
            byte[] binaryData = Base64.getEncoder().encode(encodedText.getBytes("UTF-8"));
            outParamBinaryData = binaryData;
        } catch (Exception e) {
            // handle exception
        }
    }

}