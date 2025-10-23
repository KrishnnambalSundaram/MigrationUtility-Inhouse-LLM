import javax.inject.Inject;
import javax.persistence.Column;
import java.util.Optional;

@Entity
public class ActionZipCreate {

    @Id
    private String inParamFilePath;
    private int inParamCompressionLevel;
    private String inParamPassword;
    private Object outParamZipHandle;
    private String outParamFilePathCreated;

    public void invoke(HeContext heContext, String inParamFilePath, int inParamCompressionLevel, String inParamPassword) {
        MssZipCreate mssZipCreate = new MssZipCreate();
        mssZipCreate.invoke(heContext, inParamFilePath, inParamCompressionLevel, inParamPassword, outParamZipHandle, outParamFilePathCreated);
    }

    public static class MssZipCreate {

        @Inject
        private HeContext heContext;

        public void invoke(HeContext heContext, String inParamFilePath, int inParamCompressionLevel, String inParamPassword,
                           Object outParamZipHandle, String outParamFilePathCreated) {
            // Implement the equivalent logic here
            // For example:
            outParamZipHandle = null;
            outParamFilePathCreated = "path/to/zip/file";
        }

    }

}