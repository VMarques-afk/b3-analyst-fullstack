package com.b3analyst.api.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;


@Entity
@Table(name = "tb_ativos")
@Data
public class Ativo {

    @Id
    private String ticker;
    
    private String nome;
    private double precoAtual;
    private double dividendYield;
    private double precoLucro;
    private double dividendoAnualPago;
    private double dividendosMediosPrevisiveis;
    private double precoValoPatrimonial;
    

}