# Sistema Institucional (Aprendices y Programas)

Aplicación web bajo arquitectura por capas:
- **Capa de Presentación (`front-end/`)**: HTML, CSS y JavaScript puro consumiendo la API REST con `fetch`.
- **Capa de Lógica y API REST (`src/`)**: Java con Spring Boot (`controller`, `service`, `repository`, `model`, `config`).
- **Capa de Datos (`docker-compose.yml`)**: PostgreSQL en contenedor Docker con volumen persistente.

## 1. Configurar variables de entorno

Copia `.env.example` a `.env` (si aún no existe) y completa los valores:

```env
DB_HOST=localhost
DB_PORT=5433
DB_NAME=api_productos_db
DB_USER=api_user
DB_PASSWORD=abcd1234

POSTGRES_DB=api_productos_db
POSTGRES_USER=api_user
POSTGRES_PASSWORD=abcd1234
```

## 2. Levantar PostgreSQL con Docker

Ejecuta desde la raíz del proyecto:

```bash
docker compose --env-file .env up -d
```

Para verificar que el contenedor está corriendo:

```bash
docker ps
```

## 3. Ejecutar el backend (Spring Boot)

### En Windows (PowerShell o CMD)

```powershell
.\mvnw.cmd spring-boot:run
```

### En Linux / macOS

```bash
chmod +x mvnw
./mvnw spring-boot:run
```

El servidor quedará disponible en `http://localhost:8080`.
Al iniciar con las tablas vacías, `DataInitializer` carga automáticamente los registros iniciales de `programas` y `aprendices` definidos en el modelo original de `db.json`.

## 4. Abrir el cliente web

Abre el archivo `front-end/index.html` directamente en tu navegador (o mediante una extensión como Live Server).

## 5. Endpoints disponibles

- `GET /health` — Verificación de estado del servidor.
- `GET /api/aprendices` — Listar aprendices.
- `GET /api/aprendices/{id}` — Obtener aprendiz por ID.
- `GET /api/aprendices/buscar?texto=...` — Buscar aprendices por nombres, apellidos o documento (`@Query`).
- `POST /api/aprendices` — Crear aprendiz.
- `PUT /api/aprendices/{id}` — Actualizar aprendiz.
- `DELETE /api/aprendices/{id}` — Eliminar aprendiz.
- `GET /api/programas` — Listar programas.
- `GET /api/programas/{id}` — Obtener programa por ID.
- `POST /api/programas` — Crear programa.
- `PUT /api/programas/{id}` — Actualizar programa.
- `DELETE /api/programas/{id}` — Eliminar programa.
