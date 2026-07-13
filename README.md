# NexaCore Enterprise Company Profile

Corporate website untuk **PT NexaCore Digital Infrastructure Indonesia**, dibangun dengan Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide, React Hook Form, dan Zod.

Website ini dirancang sebagai company profile enterprise berbasis realistic corporate photography untuk web development, cloud hosting, network infrastructure, data center solutions, cyber security, server management, dan managed IT services.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Struktur konten

Konten terpusat agar mudah disesuaikan tanpa mengubah UI:

- `src/config/company.ts` - identitas, kontak, dan navigasi
- `src/data/services.ts` - layanan
- `src/data/projects.ts` - case studies
- `src/data/articles.ts` - insight
- `src/data/careers.ts` - lowongan
- `public/images/hero/enterprise-data-center.png` - hero data center photography
- `public/images/about/engineers-cloud-architecture.png` - about/company photography
- `public/images/cloud/cloud-operations-center.png` - cloud operations photography
- `public/images/network/network-engineer-server-room.png` - network infrastructure photography
- `public/images/security/security-operations-center.png` - SOC/cybersecurity photography
- `public/images/development/enterprise-web-development.png` - web development photography
- `public/images/team/technology-experts-portraits.png` - team portrait photography
- `public/images/office/client-technology-meeting.png` - client meeting/contact photography
- `public/images/career/technology-professionals.png` - career/managed IT photography

## Brand Identity

Asset identitas visual tersedia di folder `branding/`:

- `logo-primary.svg`
- `logo-horizontal.svg`
- `logo-vertical.svg`
- `icon-mark.svg`
- `logo-dark.svg`
- `logo-light.svg`
- `favicon.svg`
- `social-profile.svg`
- `email-signature-logo.svg`
- `watermark-logo.svg`
- `brand-guide.md`

Favicon publik tersedia di `public/favicon.ico`, `public/favicon.svg`, dan `public/apple-touch-icon.png`.

## Validasi

Form konsultasi memiliki validasi client-side menggunakan React Hook Form + Zod. Untuk produksi, hubungkan handler submit ke CRM atau API email pilihan Anda.

```bash
npm run build
```

## Multi-Page Routes

- `/`
- `/company`
- `/solutions`
- `/solutions/cloud`
- `/solutions/network`
- `/solutions/security`
- `/solutions/web`
- `/solutions/server`
- `/solutions/managed-services`
- `/infrastructure`
- `/industries`
- `/projects`
- `/insights`
- `/career`
- `/contact`

## Deployment Guide

1. Jalankan `npm install`.
2. Jalankan `npm run build` untuk validasi production.
3. Jalankan `npm run start` untuk menjalankan build production lokal.
4. Deploy ke platform Next.js seperti Vercel, server Node.js, atau container.
5. Hubungkan contact form ke CRM, email API, atau backend internal sebelum live.
