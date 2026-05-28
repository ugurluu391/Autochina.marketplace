# AutoChina AI 🚗⚡

Azərbaycan üçün **AI-powered Çin avtomobil ehtiyat hissələri marketplace** platforması.
Dark premium futuristic UI · Glassmorphism · Next.js 15 · Production-ready.

---

## ⚡ Sürətli başlanğıc (lokal)

```bash
npm install
npm run dev
```

Açır: **http://localhost:3000**

> 💡 Layihə **DB olmadan dərhal işləyir** — bütün UI mock data ilə görünür.
> Real verilənlər bazası yalnız auth və real məhsul saxlama üçün lazımdır (aşağıya bax).

---

## 🛢 Tam quraşdırma (verilənlər bazası ilə)

```bash
# 1. Asılılıqlar
npm install

# 2. Environment
cp .env.example .env

# 3. AUTH_SECRET generasiya et və .env-ə yaz
openssl rand -base64 32

# 4. DATABASE_URL-i .env-də doldur (Neon / Supabase / Vercel Postgres)

# 5. Schema-nı DB-yə tətbiq et
npm run db:push

# 6. Başlanğıc datası (10 marka + 8 kateqoriya)
npm run db:seed

# 7. İşə sal
npm run dev
```

---

## 🟢 Replit-də işə salma

1. Replit-də **"Import from GitHub"** və ya ZIP yüklə.
2. Replit avtomatik `nodejs-20` + `postgresql-16` modullarını yükləyir (`.replit` faylından).
3. **Secrets** (🔒 menyusu) bölməsinə əlavə et:
   - `DATABASE_URL` — Replit PostgreSQL avtomatik verir, və ya Neon/Supabase istifadə et
   - `AUTH_SECRET` — `openssl rand -base64 32` nəticəsi
   - `AUTH_URL` — Replit URL-in (məs: `https://autochina.username.repl.co`)
   - Cloudinary açarları (şəkil yükləmə üçün)
4. Shell-də bir dəfə işlət:
   ```bash
   npm install
   npm run db:push && npm run db:seed
   ```
5. **Run** düyməsinə bas → `npm run dev` işə düşür.

> DB olmadan da Run edə bilərsən — UI mock data ilə görünəcək.

---

## 📦 Texnologiya Stack-ı

| Sahə | Texnologiya |
|------|-------------|
| Framework | Next.js 15 (App Router) + React 19 |
| Dil | TypeScript |
| Stil | TailwindCSS + design token-lər |
| Animasiya | Framer Motion |
| UI pattern | shadcn/ui (cva + cn) |
| ORM | Prisma |
| DB | PostgreSQL |
| Auth | NextAuth (Auth.js v5) |
| Şəkil | Cloudinary |
| Deploy | Vercel / Replit / Cloudrun |

---

## 📁 Folder Strukturu

```
autochina-ai/
├── .replit                 # Replit run config
├── replit.nix              # Replit Nix asılılıqları
├── .env.example
├── package.json
├── tailwind.config.ts      # ⚠️ Design token-lər
├── next.config.mjs
├── tsconfig.json
├── prisma/
│   ├── schema.prisma       # Tam data modeli
│   └── seed.ts             # Başlanğıc datası
└── src/
    ├── app/
    │   ├── globals.css            # ⚠️ Design token-lər — DƏYİŞMƏYİN
    │   ├── layout.tsx             # Fontlar + root
    │   ├── page.tsx               # Landing page
    │   ├── loading.tsx
    │   ├── not-found.tsx
    │   ├── (auth)/login/          # Daxil ol
    │   ├── (auth)/register/       # Qeydiyyat
    │   ├── marketplace/           # Marketplace
    │   │   └── [slug]/            # Məhsul detalları (dynamic)
    │   ├── seller/[id]/           # Satıcı profili
    │   ├── dashboard/             # İstifadəçi paneli
    │   ├── admin/                 # Admin paneli
    │   └── api/auth/[...nextauth] # NextAuth route
    ├── components/
    │   ├── ui/             # Button, Card, Badge, Input, Pill, StatCard
    │   ├── layout/         # Navbar, Footer, AuthShell, DashSidebar
    │   ├── sections/       # Hero, Brands, Featured, AI, Testimonials, Pricing, FAQ
    │   └── marketplace/    # ProductCard, SearchBar, Filters, ProductGrid
    ├── lib/                # prisma, auth, utils
    ├── data/               # mock data (dev fallback)
    ├── types/              # TypeScript tiplər
    └── hooks/
```

