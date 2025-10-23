import io.quarkus.hibernate.orm.Entity;
import io.quarkus.hibernate.orm.Id;
import io.quarkus.hibernate.orm.Query;

public class ActionZipSave {

    public static void main(String[] args) {
        Object inParamZipHandle = null; // Replace with the actual value

        RssExtensionBigZip.MssZipSave(heContext, inParamZipHandle);
    }
}