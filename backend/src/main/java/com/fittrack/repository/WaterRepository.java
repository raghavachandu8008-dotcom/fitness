package com.fittrack.repository;

import com.fittrack.entity.WaterIntake;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface WaterRepository extends JpaRepository<WaterIntake, Long> {
    List<WaterIntake> findByUserId(Long userId);
}
