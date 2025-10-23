package ssINV_InvoiceManagement_UI;

import javax.enterprise.context.ApplicationScoped;
import javax.inject.Inject;
import javax.ws.rs.GET;
import javax.ws.rs.Path;
import javax.ws.rs.Produces;
import javax.ws.rs.core.MediaType;
import java.util.List;

@Path("/fulfilment-status-get")
@GET
@Produces(MediaType.APPLICATION_JSON)
@ApplicationScoped
public class Actions {

    @Inject
    private RsseSpaceINV_Fulfilment_BL.MssFulfilmentStatusGet mssFulfilmentStatusGet;

    public void ActionFulfilmentStatusGet(HeContext heContext, boolean outParamo_IsRunning, int outParamo_InvoicesTotal, int outParamo_InvoicesDone) {
        mssFulfilmentStatusGet.execute(heContext, outParamo_IsRunning, outParamo_InvoicesTotal, outParamo_InvoicesDone);
    }
}