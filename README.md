# API Tienda de Joyas

API REST para la tienda My Precious Spa que expone catálogo de joyas con paginación, filtros por precio/categoría/metal y respuestas con estructura HATEOAS. Incluye reporter de requests a archivo de log y consultas parametrizadas para proteger contra SQL Injection.

## Stack y requisitos
- Node.js 18+
- Express
- PostgreSQL 13+

## Puesta en marcha
1) Crear la base de datos con el script de [sql/setup.sql](sql/setup.sql).
2) Copiar `.env.example` a `.env` y definir credenciales de PostgreSQL y `PORT`.
3) Instalar dependencias con `npm install` (en Windows: `cmd /c npm install`).
4) Levantar en desarrollo con `npm run dev` o en producción con `npm start`.

## Endpoints principales
- `GET /joyas?limits=3&page=2&order_by=stock_ASC`: catálogo paginado y ordenable en formato HATEOAS.
- `GET /joyas/filtros?precio_min=25000&precio_max=30000&categoria=aros&metal=plata`: filtrado por parámetros seguros (consultas parametrizadas).

## Autora
Trabajo desarrollado por **Johanna Barrientos**. Desafio Latam 2026