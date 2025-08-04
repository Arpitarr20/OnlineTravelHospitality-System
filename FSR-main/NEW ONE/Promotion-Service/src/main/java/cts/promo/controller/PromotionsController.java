package cts.promo.controller;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.MediaType;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import org.springframework.web.multipart.MultipartFile;

import cts.promo.entity.PromotionsEntity;

import cts.promo.model.PromotionsDto;

import cts.promo.service.PromotionsService;

import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/promotions")
@CrossOrigin(origins = "*")
public class PromotionsController {

    @Autowired
    private PromotionsService promotionsService;

    @GetMapping("/")
    public List<PromotionsEntity> getAllPromotions() {
        return promotionsService.getAllPromotions();
    }

    @GetMapping("/type/{type}")
    public List<PromotionsEntity> getPromotionsByType(@PathVariable String type) {
        return promotionsService.getPromotionsByType(type);
    }

    @PostMapping
    public PromotionsEntity createPromotion(@Valid @RequestBody PromotionsDto dto) {
        return promotionsService.createPromotion(dto);
    }

    @PostMapping(value = "/with-image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<PromotionsEntity> createPromotionWithImage(
            @RequestPart("data") @Valid PromotionsDto dto,
            @RequestPart("image") MultipartFile file) {
        System.out.println("Received: " + dto.toString());
        System.out.println("File: " + file.getOriginalFilename());
        String imageUrl = promotionsService.storeImage(file);
        dto.setUrl(imageUrl);
        PromotionsEntity created = promotionsService.createPromotion(dto);
        return ResponseEntity.ok(created);
    }
    
    @PutMapping("/{id}")
    public PromotionsEntity updatePromotion(
            @PathVariable int id,
            @Valid @RequestBody PromotionsDto dto) {
        return promotionsService.updatePromotion(id, dto);
    }

    @PutMapping(value = "/with-image/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<PromotionsEntity> updatePromotionWithImage(
            @PathVariable int id,
            @RequestPart("data") @Valid PromotionsDto dto,
            @RequestPart(value = "image", required = false) MultipartFile file) {
        if (file != null && !file.isEmpty()) {
            String imageUrl = promotionsService.storeImage(file);
            dto.setUrl(imageUrl);
        }
        PromotionsEntity updated = promotionsService.updatePromotion(id, dto);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePromotion(@PathVariable int id) {
        promotionsService.deletePromotion(id);
        return ResponseEntity.noContent().build();
    }

}
 