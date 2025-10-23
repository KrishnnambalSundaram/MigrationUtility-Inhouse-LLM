import io.quarkus.hibernate.orm.entity.Entity;
import io.quarkus.hibernate.orm.jpa.EntityManager;
import io.quarkus.hibernate.orm.jpa.QueryResult;
import org.hibernate.HibernateException;
import org.jboss.logging.Logger;

import javax.inject.Inject;
import javax.transaction.Transactional;
import java.util.List;

@Entity
public class FulfillmentCheckCanStart {

    private boolean resFulfilmentStart_outParamo_IsRunning = false;
    private boolean resFulfilmentStart_outParamo_IsStarted = false;
    private String errorHandlerAllExceptions_ExceptionMessage = "";
    private boolean resCheckCanStartFulfillmentRunRole_outParamHasRole = false;

    public FulfillmentCheckCanStart() {
        // Init method is not needed in Java
    }
}