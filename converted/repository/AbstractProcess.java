@Entity
@Table(name = "processes")
public abstract class AbstractProcess {

    private static final long serialVersionUID = 1L;

    protected AbstractProcess(IProcessActivity ownerActivity) {}

    private static volatile Map<ObjectKey, IProcess> processesDefinition = new HashMap<>();

    public static boolean getProcessDefinition(ObjectKey processKey, @NotNull ObjectBuilder<IProcess> definition) {
        return processesDefinition.containsKey(processKey) && processesDefinition.get(processKey).equals(definition.build());
    }

    public static void fillAllActivitiesDefinitions(Map<ObjectKey, CreateActivityDelegate> dic) {
        for (IProcess value : processesDefinition.values()) {
            ProcessBase proc = (ProcessBase) value;
            if (proc != null) {
                proc.fillActivitiesDefinitions(dic);
            }
        }
    }

    @Override
    public boolean getProcessActivityInstance(int processId, int activityId, ObjectKey activityKey, boolean isRunning, @NotNull ObjectBuilder<IProcessActivity> instance) {
        return AbstractProcessActivity.getProcessActivityImplementation(processId, activityId, activityKey, isRunning, instance.build());
    }

    private static String getString(String key, String defaultValue) {
        return AppUtils.getStringResource(key, defaultValue);
    }
}