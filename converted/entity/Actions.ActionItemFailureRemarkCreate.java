import io.quarkus.hibernate.orm.entity.Entity;
import io.quarkus.hibernate.orm.jpa.P persist;

@Entity
public class lcvItemFailureRemarkCreate {

    @Column(name = "a_ItemFailureId")
    private long inParama_ItemFailureId;

    @Column(name = "a_SelectedUserGroupId")
    private String inParama_SelectedUserGroupId;

    @Column(name = "a_SelectedHandlingStatusId")
    private String inParama_SelectedHandlingStatusId;

    @Column(name = "a_HasStatusChanged")
    private boolean inParama_HasStatusChanged;

    @Column(name = "a_HasGroupChanged")
    private boolean inParama_HasGroupChanged;

    @Column(name = "ItemFailureRemarkSave_Status.o_ItemFailureRemarkId")
    private long resItemFailureRemarkSave_Status_outParamo_ItemFailureRemarkId = 0L;

    @Column(name = "ItemFailureRemarkSave_Group.o_ItemFailureRemarkId")
    private long resItemFailureRemarkSave_Group_outParamo_ItemFailureRemarkId = 0L;

    public lcvItemFailureRemarkCreate(long inParama_ItemFailureId, String inParama_SelectedUserGroupId, String inParama_SelectedHandlingStatusId, boolean inParama_HasStatusChanged, boolean inParama_HasGroupChanged) {
        this.inParama_ItemFailureId = inParama_ItemFailureId;
        this.inParama_SelectedUserGroupId = inParama_SelectedUserGroupId;
        this.inParama_SelectedHandlingStatusId = inParama_SelectedHandlingStatusId;
        this.inParama_HasStatusChanged = inParama_HasStatusChanged;
        this.inParama_HasGroupChanged = inParama_HasGroupChanged;
    }
}