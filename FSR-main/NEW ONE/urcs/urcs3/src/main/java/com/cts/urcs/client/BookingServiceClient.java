package com.cts.urcs.client;


import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.cts.urcs.model.BookingDto;

@FeignClient(name = "BOOKING-SERVICE" )
public interface BookingServiceClient {

    @GetMapping("/bookings/user/{userId}")
    List<BookingDto> getBookingsByUserId(@PathVariable("userId") Long userId);
}
