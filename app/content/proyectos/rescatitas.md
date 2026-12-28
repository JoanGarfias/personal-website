---
id: rescatitas
period: Febrero 2026 - Julio 2026
team: Individual
teamSize: 1
location: Santo Domingo Tehuantepec, Oaxaca
---

## Contexto
Rescatitas es una aplicación Android para reportar y localizar mascotas perdidas. La desarrollé, junto con su API, como proyecto de la materia Desarrollo de Aplicaciones Móviles en la Universidad del Istmo. El nombre combina *rescatistas* y *patitas*.

## Problema
Cuando se pierde una mascota, lo habitual es publicarla en grupos de Facebook o WhatsApp. El alcance se limita a quienes están en esos grupos, y muchas publicaciones omiten datos importantes, como la raza, las señas particulares o el último lugar donde se le vio.

## Solución
Una app que reúne los reportes en un solo lugar, con un formato estándar y una ubicación en el mapa:

*   **Reportes** con foto, datos de la mascota, fecha de extravío, teléfono y ubicación, tomada del GPS o marcada en el mapa.
*   **Mapa** con los reportes recientes, centrado en la posición de quien lo consulta.
*   **Contacto directo** con el dueño: llamada o SMS con el mensaje ya redactado.
*   **Cuenta de usuario** con historial de reportes propios, favoritos y sesión persistente.

## Qué hice yo
Desarrollé el proyecto completo: la app en Kotlin, la API REST en Laravel, el modelo de datos en PostgreSQL, el almacenamiento de fotos en la nube y la configuración de despliegue con Docker y Nginx.

## Decisiones técnicas
*   **Kotlin y Jetpack Compose:** interfaz declarativa con Material Design 3, una sola Activity y navegación con Navigation Compose.
*   **MVVM con estados sellados:** cada flujo define sus estados (en espera, cargando, éxito o error) en una `sealed class`, y la interfaz reacciona a ellos. Un `BaseViewModel` genérico evita repetir esa lógica y solo expone el estado en modo lectura.
*   **API propia en Laravel:** los datos viven en el servidor y no en el teléfono, así que otro cliente, como una web, podría usar la misma API.
*   **Laravel Sanctum:** autenticación con tokens que se revocan al cerrar sesión. Un interceptor de OkHttp los añade a cada petición.
*   **Permisos validados en el servidor:** la app solo muestra el botón de eliminar al autor del reporte, y la API lo comprueba de nuevo antes de borrar.
*   **Cloudflare R2:** las fotos se guardan fuera de la base de datos, que solo conserva su URL.

## Retos
El inicio de sesión me obligó a pensar en el manejo del estado de toda la app: qué mostrar mientras carga, cómo conservar la sesión y cómo distinguir un dato incorrecto de una falla del servidor o de la conexión. Lo resolví con estados explícitos y mensajes distintos para cada tipo de error. También bloqueé el botón de publicar durante el envío, para que un doble toque no genere reportes duplicados.

## Resultado
La versión 1.0.1 está publicada como [APK en GitHub](https://github.com/JoanGarfias/rescatitas/releases/latest) y cubre el flujo principal: registrarse, reportar una mascota, encontrarla en la lista o en el mapa y contactar a su dueño. Los siguientes pasos son llevar a la app los comentarios y la búsqueda, que ya existen en la API, y permitir marcar una mascota como encontrada.
