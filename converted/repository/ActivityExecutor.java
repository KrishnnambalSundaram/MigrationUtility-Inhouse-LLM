import io.quarkus.runtime.RuntimeEnvironment;
import io.vertx.core.json.JsonObject;

public class ActivityExecutor {

    private static final ObjectKey ssKey = new ObjectKey();

    public static final int DEFAULT_TIMEOUT = RuntimeEnvironment.getSystem().getRuntimeProperties().getInt("quarkus.http.server.timeout");

    public void dispose() {
    }

    public boolean executeProcessDefEvent(String ssKey, int tenantId, String dataId) {
        return executeWebService("ProcessImplicitLaunch", () -> executeProcessWebService(ssKey, tenantId, 0, string.Empty, null));
    }

    public boolean executeProcessLaunch(String ssKey, int tenantId, int userId, int parentActivityId, int parentProcessId, List<Pair<String, Object>> inputs) {
        return executeWebService("ProcessLaunch", () -> executeProcessWebService(ssKey, tenantId, userId, string.Empty, input -> {
            IProcess execObj = AbstractProcess.getProcessDefinition(input.getKey(), null);
            if (execObj != null) {
                return execObj.processLaunch(execContext, parentActivityId, parentProcessId, inputs, out nextActivitiesIds);
            } else {
                throw new RuntimeException("Process '" + ssKey + "' isn't mapped to an object at Runtime");
            }
        }));
    }

    public boolean executeProcessTerminate(String ssKey, int processId, int tenantId, int userId) {
        return executeWebService("ProcessTerminate", () -> executeProcessWebService(ssKey, tenantId, userId, string.Empty, execObj -> execObj.processTerminate(execContext, processId)));
    }

    public boolean executeSetProcessSuspension(String ssKey, int processId, boolean suspend, int tenantId, int userId) {
        return executeWebService("ProcessSuspend", () -> executeProcessWebService(ssKey, tenantId, userId, string.Empty, execObj -> execObj.setProcessSuspension(execContext, processId, suspend)));
    }

    public boolean executeActivityAction(String ssKey, int activityId, int processId, int tenantId, ActivityStatus forInitialStatus) {
        return executeWebService("ExecuteActivityActionv2", () -> executeActivityWebService(ssKey, activityId, processId, tenantId, 0, string.Empty, execObj -> execObj.startWork(execContext, true, forInitialStatus)));
    }

    public boolean executeOnEvent(String ssKey, int activityId, int processId, int tenantId, String dataId, boolean advanceProcess) {
        return executeWebService("ExecuteOnEvent", () -> executeActivityWebService(ssKey, activityId, processId, tenantId, 0, string.Empty, execObj -> execObj.startOnEvent(execContext, dataId, advanceProcess)));
    }

    public boolean executeSetEventFilters(String ssKey, int activityId, int processId, int tenantId) {
        return executeWebService("ActivityReset", () -> executeActivityWebService(ssKey, activityId, processId, tenantId, 0, string.Empty, execObj -> execObj.startActivityReset(execContext, activityId)));
    }

    public boolean executeActivitySchedule(String ssKey, int activityId, int processId, DateTime startDate) {
        return executeWebService("ExecuteActivitySchedule", () -> executeActivityWebService(ssKey, activityId, processId, 0, string.Empty, null, execObj -> execObj.startActivitySchedule(execContext, activityId, startDate)));
    }

    public boolean executeOnClose(String ssKey, int activityId, int processId, int tenantId, int userId, String locale, boolean advanceProcess, boolean skip) {
        return executeWebService("ExecuteOnClose", () -> executeActivityWebService(ssKey, activityId, processId, tenantId, 0, string.Empty, execObj -> execObj.startOnClose(execContext, advanceProcess, skip)));
    }

    private boolean executeWebService(String name, Runnable method, boolean isUnattended) {
        HeContext execContext = RuntimeEnvironment.getSystem().getRuntimeProperties().getInt("quarkus.http.server.timeout");
        if (execContext == null) {
            System.out.println("HeContext is null");
        } else {
            int timeout = DEFAULT_TIMEOUT;
            if (isUnattended) {
                timeout = SchedulerAutomaticActivitiesTimeout;
            }
            SetWebserviceTimeout(execContext, timeout);
            return method.run();
        }
        return false;
    }

    private void setContextInfo(HeContext execContext, int tenantId, int userId, String locale) {
        if (tenantId != 0) {
            execContext.Session.TenantId = tenantId;
        }
        if (userId != 0) {
            execContext.Session.UserId = userId;
        }
    }

    private boolean executeProcessWebService(String ssKey, int tenantId, int userId, String locale, Action<IProcess> processMethod) {
        ValidateToken(ssKey, tenantId);
        ObjectKey key = new ObjectKey(ssKey);
        IProcess execObj = AbstractProcess.getProcessDefinition(key, null);
        if (execObj != null) {
            setContextInfo(execContext, tenantId, userId, locale);
            return processMethod.accept(execObj);
        } else {
            throw new RuntimeException("Process '" + ssKey + "' isn't mapped to an object at Runtime");
        }
    }

    private boolean executeActivityWebService(HeContext execContext, String ssKey, int activityId, int processId, int tenantId, int userId, Action<IProcessActivity> activityMethod) {
        ValidateToken(ssKey, tenantId);
        ObjectKey key = new ObjectKey(ssKey);
        IProcessActivity execObj = AbstractProcess.getProcessActivityImplementation(processId, activityId, key, true, null);
        if (execObj != null) {
            setContextInfo(execContext, tenantId, userId, locale);
            return activityMethod.accept(execObj);
        } else {
            throw new RuntimeException("Activity '" + ssKey + "' isn't mapped to an object at Runtime");
        }
    }

    private void validateToken(HeContext execContext, int userId, int tenantId, String eSpaceKey) {
        // implementation of ValidateToken method
    }

    public static final int SCHEDULER_AUTOMATIC_ACTIVITIES_TIMEOUT = 1000;
    public static final int SCHEDULER_ACTIVITIES_TIMEOUT = 500;
}