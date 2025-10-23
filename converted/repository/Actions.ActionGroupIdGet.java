package ssINV_InvoiceManagement_UI;

import io.quarkus.hibernate.orm.jpa.annotation.Entity;
import javax.persistence.Column;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.validation.constraints.NotNull;
import java.util.Objects;

@Entity
public class ActionGroupIdGet {

    @Column(name = "groupId")
    private int groupId;

    public static void actionGroupIdGet(HeContext heContext, String inParama_UserGroupId, OutParameter outParamo_GroupId) {
        MssGroupIdGet.mssGroupIdGet(heContext, inParama_UserGroupId, outParamo_GroupId);
    }
}