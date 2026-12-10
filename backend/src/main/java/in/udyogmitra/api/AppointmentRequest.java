package in.udyogmitra.api;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import java.time.LocalTime;

public record AppointmentRequest(
    @NotBlank @Size(max = 100) String name,
    @NotBlank @Email @Size(max = 150) String email,
    @NotBlank @Pattern(regexp = "[+0-9() -]{7,20}") String phone,
    @NotBlank @Size(max = 120) String service,
    @NotNull @FutureOrPresent LocalDate preferredDate,
    @NotNull LocalTime preferredTime,
    @Size(max = 1500) String message,
    @Size(max = 300) String website
) {}
