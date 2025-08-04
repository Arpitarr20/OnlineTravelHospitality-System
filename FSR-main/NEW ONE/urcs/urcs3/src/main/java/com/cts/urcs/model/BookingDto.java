package com.cts.urcs.model;
import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class BookingDto {

    
    private Long bookingId;

    
    private Long userId;

    
    private String type;

   
    private String status;

    
    private Long paymentId;
    private LocalDate bookingDate;

    private Long hotelId;
    private Integer roomsBooked;

    private Long flightId; // ✅ Only used if type == "Flight"
    
    @JsonProperty("packageId")
    private Long packageId;
    
}
