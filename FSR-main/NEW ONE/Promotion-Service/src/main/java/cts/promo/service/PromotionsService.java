package cts.promo.service;

import cts.promo.entity.PromotionsEntity;
import cts.promo.model.PromotionsDto;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

public interface PromotionsService {
   
	List<PromotionsEntity> getAllPromotions();
    List<PromotionsEntity> getPromotionsByType(String type);
    String storeImage(MultipartFile file);
    PromotionsEntity createPromotion(PromotionsDto dto);
    PromotionsEntity getPromotionById(int id);
    PromotionsEntity updatePromotion(int id, PromotionsDto dto);
    void deletePromotion(int id);
    
}
