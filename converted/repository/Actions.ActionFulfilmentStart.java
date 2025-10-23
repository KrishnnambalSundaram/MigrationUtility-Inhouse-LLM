public class Actions {

    public static void actionFulfilmentStart(HeContext heContext, boolean[] outParamo_IsRunning, boolean[] outParamo_IsStarted) {
        FulfillmentCheckCanStart.fulfillmentCheckCanStart(heContext, outParamo_IsRunning[0], outParamo_IsStarted[0]);
    }
}