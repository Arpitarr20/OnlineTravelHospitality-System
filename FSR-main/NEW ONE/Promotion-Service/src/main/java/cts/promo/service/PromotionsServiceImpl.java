package cts.promo.service;

import cts.promo.entity.PromotionsEntity;
import cts.promo.exception.PromotionNotFoundException;
import cts.promo.model.PromotionsDto;
import cts.promo.repository.PromotionsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
public class PromotionsServiceImpl implements PromotionsService {

    @Autowired
    private PromotionsRepository promotionsRepository;
    
    private static final String UPLOAD_DIR = "Uploads/";

    @Override
    public List<PromotionsEntity> getAllPromotions() {
        return promotionsRepository.findAll();

    }
    @Override
    public PromotionsEntity createPromotion(PromotionsDto dto) {
        PromotionsEntity entity = new PromotionsEntity();
        entity.setTitle(dto.getTitle());
        entity.setDescription(dto.getDescription());
        entity.setDiscountAmount(dto.getDiscountAmount());
        entity.setValidFrom(dto.getValidFrom());
        entity.setValidTo(dto.getValidTo());
        entity.setApplicableFor(dto.getApplicableFor());
        entity.setCouponCode(dto.getCouponCode());
        entity.setUrl(dto.getUrl());
        return promotionsRepository.save(entity);

    }
    
    @Override
    public PromotionsEntity updatePromotion(int id, PromotionsDto dto) {
        PromotionsEntity existing = promotionsRepository.findById(id)
                .orElseThrow(() -> new PromotionNotFoundException("Promotion with ID " + id + " not found"));
        existing.setTitle(dto.getTitle());
        existing.setDescription(dto.getDescription());
        existing.setDiscountAmount(dto.getDiscountAmount());
        existing.setValidFrom(dto.getValidFrom());
        existing.setValidTo(dto.getValidTo());
        existing.setApplicableFor(dto.getApplicableFor());
        existing.setCouponCode(dto.getCouponCode());
        existing.setUrl(dto.getUrl());
        return promotionsRepository.save(existing);
    }

    @Override
    public void deletePromotion(int id) {
        PromotionsEntity promo = promotionsRepository.findById(id)
                .orElseThrow(() -> new PromotionNotFoundException("Promotion with ID " + id + " not found"));
        promotionsRepository.delete(promo);
    }
         
    
    @Override
    public List<PromotionsEntity> getPromotionsByType(String type) {
        return promotionsRepository.findByApplicableFor(type);
    }

    @Override
    public PromotionsEntity getPromotionById(int id) {
       return promotionsRepository.findById(id)
               .orElseThrow(() -> new PromotionNotFoundException("Promotion with ID " + id + " not found"));
    }
    
    @Override
    public String storeImage(MultipartFile file) {
        try {
            File uploadDir = new File(UPLOAD_DIR);
            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }
            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(UPLOAD_DIR, filename);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
            return "http://localhost:8085/uploads/" + filename;
        } catch (IOException e) {
            throw new RuntimeException("Failed to store image", e);
        }
    }
    
}
