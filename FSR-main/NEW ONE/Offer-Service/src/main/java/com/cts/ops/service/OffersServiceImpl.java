package com.cts.ops.service;

import com.cts.ops.entity.OffersEntity;
import com.cts.ops.model.OffersDto;
import com.cts.ops.repository.OffersRepository;
import com.cts.ops.exception.OfferNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
public class OffersServiceImpl implements OffersService {

    @Autowired
    private OffersRepository offersRepository;

    private static final String UPLOAD_DIR = "Uploads/";

    @Override
    public List<OffersEntity> getAllOffers() {
        return offersRepository.findAll();
    }

    @Override
    public List<OffersEntity> getActiveOffers() {
        LocalDate today = LocalDate.now();
        return offersRepository.findByStartDateBeforeAndEndDateAfter(today, today);
    }

    @Override
    public List<OffersEntity> getOffersByType(String type) {
        return offersRepository.findByApplicableTo(type);
    }

    @Override
    public OffersEntity createOffer(OffersDto dto) {
        OffersEntity entity = new OffersEntity();
        entity.setTitle(dto.getTitle());
        entity.setDescription(dto.getDescription());
        entity.setDiscountAmount(dto.getDiscountAmount());
        entity.setStartDate(dto.getStartDate());
        entity.setEndDate(dto.getEndDate());
        entity.setApplicableTo(dto.getApplicableTo());
        entity.setCouponCode(dto.getCouponCode());
        entity.setUrl(dto.getUrl());
        return offersRepository.save(entity);
    }

    @Override
    public OffersEntity updateOffer(int id, OffersDto dto) {
        OffersEntity existing = offersRepository.findById(id)
                .orElseThrow(() -> new OfferNotFoundException("Offer with ID " + id + " not found"));
        existing.setTitle(dto.getTitle());
        existing.setDescription(dto.getDescription());
        existing.setDiscountAmount(dto.getDiscountAmount());
        existing.setStartDate(dto.getStartDate());
        existing.setEndDate(dto.getEndDate());
        existing.setApplicableTo(dto.getApplicableTo());
        existing.setCouponCode(dto.getCouponCode());
        existing.setUrl(dto.getUrl());
        return offersRepository.save(existing);
    }

    @Override
    public void deleteOffer(int id) {
        OffersEntity offer = offersRepository.findById(id)
                .orElseThrow(() -> new OfferNotFoundException("Offer with ID " + id + " not found"));
        offersRepository.delete(offer);
    }

    @Override
    public OffersEntity getOfferById(int id) {
        return offersRepository.findById(id)
                .orElseThrow(() -> new OfferNotFoundException("Offer with ID " + id + " not found"));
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
            return "http://localhost:8084/uploads/" + filename;
        } catch (IOException e) {
            throw new RuntimeException("Failed to store image", e);
        }
    }

}
 