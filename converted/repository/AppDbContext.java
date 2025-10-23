package repository;

import javax.enterprise.context.ApplicationScoped;
import javax.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import javax.transaction.Transactional;
import java.util.List;

@ApplicationScoped
public class AppDbContext {

    @PersistenceContext
    EntityManager entityManager;

    public List<User> getUsers() {
        return entityManager.createQuery("SELECT u FROM User u", User.class).getResultList();
    }

    public List<Account> getAccounts() {
        return entityManager.createQuery("SELECT a FROM Account a", Account.class).getResultList();
    }

    public List<Transaction> getTransactions() {
        return entityManager.createQuery("SELECT t FROM Transaction t", Transaction.class).getResultList();
    }

    public List<Loan> getLoans() {
        return entityManager.createQuery("SELECT l FROM Loan l", Loan.class).getResultList();
    }

    public List<AuditLog> getAuditLogs() {
        return entityManager.createQuery("SELECT al FROM AuditLog al", AuditLog.class).getResultList();
    }

    @Transactional
    public void seed() {
        if (!getUsers().isEmpty()) return;

        User admin = new User("Admin", "admin@bank.com", "Admin", BCrypt.hashpw("Admin@123", BCrypt.gensalt()));
        User officer = new User("Officer One", "officer@bank.com", "Officer", BCrypt.hashpw("Officer@123", BCrypt.gensalt()));
        User cust1 = new User("Alice", "alice@demo.com", "Customer", BCrypt.hashpw("Password1!", BCrypt.gensalt()));
        User cust2 = new User("Bob", "bob@demo.com", "Customer", BCrypt.hashpw("Password1!", BCrypt.gensalt()));
        
        entityManager.persist(admin);
        entityManager.persist(officer);
        entityManager.persist(cust1);
        entityManager.persist(cust2);

        Account acc1 = new Account("SB-1001", "Savings", 50000.0, cust1.getId());
        Account acc2 = new Account("CR-2001", "Current", 120000.0, cust2.getId());
        
        entityManager.persist(acc1);
        entityManager.persist(acc2);

        entityManager.persist(new Transaction(acc1.getId(), "Credit", 50000.0, "Initial Deposit"));
        entityManager.persist(new Transaction(acc2.getId(), "Credit", 120000.0, "Initial Deposit"));
        entityManager.persist(new Loan(250000.0, 24, "Pending", cust1.getId()));
        entityManager.persist(new AuditLog("System", "Seed", "Initial seed"));
    }
}