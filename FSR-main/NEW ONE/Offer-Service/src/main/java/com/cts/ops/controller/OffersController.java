package com.cts.ops.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.cts.ops.entity.OffersEntity;
import com.cts.ops.model.OffersDto;
import com.cts.ops.service.OffersService;

import jakarta.validation.Valid;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/offers")
@CrossOrigin(origins = "*")
public class OffersController {
    @Autowired
    private OffersService offersService;

    @GetMapping("/")
    public List<OffersEntity> getAllOffers() {
        return offersService.getAllOffers();
    }
    
    @GetMapping("/active")
    public List<OffersEntity> getActiveOffers() {
        return offersService.getActiveOffers();
    }

    @GetMapping("/type/{type}")
    public List<OffersEntity> getOffersByType(@PathVariable String type) {
        return offersService.getOffersByType(type);
    }

    @PostMapping
    public OffersEntity createOffer(@Valid @RequestBody OffersDto dto) {
        return offersService.createOffer(dto);
    }
    
    @PutMapping("/d{i}")
    public OffersEntity updateOffer(@PathVariable int id, @Valid @RequestBody OffersDto dto) {
        return offersService.updateOffer(id, dto);

    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOffer(@PathVariable int id) {
        offersService.deleteOffer(id);
        return ResponseEntity.noContent().build();

    }
    
    @PostMapping(value = "", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<OffersEntity> createOfferWithImage(

        @RequestPart("data") @Valid OffersDto dto,
        @RequestPart("image") MultipartFile file) {
    	
    	System.out.println("Received: " + dto.toString());
    	System.out.println("File: " + file.getOriginalFilename());
    	
    	String imageUrl = offersService.storeImage(file);
        dto.setUrl(imageUrl);
        OffersEntity created = offersService.createOffer(dto);
        return ResponseEntity.ok(created);
    }
    
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<OffersEntity> updateOfferWithImage(
            @PathVariable int id,
            @RequestPart("data") @Valid OffersDto dto,
            @RequestPart(value = "image", required = false) MultipartFile file) {
        if (file != null && !file.isEmpty()) {
            String imageUrl = offersService.storeImage(file);
            dto.setUrl(imageUrl);
        }

        OffersEntity updated = offersService.updateOffer(id, dto);
        return ResponseEntity.ok(updated);

    }
     
     
     
}
 