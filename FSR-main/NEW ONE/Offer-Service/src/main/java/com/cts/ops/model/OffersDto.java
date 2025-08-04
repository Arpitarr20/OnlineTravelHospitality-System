package com.cts.ops.model;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonInclude;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OffersDto {

    @NotBlank(message = "Title is mandatory")
    @Size(min = 3, message = "Title must be at least 3 characters long")
    private String title;
    @NotBlank(message = "Description is mandatory")
    private String description;

    @Positive(message = "Discount must be a positive value")
    private double discountAmount;

    @NotNull(message = "Start date is required")
    @FutureOrPresent(message = "Start date cannot be in the past")
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd")
    private LocalDate startDate;

    @NotNull(message = "End date is required")
    @Future(message = "End date must be in the future")
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd")
    private LocalDate endDate;

    @NotBlank(message = "ApplicableTo is required (Hotel/Flight/Package)")
    private String applicableTo;
    
    @NotBlank(message = "Coupon Code is required (Hotel/Flight/Package)")
    private String couponCode;
    
    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String Url;
}
 