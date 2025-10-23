import io.quarkus.hibernate.orm.jpa.EntityManager;
import io.quarkus.hibernate.orm.jpa.EntityManagerFactory;
import io.quarkus.hibernate.orm.jpa.Query;
import io.quarkus.hibernate.orm.jpa.QueryResult;

public class Actions {

    public static void actionStyleOptionsSet(HeContext heContext, String inParama_Format, String inParama_FillColor, String inParama_HorizontalAlignment, String inParama_VerticalAlignment, int inParama_RotationAngle, RCst_FontRecord inParama_Font, out RCst_StyleRecord outParamo StyloOptionsData) {
        EntityManagerFactory entityManagerFactory = HeContext.getEntityManagerFactory();
        EntityManager entityManager = entityManagerFactory.createEntityManager();

        Query<RCst_StyleRecord> query = entityManager.createQuery("SELECT styleOptions FROM RCst_StyleRecord styleOptions", RCst_StyleRecord.class);
        query.setParameter("format", inParama_Format);
        query.setParameter("fillColor", inParama_FillColor);
        query.setParameter("horizontalAlignment", inParama_HorizontalAlignment);
        query.setParameter("verticalAlignment", inParama_VerticalAlignment);
        query.setParameter("rotationAngle", inParama_RotationAngle);
        query.setParameter("font", inParama_Font);

        QueryResult<RCst_StyleRecord> result = query.getResultList();
        RCst_StyleRecord styleOptionsData = (RCst_StyleRecord) result.getSingleResult();

        outParamo_StyloOptionsData = styleOptionsData;
    }
}