package com.sena.crud.config;

import com.sena.crud.model.Aprendiz;
import com.sena.crud.model.Programa;
import com.sena.crud.repository.AprendizRepository;
import com.sena.crud.repository.ProgramaRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDate;
import java.util.List;

/**
 * Carga inicial de datos basada en db.json cuando las tablas están vacías.
 */
@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner cargarDatosIniciales(ProgramaRepository programaRepository,
                                           AprendizRepository aprendizRepository) {
        return args -> {
            if (programaRepository.count() == 0) {
                programaRepository.saveAll(List.of(
                        new Programa("Análisis y Desarrollo de Software", "ADSO", "Tecnólogo", 24, true),
                        new Programa("Desarrollo de Sistemas de Información", "DSI", "Técnico", 15, true)
                ));
            }

            if (aprendizRepository.count() == 0) {
                aprendizRepository.saveAll(List.of(
                        new Aprendiz("1001234567", "Juan David", "Pérez López", "juan.perez@example.com",
                                "3001234567", LocalDate.of(2003, 5, 15), "Neiva", "Activo"),
                        new Aprendiz("1002345678", "María Fernanda", "Gómez Ruiz", "maria.gomez@example.com",
                                "3109876543", LocalDate.of(2002, 8, 20), "Pitalito", "Activo"),
                        new Aprendiz("1003456789", "Andrés Felipe", "Rodríguez Díaz", "andres.rodriguez@example.com",
                                "3204567890", LocalDate.of(2004, 1, 10), "Neiva", "Inactivo")
                ));
            }
        };
    }
}
