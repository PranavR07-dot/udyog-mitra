package in.udyogmitra.api;

import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class NotificationService {
    private final ObjectProvider<JavaMailSender> mailSender;
    private final boolean enabled;
    private final String recipient;

    public NotificationService(ObjectProvider<JavaMailSender> mailSender,
            @Value("${app.mail.enabled:false}") boolean enabled,
            @Value("${app.mail.to:udyogmitra.coe@gmail.com}") String recipient) {
        this.mailSender = mailSender; this.enabled = enabled; this.recipient = recipient;
    }

    public void send(String subject, String body, String replyTo) {
        if (!enabled) return;
        JavaMailSender sender = mailSender.getIfAvailable();
        if (sender == null) return;
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(recipient); message.setSubject(subject); message.setText(body); message.setReplyTo(replyTo);
            sender.send(message);
        } catch (RuntimeException ignored) {
            // Database submission remains successful if the SMTP service is temporarily unavailable.
        }
    }
}
