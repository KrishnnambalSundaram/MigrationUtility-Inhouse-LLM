package service;

import java.util.concurrent.CompletableFuture;

public class NotificationService {
    public CompletableFuture<Void> sendAsync(String to, String subject, String message) {
        System.out.println("[NOTIFY] " + to + " :: " + subject);
        return CompletableFuture.completedFuture(null);
    }
}