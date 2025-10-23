import io.quarkus.hibernate.orm.jpa.annotation.JpaEntity;
import io.quarkus.hibernate.orm.jpa.annotation.JpaRepository;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.OneToMany;

@Entity
@JpaEntity
public class ActionColumnDefinitionAdd {

    @Id
    private String actionId;
    private String attribute_name;
    private String column_name;
    private String style;
    private String headerStyle;
    private int autoFit;
    private int autoFitIncludeHeader;
    private String booleanReplaceTrueBy;
    private String booleanReplaceFalseBy;
    private Boolean checkForNullValues;
    private Integer integerNullValue;
    private Decimal decimalNullValue;

    public ActionColumnDefinitionAdd() {}

    @OneToMany
    private List<ColumnDefinitionRecordList> columnDefinitionList;

}