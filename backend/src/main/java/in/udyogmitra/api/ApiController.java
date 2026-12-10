package in.udyogmitra.api;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.List;

@RestController
@RequestMapping("/api")
public class ApiController {
    private final InquiryRepository inquiries;
    private final AppointmentRepository appointments;
    private final NotificationService notifications;
    private final String adminKey;

    public ApiController(InquiryRepository inquiries, AppointmentRepository appointments, NotificationService notifications,
            @Value("${app.admin.api-key:}") String adminKey) {
        this.inquiries = inquiries; this.appointments = appointments; this.notifications = notifications; this.adminKey = adminKey;
    }

    @PostMapping("/contact")
    @ResponseStatus(HttpStatus.CREATED)
    public Receipt contact(@Valid @RequestBody ContactRequest request) {
        if (request.website() != null && !request.website().isBlank()) return new Receipt("received");
        Inquiry saved = inquiries.save(new Inquiry(request));
        notifications.send("Website enquiry — " + request.name(),
                "Name: " + request.name() + "\nEmail: " + request.email() + "\nPhone: " + request.phone()
                        + "\nFocus area: " + (request.focusArea() == null ? "Not selected" : request.focusArea())
                        + "\n\n" + request.message(), request.email());
        return new Receipt("received");
    }

    @PostMapping("/appointments")
    @ResponseStatus(HttpStatus.CREATED)
    public Receipt appointment(@Valid @RequestBody AppointmentRequest request) {
        if (request.website() != null && !request.website().isBlank()) return new Receipt("received");
        appointments.save(new Appointment(request));
        notifications.send("Appointment request — " + request.name(),
                "Name: " + request.name() + "\nEmail: " + request.email() + "\nPhone: " + request.phone()
                        + "\nService: " + request.service() + "\nPreferred: " + request.preferredDate() + " at " + request.preferredTime()
                        + " IST\n\n" + (request.message() == null ? "" : request.message()), request.email());
        return new Receipt("received");
    }

    @GetMapping("/admin/inquiries")
    public List<Inquiry> inquiryList(@RequestHeader(value = "X-Admin-Key", required = false) String key) {
        authorize(key); return inquiries.findAll();
    }

    @GetMapping("/admin/appointments")
    public List<Appointment> appointmentList(@RequestHeader(value = "X-Admin-Key", required = false) String key) {
        authorize(key); return appointments.findAll();
    }

    private void authorize(String supplied) {
        if (adminKey == null || adminKey.isBlank() || supplied == null
                || !MessageDigest.isEqual(adminKey.getBytes(StandardCharsets.UTF_8), supplied.getBytes(StandardCharsets.UTF_8))) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Unauthorized");
        }
    }

    public record Receipt(String status) {}
}
