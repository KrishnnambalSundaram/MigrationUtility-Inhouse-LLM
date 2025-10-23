package resource;

import io.quarkus.hibernate.orm.panache.PanacheEntity;
import io.quarkus.runtime.Startup;
import io.quarkus.vertx.http.runtime.HttpServerConfig;
import javax.enterprise.context.ApplicationScoped;
import javax.enterprise.event.StartupEvent;
import javax.inject.Inject;
import javax.persistence.EntityManager;
import javax.transaction.Transactional;
import org.eclipse.microprofile.config.inject.ConfigProperty;

@Startup
@ApplicationScoped
public class Program {

    @Inject
    EntityManager entityManager;

    @ConfigProperty(name = "quarkus.datasource.jdbc.url")
    String jdbcUrl;

    @ConfigProperty(name = "quarkus.datasource.username")
    String username;

    @ConfigProperty(name = "quarkus.datasource.password")
    String password;

    void onStart(@Observes StartupEvent ev) {
        migrateDatabase();
        seedDatabase();
    }

    @Transactional
    void migrateDatabase() {
        // Migration logic here
    }

    @Transactional
    void seedDatabase() {
        // Seeding logic here
    }
}