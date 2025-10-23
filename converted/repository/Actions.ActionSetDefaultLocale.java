import io.quarkus.hibernate.orm.jpa.Entity;
import io.quarkus.hibernate.orm.jpa.Table;

@Entity
@Table(name = "action_set_default_locale")
public class ActionSetDefaultLocaleEntity {

    private String actionId;
    private String definitionId;
    private String locale;
    private Long timestamp;

    public ActionSetDefaultLocaleEntity() {
        this.timestamp = System.currentTimeMillis();
    }

    public ActionSetDefaultLocaleEntity(String actionId, String definitionId, String locale) {
        this.actionId = actionId;
        this.definitionId = definitionId;
        this.locale = locale;
        this.timestamp = System.currentTimeMillis();
    }

    // Getters and Setters
}