import javax.inject.Inject;

public class Actions {
    
    @Inject
    public void ActionPriceCapExplanationGet(HeContext heContext, String inParama_EanCode, String inParama_InvoiceNumber) {
        RsseSpaceINV_PriceCap_BL.MssPriceCapExplanationGet(heContext, inParama_EanCode, inParama_InvoiceNumber);
    }
}