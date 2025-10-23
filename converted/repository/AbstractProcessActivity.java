import javax.inject.Singleton;

@Singleton
public abstract class AbstractProcessActivity {

    private static final Object activitiesDefinitionLock = new Object();

    public static volatile Map<ObjectKey, ProcessBase.CreateActivityDelegate> activitiesDefinition = null;

    protected abstract boolean GetProcessActivityInstance(int processId, int activityId, ObjectKey activityKey, boolean isRunning, out IProcessActivity instance);

    public static boolean GetProcessActivityImplementation(int processId, int activityId, ObjectKey activityKey, boolean isRunning, out IProcessActivity instance) {
        ProcessBase.CreateActivityDelegate createInstanceMethod;
        instance = null;

        if (activitiesDefinition != null && activitiesDefinition.containsKey(activityKey)) {
            createInstanceMethod = activitiesDefinition.get(activityKey);
            instance = createInstanceMethod.processId, activityId, isRunning;
            return true;
        }
        return false;
    }

    protected abstract boolean GetDummyProcessActivity(ObjectKey activityKey, out IProcessActivity instance);

    protected abstract boolean GetPrecedentActivity(ObjectKey targetSSKey, out IProcessActivity instance);
}