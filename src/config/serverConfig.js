/**
 * WOLFTEAM LATAM - Master Configuration (v2.0 Cyber-Tactical Portal)
 * Centralized configuration for server info, live telemetry endpoints,
 * download links, custom armory showcase, patch notes, and community links.
 */

export const serverConfig = {
  // Brand & Identity
  serverName: "WOLFTEAM LATAM",
  shortName: "WT LATAM",
  slogan: "EL COMBATE EVOLUCIONA AQUÍ.",
  metaTitle: "WolfTeam LATAM | Portal Oficial · Ranking en Vivo & v1.6.51",
  metaDescription: "Descubre WolfTeam LATAM v1.6.51: ranking oficial por kills, guerra de clanes, arsenal exclusivo y descarga directa con Launcher NEO.",

  // Official Game Download Link (Direct HTTPS via GitHub Releases - always latest)
  downloadUrl: "https://github.com/coxc4418-hue/wolfteam-latam-client/releases/latest/download/WolfTeam_Latam_Instalador.exe",
  launcherExecutable: "WolfTeam_Latam_Instalador.exe",
  targetOs: "Windows PC",
  downloadNote: "Descarga directa del instalador oficial v1.6.51 (.exe) con Launcher NEO y auto-actualizador delta incluido.",

  // Official Logo & Hero Assets
  logoUrl: "/logo.png",
  heroBgUrl: "/assets/hero_neo_battlefield.jpg",

  // Live Telemetry & Ranking Endpoints (HTTPS primary synced from AWS MySQL + bundled instant fallback)
  liveStats: {
    remoteUrl: "https://raw.githubusercontent.com/coxc4418-hue/wolfteam-latam-web/live-data/live-stats.json",
    fallbackUrl: "/live-stats.json",
    refreshIntervalMs: 120000
  },

  // Server Status Metadata
  serverStatus: {
    currentStatus: "ONLINE",
    statusText: "Servidor Activo 24/7",
    maintenanceNotice: "Servidores dedicados AWS activos 24/7 para toda Latinoamérica. El Launcher NEO descarga automáticamente cada parche delta.",
    regionNode: "AWS US-East (Baja Latencia LATAM)",
    clientVersion: "v1.6.51 · Launcher NEO",
    apiEndpoint: null,
    isOnline: true
  },

  // Community & Social Links
  socialLinks: {
    discord: "https://discord.gg/pns8p5Uepy",
    whatsapp: "https://chat.whatsapp.com/EZHpQt8nvk239OpiuhEUAa",
    tiktok: "https://www.tiktok.com/@wolfteam.latam?_r=1&_t=ZS-9ABDtLcIVD0",
    facebook: "https://discord.gg/pns8p5Uepy",
    community: "https://discord.gg/pns8p5Uepy"
  },

  // Game Modes & Requirements Disclaimers
  modesNote: "Modos clásicos y competitivos de WolfTeam LATAM. La rotación de salas se actualiza dinámicamente desde el servidor.",
  requirementsNote: "Requisitos optimizados para correr fluido incluso en PCs de gama básica. El Launcher NEO mantiene tu cliente actualizado al instante.",

  // Major Updates / Changelogs Showcase
  updates: [
    {
      id: "v1.6.51",
      version: "v1.6.51",
      tag: "ÚLTIMO PARCHE · LIVE",
      tagColor: "#00f0ff",
      date: "Diciembre 2026",
      title: "Balance CryHP Suave (0.7 HP/s) en Todos los Modos",
      summary: "Reequilibrio táctico del decaimiento de vida extra del Lobo: ahora el CryHP desciende suavemente a 0.7 HP/s en todos los modos competitivos para combates más intensos y justos.",
      image: "/assets/update_cryhp_wolf.jpg",
      highlights: [
        "Decaimiento constante de 0.7 HP/s en todos los modos de juego",
        "Motor object.lto optimizado y parche delta ligero de solo 2.9 MB",
        "Cero reinstalación: el Launcher NEO lo aplica en segundos"
      ]
    },
    {
      id: "v1.6.50",
      version: "v1.6.50",
      tag: "COLECCIÓN MÍTICA",
      tagColor: "#a855f7",
      date: "Temporada 1",
      title: "Arsenal Eclipse Imperial & Alas de Demonio",
      summary: "Llega el set más codiciado del servidor: acabado negro obsidiana con cristal violeta brillante, emblema del lobo dorado y las legendarias Alas de Demonio reactivas por equipo.",
      image: "/assets/update_eclipse_wings.jpg",
      highlights: [
        "M4A1 Eclipse Imperial + Deagle Eclipse Imperial con brillo violeta/oro",
        "Alas de Demonio (Rojo Sangre en equipo Rojo · Violeta Abismal en Azul)",
        "Disponible en eventos especiales y recompensas competitivas"
      ]
    },
    {
      id: "launcher-neo",
      version: "NEO ENGINE",
      tag: "INFRAESTRUCTURA",
      tagColor: "#10b981",
      date: "Activo 24/7",
      title: "Launcher NEO + Parches Delta & Canal de Clanes",
      summary: "Infraestructura dedicada en AWS US-East con baja latencia para LATAM, registro directo integrado, verificación de integridad y Canal Exclusivo de Clanes activo.",
      image: "/assets/highlight_arena_combat.jpg",
      highlights: [
        "Instalador único .exe con actualización automática incremental",
        "3 Canales dedicados: New Players, Global 1 y Clanes",
        "Sistema de registro instantáneo y ranking sincronizado"
      ]
    }
  ],

  // Real In-Game Custom Armory Catalog (Actual server skin PNGs)
  customArmory: [
    { id: 3150, name: "M4A1 Eclipse Imperial", category: "Rifles", rarity: "MÍTICA", color: "#a855f7", image: "/assets/designs/3150.png", desc: "Obsidiana con cristal morado brillante y emblema del lobo dorado." },
    { id: 1031, name: "Deagle Eclipse Imperial", category: "Secundarias", rarity: "MÍTICA", color: "#a855f7", image: "/assets/designs/1031.png", desc: "Pistola de alto calibre a juego con la colección Eclipse Imperial." },
    { id: 13010, name: "Alas de Demonio", category: "Mochilas", rarity: "LEGENDARIA", color: "#f43f5e", image: "/assets/designs/13010.png", desc: "Alas de membrana y hueso: rojo sangre (Rojo) o violeta abismal (Azul)." },
    { id: 3062, name: "FANAS AT Trueno", category: "Rifles", rarity: "ÉPICA", color: "#00f0ff", image: "/assets/designs/3062.png", desc: "Acero de tormenta con rayos eléctricos azules y chispas al disparar." },
    { id: 1006, name: "DE-50 Trueno", category: "Secundarias", rarity: "ÉPICA", color: "#00f0ff", image: "/assets/designs/1006.png", desc: "Descarga eléctrica de alto impacto en cada disparo." },
    { id: 2005, name: "K3-TK Trueno", category: "Cuchillo", rarity: "ÉPICA", color: "#00f0ff", image: "/assets/designs/2005.png", desc: "Hoja táctica energizada de la serie Trueno." },
    { id: 3080, name: "XEM-8 Legend Royal", category: "Rifles", rarity: "LEGENDARIA", color: "#f59e0b", image: "/assets/designs/3080.png", desc: "Oro antiguo mate con chasis negro estilo Legend Royal." },
    { id: 3002, name: "AKEI-47 Oro Dragón", category: "Rifles", rarity: "LEGENDARIA", color: "#f59e0b", image: "/assets/designs/3002.png", desc: "Acabado dorado esculpido con dragón imperial." },
    { id: 3068, name: "XEM-8 Dogfight", category: "Rifles", rarity: "ESPECIAL", color: "#38bdf8", image: "/assets/designs/3068.png", desc: "Blanco táctico edición aerocomabate con gráficos Dogfight." },
    { id: 3115, name: "XEM-8 Pride", category: "Rifles", rarity: "ESPECIAL", color: "#ec4899", image: "/assets/designs/3115.png", desc: "Edición especial multicolor vibrante con arte conmemorativo." },
    { id: 3046, name: "SZ-552 AW Neón", category: "Rifles", rarity: "BETA", color: "#22d3ee", image: "/assets/designs/3046.png", desc: "Diseño fluorescente exclusivo de la Colección Beta Neón." },
    { id: 5008, name: "TOMMY-45 Neón", category: "Rifles", rarity: "BETA", color: "#22d3ee", image: "/assets/designs/5008.png", desc: "Subfusil táctico energizado de la línea Beta Neón." }
  ],

  // Best Moments & Esports Media Highlights
  highlights: [
    {
      id: "paien-clutch",
      category: "Combate Lobo",
      duration: "CLIP DESTACADO",
      title: "Asalto en Laboratorio Paien: 1v4 en Forma Lobo",
      subtitle: "Saltos de pared, CryHP 0.7 HP/s y contraataque letal en el último segundo.",
      tag: "MODO LOBO VS HUMANO",
      image: "/assets/highlight_arena_combat.jpg",
      views: "TikTok Oficial",
      ctaUrl: "https://www.tiktok.com/@wolfteam.latam?_r=1&_t=ZS-9ABDtLcIVD0"
    },
    {
      id: "eclipse-showcase",
      category: "Arsenal & Skins",
      duration: "SHOWCASE 4K",
      title: "M4A1 Eclipse Imperial + Alas de Demonio en Partida",
      subtitle: "Mira cómo lucen los destellos violetas y las alas en pleno campo de batalla.",
      tag: "COLECCIÓN MÍTICA",
      image: "/assets/update_eclipse_wings.jpg",
      views: "Exclusivo LATAM",
      ctaUrl: "https://www.tiktok.com/@wolfteam.latam?_r=1&_t=ZS-9ABDtLcIVD0"
    },
    {
      id: "cryhp-rampage",
      category: "Headshots & Rachas",
      duration: "PARTE 1 · v1.6.51",
      title: "Racha Imparable tras el Parche CryHP Suave",
      subtitle: "El nuevo balance permite duelos más técnicos entre lobos ágiles y francotiradores.",
      tag: "PARCHE v1.6.51",
      image: "/assets/update_cryhp_wolf.jpg",
      views: "Comunidad WT",
      ctaUrl: "https://discord.gg/pns8p5Uepy"
    },
    {
      id: "fortress-duel",
      category: "Combate Lobo",
      duration: "ESPORTS LATAM",
      title: "Choque de Escuadrones en Fortaleza Nocturna",
      subtitle: "Estrategia de equipo, granadas tácticas y control total del mapa.",
      tag: "GUERRA DE CLANES",
      image: "/assets/hero_neo_battlefield.jpg",
      views: "Temporada 1",
      ctaUrl: "https://discord.gg/pns8p5Uepy"
    }
  ]
};

export default serverConfig;
