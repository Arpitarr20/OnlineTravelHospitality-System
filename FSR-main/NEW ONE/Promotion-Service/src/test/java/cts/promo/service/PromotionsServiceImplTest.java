package cts.promo.service;

import cts.promo.entity.PromotionsEntity;
import cts.promo.model.PromotionsDto;
import cts.promo.repository.PromotionsRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import java.time.LocalDate;
import java.util.List;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PromotionsServiceImplTest {

    @Mock
    private PromotionsRepository promotionsRepository;

    @InjectMocks
    private PromotionsServiceImpl promotionsService;

    private PromotionsEntity samplePromotion;

    @BeforeEach
    void setUp() {
        samplePromotion = new PromotionsEntity();
        samplePromotion.setPromotionId(1);
        samplePromotion.setTitle("Festival Deal");
        samplePromotion.setDescription("Flat 30% off");
        samplePromotion.setDiscountAmount(30.0);
        samplePromotion.setValidFrom(LocalDate.now());
        samplePromotion.setValidTo(LocalDate.now().plusDays(7));
        samplePromotion.setApplicableFor("Flight");
        samplePromotion.setCouponCode("FLY30");
        samplePromotion.setUrl("http://localhost:8085/uploads/fly.jpg");

    }

    @Test
    void shouldReturnAllPromotions() {
        when(promotionsRepository.findAll()).thenReturn(List.of(samplePromotion));
        List<PromotionsEntity> result = promotionsService.getAllPromotions();
        assertThat(result).containsExactly(samplePromotion);
        verify(promotionsRepository, times(1)).findAll();
    }

    @Test
    void shouldCreatePromotion() {
        PromotionsDto dto = new PromotionsDto();
        dto.setTitle("Festival Deal");
        dto.setDescription("Flat 30% off");
        dto.setDiscountAmount(30.0);
        dto.setValidFrom(LocalDate.now());
        dto.setValidTo(LocalDate.now().plusDays(7));
        dto.setApplicableFor("Flight");
        dto.setCouponCode("FLY30");
        dto.setUrl("http://localhost:8085/uploads/fly.jpg");
        when(promotionsRepository.save(any(PromotionsEntity.class))).thenReturn(samplePromotion);
        PromotionsEntity saved = promotionsService.createPromotion(dto);
        assertThat(saved.getTitle()).isEqualTo(dto.getTitle());
        assertThat(saved.getCouponCode()).isEqualTo(dto.getCouponCode());
        assertThat(saved.getUrl()).isEqualTo(dto.getUrl());
        verify(promotionsRepository).save(any(PromotionsEntity.class));
    }

}
 