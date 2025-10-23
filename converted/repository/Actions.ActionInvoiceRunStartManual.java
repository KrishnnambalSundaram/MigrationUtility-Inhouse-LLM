package ssINV_InvoiceManagement_UI;

import javax.inject.Inject;
import javax.ws.rs.GET;
import javax.ws.rs.POST;
import javax.ws.rs.Path;
import javax.ws.rs.Produces;
import javax.ws.rs.core.MediaType;

import java.util.List;

@Entity
@Path("/actions")
public class Actions {

    @Path("/ActionInvoiceRunStartManual")
    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public void ActionInvoiceRunStartManual(@javax.inject.Inject HeContext heContext, 
                                               @javax.inject.Inject String inParama_InvoiceType, 
                                               @javax.inject.Inject Boolean inParama_IsFlexAllowed, 
                                               @javax.inject.Inject Integer inParama_AccountId, 
                                               @javax.inject.Inject Integer inParama_ContractGridConnectionId, 
                                               @javax.inject.Inject DateTime inParama_FinancialDate, 
                                               @javax.inject.Inject Boolean inParama_IsCorrection, 
                                               @javax.inject.Inject Integer inParama_ParentInvoiceId, 
                                               @javax.inject.Inject Integer inParama_UserId) {
        DownloadZipFile downloadZipFile = new DownloadZipFile();
        downloadZipFile.execute(inParama_InvoiceType, inParama_IsFlexAllowed, inParama_AccountId, inParama_ContractGridConnectionId, inParama_FinancialDate, inParama_IsCorrection, inParama_ParentInvoiceId, inParama_UserId);
    }
}