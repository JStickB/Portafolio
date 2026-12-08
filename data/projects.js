/**
 * Catálogo de proyectos del portafolio.
 * Para publicar un proyecto próximo (ej. Veterinaria o Hospedaje),
 * cambia `status` a "live" o "in-progress" y agrega `demoUrl` y `repoUrl`.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "jsoftsystem-venta",
    title: "JSoftSystem — Sistema de Ventas",
    category: "Comercio & Facturación",
    status: "in-progress",
    statusLabel: "En desarrollo",
    description:
      "Sistema web integral para la gestión comercial, control de ventas, inventario y facturación. Construido con arquitectura modular (core / shared / features), autenticación segura y diseño multi-tema responsivo.",
    technologies: [
      ".NET 8",
      "C#",
      "Web API",
      "Angular",
      "TypeScript",
      "Tailwind CSS",
      "MySQL"
    ],
    demoUrl: "https://jstickb.github.io/JSoftSystem-Venta/",
    repoUrl: "https://github.com/JStickB/JSoftSystem-Venta",
    previewType: "sales"
  },
  {
    id: "jsoftsystem-veterinaria",
    title: "JSoftSystem — Clínica & Veterinaria",
    category: "Salud & Gestión Clínica",
    status: "upcoming",
    statusLabel: "Próximamente",
    description:
      "Plataforma para la administración de clínicas veterinarias: registro clínico de mascotas, agenda de citas médicas, historial de vacunas y tratamientos, control de stock e integración de cobros.",
    technologies: [
      ".NET 8",
      "C#",
      "Web API",
      "Angular",
      "TypeScript",
      "Tailwind CSS",
      "MySQL"
    ],
    demoUrl: "",
    repoUrl: "",
    previewType: "vet"
  },
  {
    id: "jsoftsystem-hospedaje",
    title: "JSoftSystem — Hospedaje & Reservas",
    category: "Hotelería & Reservas",
    status: "upcoming",
    statusLabel: "Próximamente",
    description:
      "Sistema web para la gestión de hoteles y alojamientos: calendario de disponibilidad en tiempo real, reservas, check-in y check-out, administración de habitaciones, tarifas y reportes gerenciales.",
    technologies: [
      ".NET 8",
      "C#",
      "Web API",
      "Angular",
      "TypeScript",
      "Tailwind CSS",
      "MySQL"
    ],
    demoUrl: "",
    repoUrl: "",
    previewType: "hotel"
  }
];
