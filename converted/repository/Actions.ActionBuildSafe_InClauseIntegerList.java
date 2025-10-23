import io.quarkus.hibernate.orm.jpaEntityGraph;
import javax.persistence.*;

public class Actions {
 
    public static void actionBuildSafeInClauseIntegerList(Context context, List<Integer> paramValueList, ContextOutput output) {
        String outParamOutput = RssExtensionSanitization.mssBuildSafeInClauseIntegerList(context, paramValueList);
        output.setOutput(outParamOutput);
    }
}