import type { CatalogCombo } from "../components/catalog/CareerCombos";
import type { CatalogGroup } from "../components/catalog/CareerGroups";

export const softwareGroups: CatalogGroup[] = [
  { name: "Desarrollo", applications: [
    { id: "vscode", name: "VS Code", description: "Editor de código", installed: true },
    { id: "git", name: "Git", description: "Control de versiones", installed: true },
    { id: "node", name: "Node.js", description: "Recomendado para estudiantes" },
    { id: "postman", name: "Postman", description: "Herramienta profesional" },
  ] },
  { name: "Infraestructura", applications: [
    { id: "docker", name: "Docker", description: "Contenedores locales", installed: true },
    { id: "dbeaver", name: "DBeaver", description: "Herramienta profesional" },
    { id: "podman", name: "Podman", description: "Recomendado para estudiantes" },
    { id: "filezilla", name: "FileZilla", description: "Herramienta profesional" },
  ] },
  { name: "Lenguajes", applications: [
    { id: "python", name: "Python", description: "Lenguaje de programación", installed: true },
    { id: "openjdk", name: "OpenJDK", description: "Herramienta profesional" },
    { id: "rust", name: "Rust", description: "Recomendado para estudiantes" },
    { id: "gcc", name: "GCC", description: "Herramienta profesional" },
  ] },
  { name: "Productividad", applications: [
    { id: "obsidian", name: "Obsidian", description: "Recomendado para estudiantes" },
    { id: "insomnia", name: "Insomnia", description: "Herramienta profesional" },
    { id: "zotero", name: "Zotero", description: "Recomendado para estudiantes" },
    { id: "devdocs", name: "DevDocs", description: "Herramienta profesional" },
  ] },
];

export const softwareCombos: CatalogCombo[] = [
  { name: "Combo Web", applicationIds: ["node", "postman"] },
  { name: "Combo Móvil", applicationIds: ["openjdk", "postman"] },
  { name: "Combo IA", applicationIds: ["dbeaver", "devdocs"] },
  { name: "Combo DevOps", applicationIds: ["podman", "filezilla"] },
];
