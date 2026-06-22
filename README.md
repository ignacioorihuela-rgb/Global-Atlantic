# Global Atlantic Ventures Limited — Web Institucional

Web corporativa multilingüe (ES + IT) para Global Atlantic Ventures Limited.

## Stack
- HTML semántico + CSS vanilla + JS puro (sin dependencias)
- Multilingüe: `/es/` (base) + `/it/` con hreflang correcto
- Deploy: Vercel

## Estructura
```
/
├── index.html          → Redirect a /es/
├── vercel.json         → Routing + cache + headers de seguridad
├── es/
│   └── index.html      → Versión en español
├── it/
│   └── index.html      → Versión en italiano
└── assets/
    ├── style.css       → Design system completo
    ├── main.js         → JS: header sticky, scroll reveal, nav móvil
    └── images/         → Fotografía B/N institucional
```

## Desarrollo local
```bash
npx serve . --listen 3456
# → http://localhost:3456/es/
```
