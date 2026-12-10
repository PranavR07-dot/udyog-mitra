package in.udyogmitra.api;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "inquiries")
public class Inquiry {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 100) private String name;
    @Column(nullable = false, length = 150) private String email;
    @Column(nullable = false, length = 20) private String phone;
    @Column(length = 120) private String focusArea;
    @Column(nullable = false, length = 2000) private String message;
    @Column(nullable = false) private Instant createdAt = Instant.now();

    protected Inquiry() {}
    public Inquiry(ContactRequest request) {
        name = request.name().trim(); email = request.email().trim(); phone = request.phone().trim();
        focusArea = request.focusArea() == null || request.focusArea().isBlank() ? null : request.focusArea().trim();
        message = request.message().trim();
    }
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getFocusArea() { return focusArea; }
    public String getMessage() { return message; }
    public Instant getCreatedAt() { return createdAt; }
}
