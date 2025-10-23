import io.quarkus.hibernate.orm.annotation.Entity;
import io.quarkus.hibernate.orm.annotation.Id;
import javax.inject.Singleton;

@Singleton
@Entity
public class Actions {

    public static void actionFileAddPath(HeContext heContext, Object inParamZipHandle, String inParamFilePath, String inParamFileName) {
        RssExtensionBigZip.MssFileAddPath(heContext, inParamZipHandle, inParamFilePath, inParamFileName);
    }
}