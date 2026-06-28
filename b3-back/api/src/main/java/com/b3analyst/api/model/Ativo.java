package com.b3analyst.api.model;

import java.math.BigDecimal;
import java.math.RoundingMode;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "tb_ativos")
public class Ativo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String ticker;
    private String nome;
    private Double precoAtual;
    private Double dividendYield;
    private Double precoLucro;
    private Double dividendoAnualPago;
    private Double dividendosMediosPrevisiveis;
    private Double precoValoPatrimonial;
    private Double precoTetoBazin;
    private Double margemSeguranca;
    private String statusDecisao;
    private Integer scoreOportunidade;

    @PrePersist
    @PreUpdate
    public void calcularMetricas() {
        // calculo do preco teto de bazin (dividendo / 0.06)
        if (this.dividendosMediosPrevisiveis != null && this.dividendosMediosPrevisiveis > 0) {
            this.precoTetoBazin = this.dividendosMediosPrevisiveis / 0.06;

            this.precoTetoBazin = BigDecimal.valueOf(this.precoTetoBazin)
                    .setScale(2, RoundingMode.HALF_UP).doubleValue();
        } else {
            this.precoTetoBazin = 0.0;
        }

        // calculo de margem de segurança em %
        if (this.precoAtual != null && this.precoAtual > 0 && this.precoTetoBazin > 0) {
            this.margemSeguranca = ((this.precoTetoBazin - this.precoAtual) / this.precoAtual) * 100;
            this.margemSeguranca = BigDecimal.valueOf(this.margemSeguranca)
                    .setScale(2, RoundingMode.HALF_UP).doubleValue();
        } else {
            this.margemSeguranca = -100.0;
        }

        // status de decisão e geração de score simples
        if (this.precoAtual <= this.precoTetoBazin) {
            if (this.margemSeguranca >= 20.0) {
                this.statusDecisao = "Forte Compra";
                this.scoreOportunidade = 90;
            } else {
                this.statusDecisao = "Aguardar / Neutro";
                this.scoreOportunidade = 60;
            }
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTicker() {
        return ticker;
    }

    public void setTicker(String ticker) {
        this.ticker = ticker;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Double getPrecoAtual() {
        return precoAtual;
    }

    public void setPrecoAtual(Double precoAtual) {
        this.precoAtual = precoAtual;
    }

    public Double getDividendYield() {
        return dividendYield;
    }

    public void setDividendYield(Double dividendYield) {
        this.dividendYield = dividendYield;
    }

    public Double getPrecoLucro() {
        return precoLucro;
    }

    public void setPrecoLucro(Double precoLucro) {
        this.precoLucro = precoLucro;
    }

    public Double getDividendoAnualPago() {
        return dividendoAnualPago;
    }

    public void setDividendoAnualPago(Double dividendoAnualPago) {
        this.dividendoAnualPago = dividendoAnualPago;
    }

    public Double getDividendosMediosPrevisiveis() {
        return dividendosMediosPrevisiveis;
    }

    public void setDividendosMediosPrevisiveis(Double dividendosMediosPrevisiveis) {
        this.dividendosMediosPrevisiveis = dividendosMediosPrevisiveis;
    }

    public Double getPrecoValoPatrimonial() {
        return precoValoPatrimonial;
    }

    public void setPrecoValoPatrimonial(Double precoValoPatrimonial) {
        this.precoValoPatrimonial = precoValoPatrimonial;
    }

    public Double getPrecoTetoBazin() {
        return precoTetoBazin;
    }

    public void setPrecoTetoBazin(Double precoTetoBazin) {
        this.precoTetoBazin = precoTetoBazin;
    }

    public Double getMargemSeguranca() {
        return margemSeguranca;
    }

    public void setMargemSeguranca(Double margemSeguranca) {
        this.margemSeguranca = margemSeguranca;
    }

    public String getStatusDecisao() {
        return statusDecisao;
    }

    public void setStatusDecisao(String statusDecisao) {
        this.statusDecisao = statusDecisao;
    }

    public Integer getScoreOportunidade() {
        return scoreOportunidade;
    }

    public void setScoreOportunidade(Integer scoreOportunidade) {
        this.scoreOportunidade = scoreOportunidade;
    }

}
