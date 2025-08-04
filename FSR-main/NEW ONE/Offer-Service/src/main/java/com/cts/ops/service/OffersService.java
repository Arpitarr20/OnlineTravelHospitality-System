package com.cts.ops.service;

import com.cts.ops.entity.OffersEntity;
import com.cts.ops.model.OffersDto;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

public interface OffersService {
   
	List<OffersEntity> getAllOffers();
    List<OffersEntity> getActiveOffers();
    List<OffersEntity> getOffersByType(String type);
    String storeImage(MultipartFile file);
    OffersEntity createOffer(OffersDto dto);
    OffersEntity getOfferById(int id);
    OffersEntity updateOffer(int id, OffersDto dto);
    void deleteOffer(int id);
    
    
}