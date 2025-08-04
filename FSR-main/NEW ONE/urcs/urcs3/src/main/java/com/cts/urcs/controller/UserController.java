package com.cts.urcs.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import com.cts.urcs.appconfig.JwtUtility;
import com.cts.urcs.model.LoginDto;
import com.cts.urcs.model.UserDto;
import com.cts.urcs.service.UserService;

import lombok.extern.slf4j.Slf4j;

import com.cts.urcs.entity.User;
import com.cts.urcs.client.BookingServiceClient;
import com.cts.urcs.model.BookingDto;

@RestController
@RequestMapping("/user-api")
@Slf4j
public class UserController {

    @Autowired
    private UserService userService;
    
    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtility jwtUtility;

    @Autowired
    private BookingServiceClient bookingClient;

    @PostMapping("/users")
    public UserDto addUser(@RequestBody UserDto userDto) {
        return userService.addUser(userDto);
    }

    @GetMapping("/users/id/{userId}")
    public UserDto getUserById(@PathVariable int userId) {
        return userService.getUserById(userId);
    }

    @GetMapping("/users/email/{email}")
    public UserDto getUserByEmail(@PathVariable String email) {
        return userService.getUserByEmail(email);
    }
    
    @GetMapping("/users")
    public List<UserDto> getAllUsers() {
        return userService.getAllUsers();
    }

    @PutMapping("/users/{email}")
    public UserDto updateUser(@PathVariable String email, @RequestBody UserDto updatedUser) {
        return userService.updateUser(email, updatedUser);
    }

    @DeleteMapping("/users/{userId}")
    public String deleteUserById(@PathVariable int userId) {
        System.out.println(" DELETE request received for user ID: " + userId);
        return userService.deleteUserById(userId);
    }

    @PostMapping("/users/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody LoginDto login) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(login.getUsername(), login.getPassword()));

            User user = userService.getUserEntityByEmail(login.getUsername());
            String token = jwtUtility.generateToken(user);

            Map<String, String> response = new HashMap<>();
            response.put("token", token);
            response.put("message", "Login successful");

            return ResponseEntity.ok(response);
        } catch (BadCredentialsException ex) {
            throw new BadCredentialsException("Invalid username or password");
        }
    }

    // ✅ NEW METHOD: Fetch bookings by user ID from BookingService via Feign
    @GetMapping("/users/{userId}/bookings")
    public ResponseEntity<List<BookingDto>> getUserBookings(@PathVariable Long userId) {
        List<BookingDto> bookings = bookingClient.getBookingsByUserId(userId);
        return ResponseEntity.ok(bookings);
    }
}
