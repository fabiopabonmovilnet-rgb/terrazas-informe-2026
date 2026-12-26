# Informe Preliminar de Gestión · Terrazas de la Sierra 2026

Aplicación web estática (sin build) con el Informe Preliminar de Gestión Administrativa (Enero–Diciembre 2026) del Condominio Parque Residencial Terrazas de la Sierra.

**Alcance del corte:** consolidado general en Bs. de Enero a Noviembre de 2026; relación detallada en $ de Enero a Octubre y Diciembre de 2026 (planilla de Noviembre pendiente). El PDF descargable es la versión «actualizado diciembre» y coincide con los datos de esta vista web.

**Repositorio público:** https://github.com/fabiopabonmovilnet-rgb/terrazas-informe-2026

## Estructura

```
informe_web/
├── index.html                 # aplicación (semántica + modales + lightbox)
├── styles.css                 # diseño institucional y responsive
├── app.js                     # datos, gráficos, filtros y CONFIG
├── assets/obras/              # 66 fotografías extraídas del PDF
├── extracted/                 # texto, figuras y manifest de extracción (auditoría)
├── Informe Preliminar ... actualizado diciembre.pdf  # PDF oficial para descarga
└── README.md
```

## Ver localmente

```powershell
python -m http.server 8123 --directory informe_web
```

Abrir `http://127.0.0.1:8123/index.html`.

## Despliegue

Copiar la carpeta `informe_web/` a Netlify o Vercel como directorio raíz de publicación. No hay dependencias de compilación; Chart.js, lucide-icons, Google Fonts y qrcodejs se cargan por CDN.

## Configuración

Al inicio de `app.js`:

```js
const CONFIG = {
  pdfUrl: "./Informe Preliminar Gestion Terrazas de la Sierra 2026 - actualizado diciembre.pdf",
  allowPdfDownload: true,
};
```

- `pdfUrl`: ruta del PDF oficial servido desde la misma carpeta.
- `allowPdfDownload`: poner `false` para ocultar/deshabilitar la descarga (los botones muestran un aviso).
- `publicUrl`: déjelo vacío en local (el QR usa `window.location.href`). En producción, fije aquí la URL pública definitiva, por ejemplo `https://terrazas-informe.netlify.app/`. Así el QR y el botón «Copiar enlace» apuntan siempre a la versión compartible, aunque se abra desde `localhost` o `file://`. Si la URL detectada es local, el modal muestra una advertencia.

## Nota sobre el número de fotografías

El enunciado menciona «57 fotografías», pero la suma de los bloques indicados (8+6+5+3+4+6+4+8+18+4) y el propio PDF contienen **66 registros fotográficos**, con 66 leyendas `Foto B.N · Estado`. La aplicación muestra los 66, uno por cada leyenda real del documento, sin duplicados ni omisiones. El script `scripts/extract_informe_terrazas.py` en la raíz del repositorio permite regenerar la extracción desde el PDF original.
