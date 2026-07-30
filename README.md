# Cotizador B2B Chekkos — cotiza.chekkosmx.com

Wizard de presupuesto B2B en Next.js 15. Captura leads calificados y los canaliza a WhatsApp + correo de ventas.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + componentes estilo shadcn/ui
- React Hook Form patterns + Zod
- Framer Motion
- Resend (correo) — opcional en local

## Requisitos

- Node.js 20+
- npm 10+

## Instalación

```bash
cd cotiza
npm install
cp .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número `wa.me` sin `+` (`5216648555275` = +52 1 664 855 5275) |
| `SALES_EMAIL` | Destino del lead por correo |
| `RESEND_API_KEY` | API key de [Resend](https://resend.com) |
| `RESEND_FROM_EMAIL` | Remitente verificado en Resend |
| `OPENWA_BASE_URL` | Base del gateway [OpenWA](https://www.open-wa.org/) (ej. `http://localhost:2785`) |
| `OPENWA_API_KEY` | API key (`X-API-Key`) |
| `OPENWA_SESSION_ID` | Sesión autenticada en OpenWA |
| `OPENWA_SALES_CHAT_ID` | Destino `5216648555275@c.us` |

Sin `RESEND_API_KEY`, el correo se registra en consola. Sin OpenWA configurado, se omite el envío API y el cliente sigue abriendo `wa.me`.

### WhatsApp vía OpenWA

Al enviar el lead, el API llama:

`POST {OPENWA_BASE_URL}/api/sessions/{sessionId}/messages/send-text`

con header `X-API-Key` y body `{ chatId, text }` ([docs](https://docs.open-wa.org/)). Además se abre `wa.me` para que el prospecto inicie el chat.

## Scripts

```bash
npm run dev      # desarrollo
npm run build    # producción
npm run start    # servir build
npm run lint     # ESLint
```

## Deploy

### Vercel (recomendado)

1. Importa este repositorio en Vercel
2. Configura las variables de entorno
3. Dominio: `cotiza.chekkosmx.com` (CNAME al deployment)
4. En Cloudflare DNS del dominio raíz: registro `cotiza` → Proxied o DNS only hacia Vercel

### Docker / Hetzner

```bash
cp .env.example .env.local   # completa valores
docker compose up -d --build
```

La imagen usa `output: "standalone"` de Next.js.

## Flujo

1. Categoría → 2. Cantidad → 3. Presupuesto → 4. Plazo → 5. Contacto → Resumen  
2. **Enviar por WhatsApp** abre `wa.me` y dispara `POST /api/lead` (fire-and-forget)

## Cumplimiento

- Checkbox obligatorio al aviso de privacidad (`/aviso-de-privacidad`)
- El texto legal es placeholder — debe reemplazarlo el cliente/abogado
- No hay base de datos; solo correo + WhatsApp

## Estructura

Ver carpetas `app/`, `components/wizard/`, `lib/`.

## Marca

- Logo: `public/brand/chekkosmx-logo.png`
- Tokens: `--color-primary` (#1A365D), `--color-accent` (#F85056) en `app/globals.css`
