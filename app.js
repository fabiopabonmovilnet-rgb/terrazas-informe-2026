/* =============================================================================
   Informe Preliminar de Gestión · Terrazas de la Sierra 2026
   Datos extraídos del PDF oficial corregido (20 páginas).
   ============================================================================= */

/* Configuración configurable del despliegue */
const CONFIG = {
  pdfUrl: "./Informe Preliminar Gestion Terrazas de la Sierra 2026 - actualizado diciembre.pdf",
  allowPdfDownload: true,
  // Si se deja vacío, el QR apunta a window.location.href.
  // En producción conviene fijar la URL pública (Netlify/Vercel) para compartirlo.
  publicUrl: "https://fabiopabonmovilnet-rgb.github.io/terrazas-informe-2026/",
  protectedMessage:
    "Vista protegida contra impresión directa. Utilice el enlace oficial autorizado para descargar el PDF",
};

/* ---------- Utilidades de formato ---------- */
const nfEs = new Intl.NumberFormat("es-VE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const fmtNumber = (n) => nfEs.format(n);
const fmtBs = (n) => `${fmtNumber(n)} Bs.`;
const fmtUsd = (n) => `$${fmtNumber(n)}`;
const normalize = (s) =>
  s
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
const highlight = (text, term) => {
  const safe = escapeHtml(text);
  if (!term.trim()) return safe;
  const pattern = normalize(term)
    .trim()
    .split(/\s+/)
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  if (!pattern) return safe;
  return safe.replace(new RegExp(`(${pattern})`, "gi"), "<mark>$1</mark>");
};
const icons = () => {
  if (window.lucide) window.lucide.createIcons();
};

/* ---------- 5 puntos verificados ---------- */
const CHANGES = [
  {
    title: "Denominación del Sistema de Inversor Solar",
    tag: "Bloque 10 · Sección 4",
    short:
      'Actualizado a <strong>"Sistema de inversor solar (respaldo eléctrico)"</strong>, instalado en <strong>noviembre de 2026</strong> (Bloque 10 y Sección 4).',
    detail:
      'Se unificó la denominación en todo el documento: <strong>"Sistema de inversor solar (respaldo eléctrico)"</strong>, con registro fotográfico del 13/11/2026 en el Bloque 10 y su trazabilidad contable en la Sección 4. Anteriormente se mencionado de forma genérica, sin precisar el carácter de respaldo eléctrico ni la fecha de instalación.',
  },
  {
    title: "Trazabilidad de la partida extraordinaria y resguardo en USDT",
    tag: "Sección 4 · Cierre final",
    short:
      "Origen: recuperación de deuda de condominio de un propietario (aprox. $4.000, monto por confirmar). No son cuotas ordinarias; se resguardó en USDT y se aplicó al inversor solar.",
    detail:
      "Se incorporó el origen de la partida: <strong>recuperación vía demanda/gestión de cobro de una deuda de condominio de un propietario</strong> (aprox. $4.000, monto por confirmar), sin que corresponda a cuotas ordinarias del período. El recurso se <strong>resguardó en USDT</strong> para preservar su valor frente a la devaluación; con él se cubrió la instalación del inversor solar. Quedan previstas la compra de <strong>lámparas de emergencia y protectores trifásicos</strong>, además de un <strong>remanente cuyo destino está por definir</strong>. El monto exacto y el detalle en USDT quedan sujetos a confirmación de la administración.",
  },
  {
    title: "Casetas / cuartos de transformación eléctrica (Bloque 8)",
    tag: "Memoria visual · Bloque 8",
    short:
      "Terminología unificada y 8 fotografías etiquetadas como Antes. Se deja constancia de que las fotos posteriores a la limpieza están pendientes por recibir.",
    detail:
      'Se unificó la terminología <strong>"casetas / cuartos de transformación eléctrica"</strong> en todo el informe. El Bloque 8 conserva sus <strong>8 fotografías etiquetadas como Antes</strong> y añade constancia explícita: <strong>registro fotográfico posterior a la limpieza pendiente por recibir de la administración</strong>. El mantenimiento realizado favorece la ventilación, el orden y la prevención de fallas eléctricas.',
  },
  {
    title: "Depuración de redacción y terminología",
    tag: "Todo el documento",
    short:
      'Eliminación de anglicismos ("strictly" → "estrictamente") y expansión de siglas: <strong>Edificio Administrativo</strong> y <strong>Sin cierre general</strong>.',
    detail:
      'Se depuró la redacción para eliminar anglicismos: <strong>"strictly" → "estrictamente"</strong>. Se expandieron las siglas y abreviaturas ambiguas, en particular <strong>"Edificio Administrativo"</strong> (antes abreviado) y <strong>"Sin cierre general"</strong> (antes "Sin cierre gral."), manteniendo intactas todas las cifras del informe base.',
  },
  {
    title: "Estado de cierre anual",
    tag: "Sección 4 · Proyecciones",
    short:
      "Consolidado general en Bs. actualizado hasta noviembre y planilla de gastos en $ de diciembre; quedan pendientes la planilla de noviembre y el cierre en Bs. de diciembre.",
    detail:
      'Se actualizó el corte a <strong>enero – diciembre de 2026</strong>: consolidado general en Bs. hasta <strong>noviembre</strong> (ingresos 30.671.878,24 Bs., gastos 25.521.343,18 Bs., superávit +5.150.535,06 Bs.) y relación detallada en $ de enero–octubre y diciembre (<strong>$56.772,11</strong>), con la planilla de noviembre aún pendiente. Se documentó el ingreso récord de octubre (7.176.188,14 Bs.), la validación pendiente del porcentaje de Fondo de Reserva en el aviso de cobro de diciembre (figura 30%, el cálculo por inmueble equivale a 20%) y los pendientes para el informe final.',
  },
];

/* ---------- KPIs ---------- */
const KPIS = [
  {
    label: "Ingresos Acumulados",
    period: "Ene – Nov 2026",
    target: 30671878.24,
    prefix: "",
    suffix: " Bs.",
    sub: 'Equivalencia estimada: <strong>~$58.649,04</strong> (Ene–Oct)',
    icon: "wallet",
    accent: false,
  },
  {
    label: "Gastos Consolidados",
    period: "Ene – Nov 2026",
    target: 25521343.18,
    prefix: "",
    suffix: " Bs.",
    sub: "11 meses consolidados en el general",
    icon: "receipt-text",
    accent: false,
  },
  {
    label: "Superávit Acumulado",
    period: "Ene – Nov 2026",
    target: 5150535.06,
    prefix: "+",
    suffix: " Bs.",
    sub: "Déficit mensual: <strong>marzo, julio y agosto</strong>",
    icon: "trending-up",
    accent: true,
  },
  {
    label: "Gastos Mensuales en Dólares",
    period: "Ene – Dic 2026",
    target: 56772.11,
    prefix: "$",
    suffix: "",
    sub: "Sumatoria de planillas (Ene–Oct y Dic; nov. pendiente)",
    icon: "circle-dollar-sign",
    accent: false,
  },
];

/* ---------- Cuadro 1.1 ---------- */
const CUADRO1 = [
  { mes: "Enero", ing: 1003398.26, gas: 973643.39, sum: 3771.92, tasa: 258.13, ingUsd: 3887.19, gasUsd: 3771.92, tri: "T1" },
  { mes: "Febrero", ing: 1250442.15, gas: 1151916.17, sum: 4570.69, tasa: 252.02, ingUsd: 4961.63, gasUsd: 4570.69, tri: "T1" },
  { mes: "Marzo", ing: 1249464.34, gas: 1575641.58, sum: 4261.78, tasa: 369.71, ingUsd: 3379.54, gasUsd: 4261.78, tri: "T1", deficit: true },
  { mes: "Abril", ing: 2027761.24, gas: 1981788.98, sum: 4959.16, tasa: 399.62, ingUsd: 5074.2, gasUsd: 4959.16, tri: "T2" },
  { mes: "Mayo", ing: 1989958.99, gas: 1631801.08, sum: 4653.4, tasa: 350.67, ingUsd: 5674.76, gasUsd: 4653.4, tri: "T2" },
  { mes: "Junio", ing: 2706020.76, gas: 2356503.4, sum: 6294.71, tasa: 374.36, ingUsd: 7228.34, gasUsd: 6294.71, tri: "T2" },
  { mes: "Julio", ing: 2836021.49, gas: 3098253.69, sum: 5241.36, tasa: 591.12, ingUsd: 4797.74, gasUsd: 5241.36, tri: "T3", deficit: true },
  { mes: "Agosto", ing: 3391890.24, gas: 3457053.71, sum: 6023.98, tasa: 573.88, ingUsd: 5910.43, gasUsd: 6023.98, tri: "T3", deficit: true },
  { mes: "Septiembre", ing: 3181332.28, gas: 2923337.55, sum: 4866.29, tasa: 600.73, ingUsd: 5295.75, gasUsd: 4866.29, tri: "T3" },
  { mes: "Octubre", ing: 7176188.14, gas: 3324072.77, sum: 5762.02, tasa: 576.89, ingUsd: 12439.44, gasUsd: 5762.02, tri: "T4" },
  { mes: "Noviembre", ing: 3859400.35, gas: 3047330.85, sum: null, tasa: null, ingUsd: null, gasUsd: null, tri: "T4", pending: true },
  { mes: "Diciembre", ing: null, gas: null, sum: 6366.79, tasa: null, ingUsd: null, gasUsd: 6366.79, tri: "T4" },
];

/* ---------- Cuadro 2.1 ---------- */
const CUADRO2 = [
  {
    mes: "Enero", sub: 2694.23, admin: 269.42, reserva: 808.27, total: 3771.92,
    aspects: "Servicios (agua, Corpoelec), vigilancia (2 quincenas), jardinería, feriados, contabilidad/conciliación dic, asesor legal, papelería, pintura pared perimetral ($50,00), convocatoria junta.",
  },
  {
    mes: "Febrero", sub: 3264.78, admin: 326.48, reserva: 979.43, total: 4570.69,
    aspects: "Servicios (agua, Corpoelec, relleno sanitario, gas Edif. 1 y 2), vigilancia, feriados, bombas/tubería, pintura pasillos Edif. 1 ($373,90 + $200,00 mano de obra), detector fuga Edif. 1, bombillos ($72,50).",
  },
  {
    mes: "Marzo", sub: 3044.13, admin: 304.41, reserva: 913.24, total: 4261.78,
    aspects: "Servicios, ascensores Edif. 1 y 2 ($40,00 c/u), vigilancia, jardinería, gasoil, contabilidad/ISR, bombas/fuga casas, pintura ascensor Edif. 2 ($180,00 + $200,00 mano de obra), motor portón ($30,00).",
  },
  {
    mes: "Abril", sub: 3542.26, admin: 354.23, reserva: 1062.68, total: 4959.16,
    aspects: "Servicios, vigilancia, gas Edif. 1 y 2, jardinería, feriados Semana Santa, receptor portón ($346,00), soldadura/hembrilla acceso ($65,79), pintura pasillos Edif. 2 ($200,00), lámparas solares casas cuota 1/2 ($84,15).",
  },
  {
    mes: "Mayo", sub: 3323.86, admin: 332.39, reserva: 997.16, total: 4653.4,
    aspects: "Servicios, ascensores, vigilancia, jardinería, feriados, cerraduras gabinetes hall Edif. 1 y 2 ($65,00), soldadura 3 portones/adm ($180,00), pintura pasillos Edif. 1 ($146,12), lámparas solares cuota 2/2 ($84,15), relé bombas casas ($150,00), cámaras ($59,50).",
  },
  {
    mes: "Junio", sub: 4496.22, admin: 449.62, reserva: 1348.87, total: 6294.71,
    aspects: "Servicios, vigilancia ($988,00 x2), gas Edif. 1 y 2, jardinería, CANTV/internet/chip, limpieza ($126,10), jardines internos Edif. 2 ($330,00), GSM y motor ($195,00), Coworking acondicionamiento parte 1 ($500,00).",
  },
  {
    mes: "Julio", sub: 3743.83, admin: 374.38, reserva: 1123.15, total: 5241.36,
    aspects: "Servicios, vigilancia ($988,00 x2), jardinería, feriados, CANTV/internet/chip, sustrato jardines ($30,00), extintores/mangueras 1ra etapa ($85,00), jardines internos Edif. 1 ($70,00), Coworking acondicionamiento parte 2 ($500,00).",
  },
  {
    mes: "Agosto", sub: 4302.84, admin: 430.28, reserva: 1290.85, total: 6023.98,
    aspects: "Servicios, ascensores, vigilancia ($988,00 x2), gas Edif. 1 y transformación ($200,00), tableros eléctricos Edif. 1 y 2 ($40,00), bombillos ($78,79), pintura edif. adm ($84,97), fumigación general ($195,00), jardines Edif. 2 ($45,00).",
  },
  {
    mes: "Septiembre", sub: 3475.92, admin: 347.59, reserva: 1042.78, total: 4866.29,
    aspects: "Servicios, vigilancia ($988,00 x2), gas Edif. 1 y 2 ($172,49 y $89,99), jardinería ($350,00), motor portón ($30,00), CANTV/internet/chip ($51,05), contabilidad/conciliación ago, limpieza ($93,40), diferencial cambiario ($30,12), cerámica baño trabajadores ($24,00), lámparas emergencia garita y Edif. 1 ($42,00 y $31,50).",
  },
  {
    mes: "Octubre", sub: 4115.73, admin: 411.57, reserva: 1234.72, total: 5762.02,
    aspects: "Servicios, vigilancia ($988,00 x2), gas Edif. 1 y 2 ($205,00 y $130,00), jardinería ($350,00), CANTV/internet/chip ($52,27), contabilidad/conciliación sep, Equipamiento Coworking cuota 1/4 sobre $2.528,35 ($632,09), feriados vigilancia/mantenimiento ($110,00), respaldo PC oficina adm ($30,00).",
  },
  {
    mes: "Noviembre", sub: null, admin: null, reserva: null, total: null, pending: true,
    aspects: "Relación de gastos en $ de noviembre aún no recibida. El consolidado en Bs. sí incluye noviembre (Cuadro 1.1). Por secuencia, corresponde a la cuota 2/4 del Equipamiento Coworking.",
  },
  {
    mes: "Diciembre", sub: 4547.71, admin: 454.77, reserva: 1364.31, total: 6366.79,
    aspects: "Servicios (agua áreas comunes $6,93, electricidad $85,64, relleno sanitario $7,48), vigilancia/mantenimiento ($988,00 x2), jardinería ($350,00), motor portón ($30,00), CANTV garita/internet Edf. ADM/chip portón ($59,37), contabilidad nov ($30,00), sistema de bombas ($15,00), asesor legal ($30,00), conciliación bancaria nov ($52,52), Equipamiento Coworking cuota 3/4 ($632,09), diferencial cambiario ($47,95), asamblea de copropietarios e inauguración del Coworking ($349,81), retroactivo salarial personal de mantenimiento ($200,00), productos de limpieza ($162,68), almuerzo navideño del personal ($156,00). Gastos comunes Edif. 1: agua ($166,24), gas ($190,00), ascensores ($0,00).",
  },
];

/* Totales acumulados de las planillas recibidas (Ene–Oct y Dic; noviembre pendiente).
   El redondeo mensual puede diferir en $0,01 de la suma de columnas. */
const TOTALES_C2 = { sub: 40551.51, admin: 4055.14, reserva: 12165.46, total: 56772.11 };

/* ---------- Bloques de la memoria visual ---------- */
const BLOCKS = [
  {
    b: 1, count: 8,
    title: "Pintura y cambio de lámparas en el Edificio Administrativo",
    before: "Paredes del edificio administrativo con desgaste o pintura previa deteriorada y luminarias con necesidad de reemplazo para una adecuada iluminación operativa.",
    after: "Superficies pintadas y luminarias reemplazadas, mejorando la presentación institucional, el confort visual y el entorno de atención administrativa.",
  },
  {
    b: 2, count: 6,
    title: "Pintura interna en Edificios 1 y 2",
    before: "Pasillos y áreas internas de los edificios 1 y 2 con marcas de tránsito, desgaste superficial o pintura envejecida.",
    after: "Áreas internas renovadas con pintura y acabado uniforme, elevando el aspecto estético y la conservación de los espacios comunes.",
  },
  {
    b: 3, count: 5,
    title: "Mantenimiento en portón y sustitución de hembrilla en puertas de acceso al conjunto",
    before: "Portón y puertas de acceso al conjunto con hembrilla desgastada, ajuste deficiente o necesidad de mantenimiento mecánico/eléctrico.",
    after: "Acceso intervenido con sustitución de hembrilla y mantenimiento de portón ejecutado, fortaleciendo la seguridad y el cierre perimetral.",
  },
  {
    b: 4, count: 3,
    title: "Instalación de cerraduras en gabinetes",
    before: "Gabinetes de servicios/instalaciones en áreas comunes sin cierre seguro o con cerraduras deterioradas/faltantes.",
    after: "Gabinetes equipados con cerraduras instaladas y operativas, resguardando acometidas y equipos frente a manipulaciones indebidas.",
  },
  {
    b: 5, count: 4,
    title: "Correctivo en cuarto de bomba casas",
    before: "Cuarto de bombas de casas con fallas o condiciones correctivas pendientes en tuberías, conexiones o sistema de bombeo.",
    after: "Sistema intervenido con labores correctivas aplicadas, restableciendo condiciones operativas más confiables para el suministro de agua en casas.",
  },
  {
    b: 6, count: 6,
    title: "Paisajismo interno jardinera Edificio 2",
    before: "Jardinera interna del Edificio 2 con vegetación irregular, espacios vacíos o desgaste paisajístico.",
    after: "Jardinera reestructurada y acondicionada con plantas y distribución renovada, aportando mayor armonía visual al Edificio 2.",
  },
  {
    b: 7, count: 4,
    title: "Limpieza en jardines acceso a casas",
    before: "Jardineras y lajas del acceso a casas con maleza, residuos, tierra acumulada o pérdida de estética en el recorrido.",
    after: "Jardineras y lajas limpias y despejadas, mejorando el acceso peatonal/vehicular y la primera impresión del sector casas.",
  },
  {
    b: 8, count: 8,
    title: "Mantenimiento en casetas/cuartos de transformación eléctrica",
    before: "Casetas de transformación eléctrica con acumulación de polvo/residuos o requiriendo revisión preventiva de su entorno y equipos.",
    after: "Casetas intervenidas con mantenimiento realizado, favoreciendo la ventilación, orden y prevención de fallas eléctricas (registro fotográfico posterior a la limpieza pendiente por recibir de la administración).",
    note: "Fotos posteriores a la limpieza pendientes por recibir de la administración. Las 8 imágenes disponibles están etiquetadas como Antes.",
  },
  {
    b: 9, count: 18,
    title: "Construcción de coworking",
    before: "Área sin habilitar como espacio colaborativo ni equipada con mobiliario o señalización visible de coworking.",
    after: "Espacio de coworking en desarrollo/consolidación con acondicionamiento, instalación de aviso identificativo y equipamiento progresivo al servicio de la comunidad.",
  },
  {
    b: 10, count: 4,
    title: "Sistema de inversor solar (respaldo eléctrico)",
    before: "Condición previa a la instalación del sistema de inversor solar (respaldo eléctrico), registrada en noviembre de 2026.",
    after: "Sistema de inversor solar (respaldo eléctrico) instalado en noviembre de 2026, cubierto con recursos de la recuperación de una deuda de condominio (ver Sección 4); su monto y descripción contable quedan pendientes de incorporar en la relación del mes correspondiente.",
  },
];

/* 66 fotografías extraídas del PDF, en el orden exacto de sus leyendas */
const PHOTOS = [
  { b: 1, n: 1, s: "Durante", f: "assets/obras/foto_1_1.jpg" },
  { b: 1, n: 2, s: "Durante", f: "assets/obras/foto_1_2.jpg" },
  { b: 1, n: 3, s: "Durante", f: "assets/obras/foto_1_3.jpg" },
  { b: 1, n: 4, s: "Durante", f: "assets/obras/foto_1_4.jpg" },
  { b: 1, n: 5, s: "Durante", f: "assets/obras/foto_1_5.jpg" },
  { b: 1, n: 6, s: "Después", f: "assets/obras/foto_1_6.jpg" },
  { b: 1, n: 7, s: "Después", f: "assets/obras/foto_1_7.jpg" },
  { b: 1, n: 8, s: "Después", f: "assets/obras/foto_1_8.jpg" },
  { b: 2, n: 1, s: "Durante", f: "assets/obras/foto_2_1.jpg" },
  { b: 2, n: 2, s: "Durante", f: "assets/obras/foto_2_2.jpg" },
  { b: 2, n: 3, s: "Durante", f: "assets/obras/foto_2_3.jpg" },
  { b: 2, n: 4, s: "Durante", f: "assets/obras/foto_2_4.jpg" },
  { b: 2, n: 5, s: "Durante", f: "assets/obras/foto_2_5.jpg" },
  { b: 2, n: 6, s: "Después", f: "assets/obras/foto_2_6.jpg" },
  { b: 3, n: 1, s: "Durante", f: "assets/obras/foto_3_1.jpg" },
  { b: 3, n: 2, s: "Durante", f: "assets/obras/foto_3_2.jpg" },
  { b: 3, n: 3, s: "Durante", f: "assets/obras/foto_3_3.jpg" },
  { b: 3, n: 4, s: "Después", f: "assets/obras/foto_3_4.jpg" },
  { b: 3, n: 6, s: "Después", f: "assets/obras/foto_3_6.jpg" },
  { b: 4, n: 1, s: "Durante", f: "assets/obras/foto_4_1.jpg" },
  { b: 4, n: 2, s: "Durante", f: "assets/obras/foto_4_2.jpg" },
  { b: 4, n: 3, s: "Durante", f: "assets/obras/foto_4_3.jpg" },
  { b: 5, n: 1, s: "Antes", f: "assets/obras/foto_5_1.jpg" },
  { b: 5, n: 2, s: "Antes", f: "assets/obras/foto_5_2.jpg" },
  { b: 5, n: 3, s: "Después", f: "assets/obras/foto_5_3.jpg" },
  { b: 5, n: 4, s: "Después", f: "assets/obras/foto_5_4.jpg" },
  { b: 6, n: 1, s: "Durante", f: "assets/obras/foto_6_1.jpg" },
  { b: 6, n: 2, s: "Durante", f: "assets/obras/foto_6_2.jpg" },
  { b: 6, n: 3, s: "Durante", f: "assets/obras/foto_6_3.jpg" },
  { b: 6, n: 4, s: "Después", f: "assets/obras/foto_6_4.jpg" },
  { b: 6, n: 5, s: "Después", f: "assets/obras/foto_6_5.jpg" },
  { b: 6, n: 6, s: "Después", f: "assets/obras/foto_6_6.jpg" },
  { b: 7, n: 1, s: "Antes", f: "assets/obras/foto_7_1.jpg" },
  { b: 7, n: 2, s: "Antes", f: "assets/obras/foto_7_2.jpg" },
  { b: 7, n: 3, s: "Después", f: "assets/obras/foto_7_3.jpg" },
  { b: 7, n: 4, s: "Después", f: "assets/obras/foto_7_4.jpg" },
  { b: 8, n: 1, s: "Antes", f: "assets/obras/foto_8_1.jpg" },
  { b: 8, n: 2, s: "Antes", f: "assets/obras/foto_8_2.jpg" },
  { b: 8, n: 3, s: "Antes", f: "assets/obras/foto_8_3.jpg" },
  { b: 8, n: 4, s: "Antes", f: "assets/obras/foto_8_4.jpg" },
  { b: 8, n: 5, s: "Antes", f: "assets/obras/foto_8_5.jpg" },
  { b: 8, n: 6, s: "Antes", f: "assets/obras/foto_8_6.jpg" },
  { b: 8, n: 7, s: "Antes", f: "assets/obras/foto_8_7.jpg" },
  { b: 8, n: 8, s: "Antes", f: "assets/obras/foto_8_8.jpg" },
  { b: 9, n: 1, s: "Antes", f: "assets/obras/foto_9_1.jpg" },
  { b: 9, n: 2, s: "Antes", f: "assets/obras/foto_9_2.jpg" },
  { b: 9, n: 3, s: "Durante", f: "assets/obras/foto_9_3.jpg" },
  { b: 9, n: 4, s: "Durante", f: "assets/obras/foto_9_4.jpg" },
  { b: 9, n: 5, s: "Durante", f: "assets/obras/foto_9_5.jpg" },
  { b: 9, n: 6, s: "Durante", f: "assets/obras/foto_9_6.jpg" },
  { b: 9, n: 7, s: "Durante", f: "assets/obras/foto_9_7.jpg" },
  { b: 9, n: 8, s: "Durante", f: "assets/obras/foto_9_8.jpg" },
  { b: 9, n: 9, s: "Durante", f: "assets/obras/foto_9_9.jpg" },
  { b: 9, n: 10, s: "Durante", f: "assets/obras/foto_9_10.jpg" },
  { b: 9, n: 11, s: "Durante", f: "assets/obras/foto_9_11.jpg" },
  { b: 9, n: 12, s: "Durante", f: "assets/obras/foto_9_12.jpg" },
  { b: 9, n: 13, s: "Después", f: "assets/obras/foto_9_13.jpg" },
  { b: 9, n: 14, s: "Después", f: "assets/obras/foto_9_14.jpg" },
  { b: 9, n: 15, s: "Después", f: "assets/obras/foto_9_15.jpg" },
  { b: 9, n: 16, s: "Después", f: "assets/obras/foto_9_16.jpg" },
  { b: 9, n: 17, s: "Después", f: "assets/obras/foto_9_17.jpg" },
  { b: 9, n: 18, s: "Después", f: "assets/obras/foto_9_18.jpg" },
  { b: 10, n: 1, s: "Durante", f: "assets/obras/foto_10_1.jpg" },
  { b: 10, n: 2, s: "Durante", f: "assets/obras/foto_10_2.jpg" },
  { b: 10, n: 3, s: "Después", f: "assets/obras/foto_10_3.jpg" },
  { b: 10, n: 4, s: "Después", f: "assets/obras/foto_10_4.jpg" },
];

/* ---------- Proyecciones y cierre ---------- */
const CLOSING = [
  {
    icon: "calendar-check",
    title: "Cierre contable de noviembre y diciembre",
    tag: "Consolidado general",
    items: [
      "Incorporar la planilla de gastos en $ de noviembre (incluye, por secuencia, la cuota 2/4 del Equipamiento Coworking).",
      "Añadir los ingresos/gastos generales de diciembre en Bolívares tan pronto la administradora los emita.",
      "Validar el porcentaje de Fondo de Reserva aplicado en el aviso de cobro de diciembre (figura 30%, el cálculo por inmueble equivale a 20%).",
      "Confirmar la composición del ingreso de octubre (7.176.188,14 Bs.), el más alto del año.",
    ],
  },
  {
    icon: "wallet",
    title: "Registro del sistema de inversor solar",
    tag: "USDT · Recuperación de deuda",
    items: [
      "Origen: recuperación vía demanda/gestión de cobro de una deuda de condominio de un propietario (aprox. $4.000, monto por confirmar), resguardada en USDT y no correspondiente a cuotas ordinarias.",
      "Aplicación: con estos recursos se cubrió la instalación del sistema de inversor solar (respaldo eléctrico), registrada fotográficamente el 13/11/2026.",
      "Quedan compras previstas (lámparas de emergencia y protectores trifásicos) y un remanente cuyo destino está por definir; el detalle en USDT queda sujeto a confirmación.",
    ],
  },
  {
    icon: "sparkles",
    title: "Compromisos en curso: Coworking",
    tag: "Equipamiento y asamblea",
    items: [
      "Equipamiento del área de Coworking ($2.528,35 en cuatro cuotas de $632,09): cuota 1/4 en octubre, 3/4 en diciembre; resta la cuota 4/4 prevista para la próxima planilla.",
      "Coworking inaugurado en la asamblea de copropietarios de diciembre ($349,81 en proyector, sillas y barbacoa).",
    ],
  },
  {
    icon: "users",
    title: "Cobranza detallada por unidad",
    tag: "Trazabilidad",
    items: [
      "Mantener la acotación de la visión general de cobranza hasta recibir el histórico detallado por unidad/propietario/inquilino.",
      "Incorporar el desglose de cobranza y morosidad cuando la fuente esté disponible.",
    ],
  },
  {
    icon: "target",
    title: "Metas y proyectos del próximo período",
    tag: "Planificación",
    items: [
      "Consolidar e integrar la sección de metas.",
      "Incluir proyectos con fechas estimadas e inversiones prioritarias planificadas para el próximo año.",
    ],
  },
];

/* =============================================================================
   Renderizado
   ============================================================================= */
const $ = (selector) => document.querySelector(selector);

function renderChanges() {
  $("#changesGrid").innerHTML = CHANGES.map(
    (c, i) => `
    <article class="change-card reveal">
      <div class="change-card__top">
        <span class="change-card__num">${String(i + 1).padStart(2, "0")}</span>
        <h3>${c.title}</h3>
      </div>
      <p>${c.short}</p>
      <span class="change-card__tag"><i data-lucide="check-check"></i> ${c.tag}</span>
    </article>`
  ).join("");

  $("#modalCambiosBody").innerHTML = CHANGES.map(
    (c, i) => `
    <div class="change-detail">
      <span class="change-detail__num">${i + 1}</span>
      <div>
        <h3>${c.title}</h3>
        <p>${c.detail}</p>
      </div>
    </div>`
  ).join("");
}

function renderKpis() {
  $("#kpiGrid").innerHTML = KPIS.map(
    (k) => `
    <article class="kpi ${k.accent ? "kpi--accent" : ""} reveal">
      <div class="kpi__icon"><i data-lucide="${k.icon}"></i></div>
      <div class="kpi__label">${k.label}</div>
      <div class="kpi__value" data-target="${k.target}" data-prefix="${k.prefix}" data-suffix="${k.suffix}">${k.prefix}${fmtNumber(k.target)}${k.suffix}</div>
      <div class="kpi__sub">${k.period} · ${k.sub}</div>
    </article>`
  ).join("");
}

function animateKpis() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".kpi__value").forEach((el) => {
    const target = Number(el.dataset.target);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const paint = (value) => { el.textContent = `${prefix}${fmtNumber(value)}${suffix}`; };
    if (reduce) return paint(target);
    const start = performance.now();
    const duration = 950;
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      paint(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function renderC1() {
  const tbody = $("#tableC1 tbody");
  const search = $("#searchC1").value.trim();
  const tri = $("#trimestreC1").value;
  const filtrados = CUADRO1.filter(
    (m) =>
      (tri === "todos" || m.tri === tri) &&
      (!search || normalize(m.mes).includes(normalize(search)))
  );

  const rows = filtrados.map(
    (m) => `
    <tr class="${m.deficit ? "is-deficit" : ""}">
      <td class="month-name">${m.mes}</td>
      <td class="num">${m.ing === null ? '<span class="muted-cell">Sin cierre gral.</span>' : fmtBs(m.ing)}</td>
      <td class="num">${m.gas === null ? '<span class="muted-cell">Sin cierre gral.</span>' : fmtBs(m.gas)}</td>
      <td class="num">${m.sum === null ? '<span class="muted-cell">Planilla pend.</span>' : `<strong>${fmtUsd(m.sum)}</strong>`}</td>
      <td class="num">${m.tasa === null ? '<span class="muted-cell">N/A</span>' : fmtNumber(m.tasa)}</td>
      <td class="num">${m.ingUsd === null ? '<span class="muted-cell">Pendiente</span>' : fmtUsd(m.ingUsd)}</td>
      <td class="num">${m.gasUsd === null ? '<span class="muted-cell">Planilla pend.</span>' : fmtUsd(m.gasUsd)}</td>
    </tr>`
  );

  if (tri === "todos" && (!search || normalize("total acumulado").includes(normalize(search)))) {
    rows.push(`
      <tr class="is-total">
        <td>Total acumulado</td>
        <td class="num">${fmtBs(30671878.24)}</td>
        <td class="num">${fmtBs(25521343.18)}</td>
        <td class="num">${fmtUsd(56772.11)}</td>
        <td class="num">—</td>
        <td class="num">~$58.649,04</td>
        <td class="num">${fmtUsd(56772.11)}</td>
      </tr>`);
  }
  tbody.innerHTML = rows.join("");
  $("#metaC1").innerHTML = `
    <span>Mostrando <strong>${filtrados.length}</strong> de ${CUADRO1.length} meses${tri === "todos" ? " + total acumulado" : ""}</span>
    <span>Totales Bs.: Ene–Nov · Totales $: Ene–Oct y Dic</span>`;
}

function renderC2() {
  const term = $("#searchC2").value.trim();
  const filtrados = CUADRO2.filter(
    (m) => !term || normalize(`${m.mes} ${m.aspects}`).includes(normalize(term))
  );
  $("#tableC2 tbody").innerHTML = filtrados.length
    ? filtrados
        .map(
          (m) => m.pending
            ? `
      <tr>
        <td class="month-name">${m.mes}</td>
        <td class="num muted-cell" colspan="4">Planilla pendiente</td>
        <td class="aspects">${highlight(m.aspects, term)}</td>
      </tr>`
            : `
      <tr>
        <td class="month-name">${m.mes}</td>
        <td class="num">${fmtUsd(m.sub)}</td>
        <td class="num">${fmtUsd(m.admin)}</td>
        <td class="num">${fmtUsd(m.reserva)}</td>
        <td class="num"><strong>${fmtUsd(m.total)}</strong></td>
        <td class="aspects">${highlight(m.aspects, term)}</td>
      </tr>`
        )
        .join("")
    : `<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--muted)">No hay meses que coincidan con «${escapeHtml(term)}».</td></tr>`;

  const totals =
    filtrados.length === CUADRO2.length
      ? TOTALES_C2
      : filtrados.reduce(
          (acc, m) => ({
            sub: acc.sub + (m.sub || 0), admin: acc.admin + (m.admin || 0),
            reserva: acc.reserva + (m.reserva || 0), total: acc.total + (m.total || 0),
          }),
          { sub: 0, admin: 0, reserva: 0, total: 0 }
        );
  $("#metaC2").innerHTML = `
    <span><strong>${filtrados.length}</strong> de ${CUADRO2.length} meses · Suma visible: ${fmtUsd(totals.total)}</span>
    <span>Subtotal ${fmtUsd(totals.sub)} · Admin ${fmtUsd(totals.admin)} · Reserva ${fmtUsd(totals.reserva)}</span>`;

  document.querySelectorAll("#chipsC2 .chip").forEach((chip) =>
    chip.classList.toggle("active", chip.dataset.term === term)
  );
}

let visiblePhotos = [];

function renderGallery() {
  const bloque = $("#filterBloque").value;
  const estado = $("#filterEstado .seg.active").dataset.estado;
  const selected = PHOTOS.filter(
    (p) =>
      (bloque === "todos" || p.b === Number(bloque)) &&
      (estado === "Todos" || p.s === estado)
  );
  visiblePhotos = selected;
  const root = $("#galleryRoot");
  let html = "";

  BLOCKS.filter((b) => bloque === "todos" || b.b === Number(bloque)).forEach((b) => {
    const fotos = selected.filter((p) => p.b === b.b);
    if (!fotos.length && b.b !== 8) return;
    const count = fotos.length || b.count;
    html += `
    <article class="gallery-block" id="bloque-${b.b}">
      <header class="gallery-block__head">
        <span class="gallery-block__num">${String(b.b).padStart(2, "0")}</span>
        <h3>${b.title}</h3>
        <span class="gallery-block__count">${count} foto${count === 1 ? "" : "s"} · ${
          estado === "Todos" ? "Antes / Durante / Después" : estado
        }</span>
      </header>
      <div class="state-notes">
        <div class="state-note">
          <span class="state-note__icon"><i data-lucide="hourglass"></i></span>
          <div><strong>Estado Antes</strong><p>${b.before}</p></div>
        </div>
        <div class="state-note state-note--after">
          <span class="state-note__icon"><i data-lucide="sparkles"></i></span>
          <div><strong>Estado Después</strong><p>${b.after}</p></div>
        </div>
      </div>
      ${
        b.note
          ? `<div class="block-notice"><i data-lucide="info"></i><span>${b.note}</span></div>`
          : ""
      }
      ${
        fotos.length
          ? `<div class="photo-grid">${fotos
              .map(
                (p) => `
              <button class="photo-card" type="button" data-key="${p.b}_${p.n}" aria-label="Ver Foto ${p.b}.${p.n}, ${p.s}">
                <img src="${p.f}" alt="Foto ${p.b}.${p.n} · ${p.s}" loading="lazy" draggable="false" />
                <span class="photo-card__zoom"><i data-lucide="maximize-2"></i></span>
                <span class="photo-card__label">
                  <span>Foto ${p.b}.${p.n}</span>
                  <small class="${p.s === "Antes" ? "before" : p.s === "Después" ? "after" : "during"}">${p.s}</small>
                </span>
              </button>`
              )
              .join("")}</div>`
          : `<div class="gallery-empty">Sin fotografías para este estado. ${
              b.note || "Seleccione otro estado para ver el registro disponible."
            }</div>`
      }
    </article>`;
  });

  root.innerHTML =
    html || `<div class="gallery-empty">No hay fotografías que coincidan con los filtros seleccionados.</div>`;
  $("#galleryCount").innerHTML = `<strong>${selected.length}</strong> / ${PHOTOS.length} registros visibles`;
  icons();
}

function renderClosing() {
  $("#closingGrid").innerHTML = CLOSING.map(
    (c) => `
    <article class="closing-card reveal">
      <span class="closing-card__icon"><i data-lucide="${c.icon}"></i></span>
      <h3>${c.title}</h3>
      <ul>${c.items.map((i) => `<li>${i}</li>`).join("")}</ul>
      <span class="closing-card__tag">${c.tag}</span>
    </article>`
  ).join("");
}

/* =============================================================================
   Gráficos (Chart.js)
   ============================================================================= */
function initCharts() {
  if (!window.Chart) {
    ["chartIngresosGastos", "chartSumatoria", "chartComponentes"].forEach((id) => {
      const canvas = document.getElementById(id);
      if (canvas) {
        canvas.parentNode.insertAdjacentHTML(
          "beforeend",
          '<p class="gallery-empty">El gráfico requiere conexión para cargar Chart.js. Los datos completos están disponibles en las tablas.</p>'
        );
        canvas.style.display = "none";
      }
    });
    return;
  }

  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.font.size = 11;
  Chart.defaults.color = "#4B5563";
  Chart.defaults.plugins.tooltip.backgroundColor = "#0F291E";
  Chart.defaults.plugins.tooltip.titleFont = { family: "'Plus Jakarta Sans', sans-serif", size: 12 };
  Chart.defaults.plugins.tooltip.bodyFont = { family: "'Inter', sans-serif", size: 11 };
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.cornerRadius = 9;
  Chart.defaults.plugins.tooltip.displayColors = true;
  Chart.defaults.plugins.tooltip.boxPadding = 4;

  const grid = { color: "rgba(27,67,50,.08)", drawTicks: false };
  const ticks = { padding: 10 };
  const mesesCortos = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

  new Chart(document.getElementById("chartIngresosGastos"), {
    type: "bar",
    data: {
      labels: mesesCortos.slice(0, 11),
      datasets: [
        {
          label: "Ingresos",
          data: CUADRO1.slice(0, 11).map((m) => m.ing),
          backgroundColor: "#1B4332",
          borderRadius: 5,
          maxBarThickness: 30,
        },
        {
          label: "Gastos cons.",
          data: CUADRO1.slice(0, 11).map((m) => m.gas),
          backgroundColor: "#C87D32",
          borderRadius: 5,
          maxBarThickness: 30,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}: ${fmtBs(ctx.parsed.y)}`,
            footer: (items) => {
              const diff = items[0].parsed.y - items[1].parsed.y;
              return diff >= 0
                ? `Superávit del mes: ${fmtBs(diff)}`
                : `Déficit del mes: ${fmtBs(Math.abs(diff))}`;
            },
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks },
        y: {
          grid,
          border: { display: false },
          ticks: { ...ticks, callback: (v) => `${(v / 1000000).toFixed(1)} M Bs.` },
        },
      },
    },
  });

  new Chart(document.getElementById("chartSumatoria"), {
    type: "line",
    data: {
      labels: mesesCortos,
      datasets: [
        {
          label: "Sumatoria ($)",
          data: CUADRO1.map((m) => m.sum),
          spanGaps: false,
          borderColor: "#C87D32",
          backgroundColor: "rgba(200,125,50,.13)",
          pointBackgroundColor: "#fff",
          pointBorderColor: "#C87D32",
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 7,
          borderWidth: 2.5,
          tension: 0.35,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) =>
              ctx.parsed.y === null
                ? " Planilla pendiente"
                : ` Sumatoria: ${fmtUsd(ctx.parsed.y)}`,
            afterFooter: (items) =>
              items[0].dataIndex === 11
                ? "Total acumulado Ene–Oct y Dic: $56.772,11"
                : "",
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks },
        y: {
          grid,
          border: { display: false },
          ticks: { ...ticks, callback: (v) => `$${(v / 1000).toFixed(1)}k` },
        },
      },
    },
  });

  new Chart(document.getElementById("chartComponentes"), {
    type: "bar",
    data: {
      labels: mesesCortos,
      datasets: [
        {
          label: "Subtotal Partidas (71,4%)",
          data: CUADRO2.map((m) => m.sub),
          backgroundColor: "#1B4332",
          borderRadius: 4,
          maxBarThickness: 34,
        },
        {
          label: "Administración 10% (7,1%)",
          data: CUADRO2.map((m) => m.admin),
          backgroundColor: "#C87D32",
          borderRadius: 4,
          maxBarThickness: 34,
        },
        {
          label: "Fondo de Reserva 30% (21,4%)",
          data: CUADRO2.map((m) => m.reserva),
          backgroundColor: "#E09F5A",
          borderRadius: 4,
          maxBarThickness: 34,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              if (ctx.parsed.y === null) return ` ${ctx.dataset.label.split(" (")[0]}: sin planilla`;
              const pct = ["71,4", "7,1", "21,4"][ctx.datasetIndex];
              return ` ${ctx.dataset.label.split(" (")[0]}: ${fmtUsd(ctx.parsed.y)} (${pct}%)`;
            },
            footer: (items) =>
              items.some((i) => i.parsed.y === null)
                ? "Planilla de noviembre pendiente"
                : `Total del mes: ${fmtUsd(items.reduce((s, i) => s + i.parsed.y, 0))}`,
          },
        },
      },
      scales: {
        x: { stacked: true, grid: { display: false }, ticks },
        y: {
          stacked: true, grid, border: { display: false },
          ticks: { ...ticks, callback: (v) => `$${(v / 1000).toFixed(1)}k` },
        },
      },
    },
  });
}

/* =============================================================================
   Modales, QR, lightbox y protección
   ============================================================================= */
let lastFocused = null;

function openModal(id) {
  lastFocused = document.activeElement;
  const modal = document.getElementById(id);
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  const focusable = modal.querySelector("button");
  if (focusable) focusable.focus();
  icons();
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
  if (document.getElementById("lightbox").hidden) document.body.style.overflow = "";
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

function openQr() {
  const url = (CONFIG.publicUrl || window.location.href).trim();
  const esLocal = /^(file:|https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?)/i.test(url);
  $("#qrUrl").textContent = url;
  $("#qrWarning").hidden = !esLocal;
  $("#qrHintText").textContent = CONFIG.publicUrl
    ? "El QR apunta a la URL pública configurada en CONFIG.publicUrl."
    : "El QR apunta a la dirección actual de esta página.";
  const holder = $("#qrcode");
  holder.innerHTML = "";
  if (window.QRCode) {
    new window.QRCode(holder, {
      text: url,
      width: 210,
      height: 210,
      colorDark: "#0F291E",
      colorLight: "#FFFFFF",
      correctLevel: window.QRCode.CorrectLevel.M,
    });
  } else {
    holder.innerHTML = `<p class="gallery-empty">No se pudo generar el QR (biblioteca no disponible). Copie el enlace mostrado abajo.</p>`;
  }
  openModal("modalQR");
}

async function copyShareUrl() {
  const url = $("#qrUrl").textContent;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
    } else {
      const temp = document.createElement("textarea");
      temp.value = url;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    showToast("Enlace copiado al portapapeles. Ya puede enviarlo a la administradora.");
  } catch (error) {
    const rango = document.createRange();
    rango.selectNodeContents($("#qrUrl"));
    const seleccion = window.getSelection();
    seleccion.removeAllRanges();
    seleccion.addRange(rango);
    showToast("Seleccionamos el enlace para que lo copie con Ctrl/Cmd + C.");
  }
}

let lightboxIndex = 0;

function showPhoto(index) {
  if (!visiblePhotos.length) return;
  lightboxIndex = (index + visiblePhotos.length) % visiblePhotos.length;
  const p = visiblePhotos[lightboxIndex];
  const block = BLOCKS.find((b) => b.b === p.b);
  $("#lbImage").src = p.f;
  $("#lbImage").alt = `Foto ${p.b}.${p.n} · ${p.s}`;
  $("#lbTitle").textContent = `Foto ${p.b}.${p.n} · ${p.s}`;
  $("#lbBlock").textContent = `Bloque ${p.b} — ${block ? block.title : ""}`;
  $("#lbCounter").textContent = `${lightboxIndex + 1} / ${visiblePhotos.length}`;
}

function openLightbox(key) {
  const idx = visiblePhotos.findIndex((p) => `${p.b}_${p.n}` === key);
  if (idx < 0) return;
  showPhoto(idx);
  $("#lightbox").hidden = false;
  document.body.style.overflow = "hidden";
  $("#lightbox .lightbox__close").focus();
}

function closeLightbox() {
  $("#lightbox").hidden = true;
  if ($("#modalCambios").hidden && $("#modalQR").hidden) document.body.style.overflow = "";
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

function downloadPdf() {
  if (!CONFIG.allowPdfDownload) {
    showToast("La descarga del PDF está desactivada en la configuración de este despliegue.");
    return;
  }
  const link = document.createElement("a");
  link.href = CONFIG.pdfUrl;
  link.download = "Informe Preliminar Gestion Terrazas de la Sierra 2026 - actualizado diciembre.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  $("#toastText").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 4200);
}

function initProtection() {
  document.addEventListener("keydown", (e) => {
    const key = (e.key || "").toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    const blocked =
      (mod && ["p", "s"].includes(key)) ||
      key === "f12" ||
      (mod && e.shiftKey && ["i", "j", "c"].includes(key));
    if (blocked) {
      e.preventDefault();
      e.stopPropagation();
      showToast(CONFIG.protectedMessage);
    }
  });

  window.addEventListener("beforeprint", () => showToast(CONFIG.protectedMessage));
  window.addEventListener("afterprint", () => showToast(CONFIG.protectedMessage));

  const protectedTarget = (el) => el && el.closest("img, canvas, .photo-card, .lightbox__figure");
  document.addEventListener("contextmenu", (e) => {
    if (protectedTarget(e.target)) {
      e.preventDefault();
      showToast("Descarga directa de imágenes desactivada. Consulte el PDF oficial autorizado.");
    }
  });
  document.addEventListener("dragstart", (e) => {
    if (protectedTarget(e.target)) e.preventDefault();
  });
}

function initObservers() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const sections = [...document.querySelectorAll("main section[id]")];
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll(".nav__link").forEach((link) =>
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
  );
  sections.forEach((s) => spy.observe(s));

  const kpiObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        animateKpis();
        kpiObserver.disconnect();
      }
    },
    { threshold: 0.35 }
  );
  kpiObserver.observe($("#kpiGrid"));

  window.addEventListener("scroll", () => {
    $("#topbar").classList.toggle("is-scrolled", window.scrollY > 12);
  }, { passive: true });
}

function initEvents() {
  ["#btnCambios", "#btnCambiosInline"].forEach((sel) =>
    $(sel).addEventListener("click", () => openModal("modalCambios"))
  );
  ["#btnQrTop", "#btnQrHero", "#btnQrFooter"].forEach((sel) =>
    $(sel).addEventListener("click", openQr)
  );
  ["#btnPdfTop", "#btnPdfHero", "#btnPdfFooter"].forEach((sel) =>
    $(sel).addEventListener("click", downloadPdf)
  );
  $("#btnCopyUrl").addEventListener("click", copyShareUrl);

  document.querySelectorAll("[data-close]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const id = btn.dataset.close;
      id === "lightbox" ? closeLightbox() : closeModal(id);
    })
  );

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#lightbox").hidden) return closeLightbox();
    if (!$("#modalCambios").hidden) return closeModal("modalCambios");
    if (!$("#modalQR").hidden) return closeModal("modalQR");
  });

  $("#lbPrev").addEventListener("click", () => showPhoto(lightboxIndex - 1));
  $("#lbNext").addEventListener("click", () => showPhoto(lightboxIndex + 1));
  document.addEventListener("keydown", (e) => {
    if ($("#lightbox").hidden) return;
    if (e.key === "ArrowLeft") showPhoto(lightboxIndex - 1);
    if (e.key === "ArrowRight") showPhoto(lightboxIndex + 1);
  });

  $("#searchC1").addEventListener("input", renderC1);
  $("#trimestreC1").addEventListener("change", renderC1);
  $("#searchC2").addEventListener("input", renderC2);
  $("#clearC2").addEventListener("click", () => {
    $("#searchC2").value = "";
    renderC2();
  });

  ["coworking", "vigilancia", "ascensores", "Edif. 1", "Edif. 2", "casas"].forEach((term) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.dataset.term = term;
    btn.textContent = term;
    btn.addEventListener("click", () => {
      const input = $("#searchC2");
      input.value = input.value.trim() === term ? "" : term;
      renderC2();
    });
    $("#chipsC2").appendChild(btn);
  });

  const select = $("#filterBloque");
  BLOCKS.forEach((b) => {
    const option = document.createElement("option");
    option.value = String(b.b);
    option.textContent = `Bloque ${String(b.b).padStart(2, "0")} · ${b.title} (${b.count})`;
    select.appendChild(option);
  });
  select.addEventListener("change", renderGallery);

  $("#filterEstado").addEventListener("click", (e) => {
    const btn = e.target.closest(".seg");
    if (!btn) return;
    document.querySelectorAll("#filterEstado .seg").forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    renderGallery();
  });

  $("#galleryRoot").addEventListener("click", (e) => {
    const card = e.target.closest(".photo-card");
    if (card) openLightbox(card.dataset.key);
  });
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderChanges();
  renderKpis();
  renderC1();
  renderC2();
  renderGallery();
  renderClosing();
  initEvents();
  initCharts();
  initObservers();
  initProtection();
  icons();
});
