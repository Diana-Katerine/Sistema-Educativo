package com.sena.crud.repository;

import com.sena.crud.model.Programa;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repositorio JPA para la gestión de programas.
 */
@Repository
public interface ProgramaRepository extends JpaRepository<Programa, Long> {
}
