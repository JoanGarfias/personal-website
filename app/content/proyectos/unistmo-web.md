---
id: unistmo-web
period: Febrero de 2026 - Actualidad
team: Colaborativo
teamSize: 7
collaborators: ["Joan Garfias", "Karla G.", "Jeremy O.", "Juan E.", "Sadie B.", "Joshua H.", "Orlando C."]
location: Oaxaca de Juárez, México
---

## Contexto
Nuevo sitio web institucional de la Universidad del Istmo, una universidad pública con tres campus en el Istmo de Tehuantepec (Tehuantepec, Juchitán e Ixtepec) que necesitaba renovar su presencia digital. El proyecto sigue en desarrollo y ya puede consultarse una versión de demostración.

## Problema
El sitio anterior era difícil de navegar, no se adaptaba a celulares y cada actualización de contenido pasaba por el equipo técnico. Por eso la información para aspirantes, estudiantes y profesores quedaba desactualizada.

## Solución
Un sitio con arquitectura desacoplada: Astro genera páginas estáticas de carga rápida y Strapi funciona como gestor de contenidos (headless CMS) sobre PostgreSQL. Así el personal de la universidad publica noticias, eventos y avisos sin tocar código y sin depender del equipo técnico.

## Qué hice yo
*   **Desarrollo del sitio:** Desarrollé el nuevo sitio institucional con una arquitectura desacoplada (Astro SSG, Strapi headless CMS, TypeScript y PostgreSQL) para que el personal edite el contenido sin depender del equipo técnico.
*   **CI/CD:** Implementé el pipeline de integración y despliegue continuo con GitHub Actions, Docker y Nginx.
*   **Navegación:** Reorganicé la arquitectura de navegación a partir de un estudio de card sorting con usuarios, para que los menús sigan la forma en que aspirantes y estudiantes buscan la información.

## Decisiones técnicas
*   **Astro (SSG):** Un sitio institucional es mayormente contenido; generar páginas estáticas da tiempos de carga cortos y buen funcionamiento en celular.
*   **Strapi como headless CMS:** Da autonomía al personal para gestionar el contenido, separado de la capa de presentación.
*   **TypeScript y PostgreSQL:** Tipos compartidos para el contenido que llega del CMS y una base de datos relacional para guardarlo.
*   **GitHub Actions, Docker y Nginx:** Cada cambio se construye y despliega de forma automática y repetible, con el mismo entorno en desarrollo y en producción.

## Retos
Migrar la gran cantidad de información histórica de la universidad a la nueva estructura del CMS sin perder datos importantes, y ordenar decenas de secciones en una navegación que los usuarios entiendan.

## Resultado
Una versión de demostración funcional que carga más rápido y funciona mejor en celular que el sitio anterior, con una navegación organizada según el estudio con usuarios. El proyecto sigue en desarrollo para publicarse como sitio oficial.