---

## 🔐 Authentication

Tam auth sistemi NextAuth (Auth.js v5) üzərində qurulub:

- **Register / Login** — server action-lar (`src/lib/actions/auth-actions.ts`), Zod validasiyası
- **JWT session** — `httpOnly` cookie-lər (Auth.js avtomatik idarə edir), şifrələr bcrypt ilə hash-lənir (cost 12)
- **Google login** — OAuth provider
- **Role-based access** — USER / SELLER / ADMIN
- **Middleware guard** — `src/middleware.ts` (Edge-safe, qorunan route-ları yoxlayır)
- **Server-side guard** — dashboard/admin səhifələrində `auth()` (defense in depth)
- **Rate limiting** — login/register-də 5 cəhd/dəqiqə (`src/lib/rate-limit.ts`)

### Google OAuth quraşdırma

1. [Google Cloud Console](https://console.cloud.google.com) → **APIs & Services → Credentials**
2. **Create OAuth client ID** → Web application
3. Authorized redirect URI əlavə et:
   - Lokal: `http://localhost:3000/api/auth/callback/google`
   - Production: `https://domenin.com/api/auth/callback/google`
4. Client ID və Secret-i `.env`-ə yaz (`AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`).

### Admin yaratmaq

Qeydiyyatdan sonra DB-də role-u dəyiş:
```bash
npm run db:studio   # Prisma Studio aç, user → role: ADMIN
```

> ⚠️ **Rate limiting** hazırda in-memory-dir (tək instans üçün). Production multi-instans deploy-da [Upstash Redis](https://upstash.com) istifadə edin.

---



Bütün rəng / font / gölgə / gradient token-ləri **`src/app/globals.css`** və **`tailwind.config.ts`**-də mərkəzləşib. Yeni komponentlər **yalnız** bu token-lərdən istifadə edir. Mövcud UI **dəyişdirilmir** — yalnız genişləndirilir.

---

## 🚀 Vercel deploy

1. GitHub-a push et.
2. Vercel-də import et.
3. Environment dəyişənlərini əlavə et (`.env.example`-dakı kimi).
4. Deploy. `build` skripti avtomatik `prisma generate` çağırır.

---

## 📜 Mövcud səhifələr

- ✅ Landing (Hero, AI, Featured, Kateqoriyalar, Markalar, Rəylər, Qiymətlər, FAQ, Footer)
- ✅ Marketplace (search, filter sidebar, infinite scroll)
- ✅ Məhsul detalları (dynamic routing)
- ✅ Satıcı profili
- ✅ Login / Register
- ✅ İstifadəçi dashboard
- ✅ Admin dashboard

---

## 🛒 Marketplace funksiyaları (v3)

**Backend:**
- Cloudinary inteqrasiyası (`lib/cloudinary.ts`) — yükləmə, avtomatik optimizasiya (WebP/AVIF), sıxışdırma, silmə
- Məhsul CRUD server actions (`lib/actions/product-actions.ts`) — yarat/redaktə/sil, owner yoxlaması, rate limit
- Favorit toggle (`lib/actions/favorite-actions.ts`) — optimistik UI
- Satıcı profili (`lib/actions/seller-actions.ts`) — upsert + avtomatik SELLER rolu
- Data layer (`lib/queries/`) — fuzzy search, filtrlər, sıralama, səhifələmə, autocomplete
- Autocomplete API (`/api/search/suggestions`) — debounced, cached, rate-limited

**Frontend (UI dəyişmədən):**
- SearchBar + autocomplete dropdown
- Məhsul səhifəsi: qalereya + zoom, satıcı kartı, WhatsApp, paylaş, favorit düymələri
- Satıcı paneli (`/seller/dashboard`) — statistika, məhsul siyahısı, redaktə/sil
- Məhsul formu (`/seller/products/new`, `.../[id]/edit`) — şəkil yükləyici (brauzer sıxışdırma)
- Baxış sayğacı, status sistemi (ACTIVE/DRAFT/PENDING/SOLD/ARCHIVED)

**DB modelləri əlavə olundu:** `ProductImage` (Cloudinary metadata + sıralama), `ProductStatus` enum, Seller-ə `whatsapp`.

> 💡 Bütün marketplace səhifələri DB olmadıqda **mock data**-ya keçir (dev rahatlığı). Real DB üçün `npm run db:push && npm run db:seed`.

> ⚠️ Cloudinary upload üçün `.env`-də `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` doldurulmalıdır.
