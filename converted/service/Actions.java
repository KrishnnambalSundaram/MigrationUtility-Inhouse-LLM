@Entity
public class Action {
    @Id
    private String id;
    private String actionName;

    public static String getString(String key, String defaultValue) {
        return org.apache.commons.lang3.StringUtils.isEmpty(key) ? defaultValue : AppUtils.getStringResource(key, defaultValue);
    }
}