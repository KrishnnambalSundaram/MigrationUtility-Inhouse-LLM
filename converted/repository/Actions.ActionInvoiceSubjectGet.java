package ssINV_InvoiceManagement_UI;

import io.quarkus.hibernate.orm.annotation.Entity;
import javax.inject.Inject;
import javax.interceptor.Intercepted;
import javax.interceptor.Interceptor;
import javax.persistence.*;
import java.util.List;

@Entity
@Table(name = "mss_invoice_subject")
@Interceptor
public class InvoiceSubject {

    @Id
    private int invoiceId;

    private String subject;

    public InvoiceSubject() {}

    public InvoiceSubject(int invoiceId, String subject) {
        this.invoiceId = invoiceId;
        this.subject = subject;
    }

    public static void get(HeContext heContext, int invoiceId, @Out String subject) {
        List<InvoiceSubject> subjects = heContext.session().query("select s from InvoiceSubject s where s.invoiceId = :invoiceId", Map.of("invoiceId", invoiceId)).getResultList();
        if (subjects != null && !subjects.isEmpty()) {
            subject = subjects.get(0).getSubject();
        }
    }

    public String getSubject() {
        return subject;
    }

    public static class ActionInvoiceSubjectGet {}

}