package com.b3analyst.api.controller;

import com.b3analyst.api.model.Ativo;
import com.b3analyst.api.repository.AtivoRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController // avisa que tem rotas http
@RequestMapping("/api/ativos") // define URL base das rotas do controller
@CrossOrigin(origins = "http://localhost:5173") // escudo de cros permite que o react converse com a API
@RequiredArgsConstructor 

public class AtivoController {

    
    private AtivoRepository repository;

    @GetMapping
    public List<Ativo> listarTodos() {
        return repository.findAll();
    }

    @PostMapping
    public Ativo salvarNovo(@RequestBody Ativo novoAtivo) {

        return repository.save(novoAtivo);
    }

}
