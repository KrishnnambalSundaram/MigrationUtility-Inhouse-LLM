import io.quarkus.hibernate.orm.jpa\EntityManager;
import io.quarkus.hibernate.orm.jpa.HibernateEntityScanner;

import javax.inject.Inject;
import javax.persistence.*;
import java.util.List;

@EntityScanner(value = "io.quarkus.hibernate.orm.jpa.EntityScanner", type = Address.class)
public class Actions {

    @Inject
    private EntityManager entityManager;

    public static void actionFlexPricingCreate(HeContext heContext, int inParama_InvoiceId, byte[] outParamo_ExcelBinary, boolean outParamo_IsFound) {
        MssFlexPricingCreate mssFlexPricingCreate = new MssFlexPricingCreate();
        mssFlexPricingCreate.setHeContext(heContext);
        mssFlexPricingCreate.setInParama_InvoiceId(inParama_InvoiceId);

        RsseSpaceINV_Reporting_BL.MssFlexPricingCreate mssFlexPricingCreateBl = new RsseSpaceINV_Reporting_BL.MssFlexPricingCreate();
        mssFlexPricingCreateBl.setHeContext(heContext);
        mssFlexPricingCreateBl.setInParama_InvoiceId(inParama_InvoiceId);

        entityManager.persist(mssFlexPricingCreateBl);

        outParamo_ExcelBinary = mssFlexPricingCreateBl.getOutParamo_ExcelBinary();
        outParamo_IsFound = mssFlexPricingCreateBl.getOutParamo_IsFound();
    }
}