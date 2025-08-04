package cts.promo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import cts.promo.entity.PromotionsEntity;

import java.util.List;

public interface PromotionsRepository extends JpaRepository<PromotionsEntity, Integer> {
   List<PromotionsEntity> findByApplicableFor(String applicableFor);
}