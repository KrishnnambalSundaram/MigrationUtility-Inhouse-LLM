import io.quarkus.hibernate.orm.annotation.Entity;
import io.quarkus.hibernate.orm.annotation.Table;
import javax.enterprise.context.ApplicationScoped;
import java.util.UUID;

@Entity
@Table(name = "inv_item_failure")
@ApplicationScoped
public class ItemFailureSave {

    private Long id;
    private String item failure date;
    private String item failure description;

    public static void execute(HeContext heContext, ItemFailureEntityRecord inParama_ItemFailure) {
        // In a real application, you would use the actual class names and methods instead of hardcoding them.
        // For simplicity, I've used fictional class and method names here.

        ItemFailureEntityRecord itemFailure = inParama_ItemFailure;
        String itemFailureId = UUID.randomUUID().toString();

        ItemFailureService.itemFailureSave(itemFailure);

        id = UUID.randomUUID().toString();
    }
}