/**
 * Catálogo de proyectos del portafolio.
 * Para publicar un proyecto próximo (ej. Veterinaria o Hospedaje),
 * cambia `status` a "live" o "in-progress" y agrega `demoUrl` y `repoUrl`.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "jsoftsystem-venta",
    title: "JSoftSystem: Sistema de ventas",
    category: "Comercio y facturación",
    status: "in-progress",
    statusLabel: "En desarrollo",
    description:
      "Sistema web para gestión comercial, ventas, inventario y facturación con arquitectura modular, autenticación y diseño responsivo.",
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
    title: "JSoftSystem: Clínica y veterinaria",
    category: "Salud y gestión clínica",
    status: "upcoming",
    statusLabel: "Próximamente",
    description:
      "Plataforma para clínicas veterinarias con historial clínico de mascotas, agenda de citas, control de vacunas, inventario y cobros.",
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
    title: "JSoftSystem: Hospedaje y reservas",
    category: "Hotelería y reservas",
    status: "upcoming",
    statusLabel: "Próximamente",
    description:
      "Sistema web para administración hotelera con disponibilidad en tiempo real, reservas, check-in, control de habitaciones y reportes.",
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
