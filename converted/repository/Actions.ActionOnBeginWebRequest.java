import io.quarkus.hibernate.orm.jpa.entitymanager.JPAEntityManager;
import io.quarkus.hibernate.orm.jpa.entitymanager.JPAEntityManagerFactory;
import javax.enterprise.context.ApplicationScoped;
import javax.inject.Inject;
import java.util.List;

public class Actions {

    @Inject
    private JPAEntityManager entityManager;

    public static void actionOnBeginWebRequest(HeContext heContext) {
        // Implement logic here
    }

    public static class FuncActionOnBeginWebRequest {

        public static List<Object> execute(JPAEntityManagerFactory entityManagerFactory, HeContext heContext) throws Exception {
            // Implement logic here
            return null;
        }
    }
}