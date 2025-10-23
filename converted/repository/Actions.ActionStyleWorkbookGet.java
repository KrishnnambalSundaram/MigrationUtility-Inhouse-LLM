import io.quarkus.hibernate.orm.annotation.Entity;
import io.quarkus.hibernate.orm.annotation.Table;

@Entity
@Table(name = "style_workbook_get")
public class StyleWorkbookGet {

    public byte[] getStyleBinary(HeContext heContext, Object inParama_Object, RLst_ColumnDefinitionRecordList inParama_ColumnDefinitionList, String inParama_WorksheetName) {
        return MssStyleWorkbookGet.get.heContext(inParama_Object, inParama_ColumnDefinitionList, inParama_WorksheetName);
    }

    public static class MssStyleWorkbookGet {
        private HeContext heContext;

        public byte[] get(HeContext heContext, Object inParama_Object, RLst_ColumnDefinitionRecordList inParama_ColumnDefinitionList, String inParama_WorksheetName) {
            // Implementation details
            return null;
        }
    }
}