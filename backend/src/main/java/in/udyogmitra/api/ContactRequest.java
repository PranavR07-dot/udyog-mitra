package in.udyogmitra.api;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ContactRequest(
    @NotBlank @Size(max = 100) String name,
    @NotBlank @Email @Size(max = 150) String email,
    @NotBlank @Pattern(regexp = "[+0-9() -]{7,20}") String phone,
    @Size(max = 120) String focusArea,
    @NotBlank @Size(max = 2000) String message,
    @Size(max = 300) String website
) {}
