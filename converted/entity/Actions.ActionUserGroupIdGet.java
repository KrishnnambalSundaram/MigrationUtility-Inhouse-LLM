package ssINV_InvoiceManagement_UI;

import io.quarkus.hibernate.orm.jpa\Entity;
import javax.persistence.Query;
import javax.persistence.QueryHint;
import java.util.List;
import java.util.stream.Collectors;

@Entity(name = "ENUSER_GROUPEntity")
public class ENUSER_GROUPEntity {
    private String ssCode;

    public static List<ENUSER_GROUPEntity> findGroupByGroupName(String groupName) {
        // Query datasetqGetGroup
        try (EntityManager em = EntityManagerFactory.getEntityManager()) {
            Query query = em.createQuery("SELECT g FROM ENUSER_GROUPEntity g WHERE g.ssName = :groupName", ENUSER_GROUPEntity.class);
            query.setParameter("groupName", groupName);
            return query.getResultList();
        }
    }

    public static String getRecordByKey(ObjectKey key) {
        // Business
        try (EntityManager em = EntityManagerFactory.getEntityManager()) {
            Query query = em.createQuery("SELECT g FROM ENUSER_GROUPEntity g WHERE g.objectKey = :key", ENUSER_GROUPEntity.class);
            query.setParameter("key", key);
            return ((ENUSER_GROUPEntity) query.getResultList().get(0)).ssCode;
        }
    }

    public static class FuncActionUserGroupIdGet {

        @Query(name = "qGetGroup")
        public static List<RLGroupRecordList> datasetqGetGroup(
                HeContext heContext,
                int maxRecords,
                IterationMultiplicity multiplicity) {
            // Query Iterations: Never {-unbound-}
            // Uses binary data: False
            if (multiplicity == IterationMultiplicity.Never) {
                maxRecords = 1;
            }
            List<RLGroupRecordList> outParamList = em.createQuery("SELECT g FROM ENUSER_GROUPEntity g", RLGroupRecordList.class)
                    .setMaxRecords(maxRecords).getResultList();
            return outParamList;
        }

    }
}