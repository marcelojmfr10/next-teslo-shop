# 05-teslo-shop

E-commerce full-stack: catálogo, carrito, checkout con PayPal y panel admin.

## Stack

- Next.js 16.2.10
- React 19.2.4
- TypeScript 5
- Tailwind CSS 4
- Zustand 5.0.14
- Prisma 7.8.0
- PostgreSQL (pg) 8.22.0
- Zod 4.4.3
- NextAuth 5.0.0-beta.31
- React Hook Form 7.82.0

## Arquitectura

- Lecturas y mutaciones vía Server Actions + Prisma/PostgreSQL.
- Carrito y dirección en Zustand; formularios con react-hook-form; imágenes en Cloudinary.

### Estructura

| Ruta | Contenido |
|---|---|
| `app/(shop)/` | Tienda, carrito, checkout, órdenes, perfil, admin |
| `app/auth/` | Login y registro |
| `app/actions/` | Server Actions por dominio |
| `app/components/` | UI compartida |
| `app/api/` | NextAuth y órdenes PayPal |
| `app/auth.config.ts · proxy.ts` | NextAuth y protección |
| `prisma/ · app/seed/` | Modelos y datos iniciales |

## Puesta en marcha

```bash
pnpm install
cp .env.template .env   # completar valores
pnpm exec prisma migrate dev
pnpm run seed
pnpm run dev
```

### Variables de entorno

Definidas a partir de `.env.template`:

- `DB_USER`
- `DB_NAME`
- `DB_PASSWORD`
- `AUTH_SECRET`
- `NEXT_PUBLIC_PAYPAL_CLIENT_ID`
- `PAYPAL_SECRET`
- `CLOUDINARY_URL`
- `DATABASE_URL`

## Scripts

| Comando | Ejecuta |
|---|---|
| `pnpm run dev` | `next dev` |
| `pnpm run build` | `pnpm run prisma:deploy && next build` |
| `pnpm start` | `next start` |
| `pnpm run lint` | `eslint` |
| `pnpm run prisma:deploy` | `pnpm dlx prisma migrate deploy && prisma generate` |
| `pnpm run seed` | `tsx app/seed/seed-database.ts` |

## Notas

- `build` ejecuta `prisma migrate deploy` contra la base configurada.
