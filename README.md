# API Tienda de Joyas

API REST en Node.js + Express + PostgreSQL con paginacion, filtros y estructura HATEOAS para la tienda My Precious Spa.

## Requisitos previos
- Node.js 18+
- PostgreSQL 13+

## Configuracion
1. Clonar/abrir el proyecto.
2. Crear base de datos y tabla (psql):
   ```sql
   \i sql/setup.sql
   ```
3. Copiar `.env.example` a `.env` y ajustar credenciales de PostgreSQL.
4. Instalar dependencias:
   ```bash
   cmd /c npm install
   ```

## Uso
- Desarrollo: `npm run dev`
- Produccion: `npm start`

La API usa el puerto definido en `PORT` (default 3000).

### Rutas
- `GET /joyas?limits=3&page=2&order_by=stock_ASC`
  - Responde con estructura HATEOAS de las joyas, soporta paginacion y orden.
- `GET /joyas/filtros?precio_min=25000&precio_max=30000&categoria=aros&metal=plata`
  - Devuelve joyas filtradas usando consulta parametrizada.

## Middleware de reportes
Cada request se registra en `logs/requests.log` (se crea automaticamente) indicando metodo, ruta y timestamp.

## Notas
- Las consultas usan parametros en `/joyas/filtros` para evitar SQL Injection.
- Usa `try/catch` y middleware de errores para respuestas controladas.
