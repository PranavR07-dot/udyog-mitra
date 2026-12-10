package in.udyogmitra.api;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(name = "appointments")
public class Appointment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 100) private String name;
    @Column(nullable = false, length = 150) private String email;
    @Column(nullable = false, length = 20) private String phone;
    @Column(nullable = false, length = 120) private String service;
    @Column(nullable = false) private LocalDate preferredDate;
    @Column(nullable = false) private LocalTime preferredTime;
    @Column(length = 1500) private String message;
    @Column(nullable = false, length = 20) private String status = "PENDING";
    @Column(nullable = false) private Instant createdAt = Instant.now();

    protected Appointment() {}
    public Appointment(AppointmentRequest request) {
        name = request.name().trim(); email = request.email().trim(); phone = request.phone().trim();
        service = request.service().trim(); preferredDate = request.preferredDate(); preferredTime = request.preferredTime();
        message = request.message() == null || request.message().isBlank() ? null : request.message().trim();
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getService() { return service; }
    public LocalDate getPreferredDate() { return preferredDate; }
    public LocalTime getPreferredTime() { return preferredTime; }
    public String getMessage() { return message; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
}
