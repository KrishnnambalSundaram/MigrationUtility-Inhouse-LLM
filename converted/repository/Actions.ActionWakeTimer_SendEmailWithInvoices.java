package ssINV_InvoiceManagement_UI;

import io.quarkus.hibernate.orm.Entity;
import io.quarkus.hibernate.orm.Id;
import javax.persistence.Entity;

@Entity
public class ActionWakeTimer_SendEmailWithInvoices {
  
  public void execute(HeContext heContext) {
    RsseSpaceINV_Reporting_BL.MssWakeTimer_SendEmailWithInvoices.heContext = heContext;
    RsseSpaceINV_Reporting_BL.MssWakeTimer_SendEmailWithInvoices.execute();
  }
}