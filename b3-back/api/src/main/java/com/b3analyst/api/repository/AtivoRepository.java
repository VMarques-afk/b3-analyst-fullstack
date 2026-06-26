package com.b3analyst.api.repository;

import com.b3analyst.api.model.Ativo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


@Repository
public interface AtivoRepository extends JpaRepository<Ativo, String>{
    
}
