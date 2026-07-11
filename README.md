# React Integration Sprint - Grupo C 🚀
**Materia:** Diseño Web

Este proyecto es un Producto Mínimo Viable (MVP) desarrollado en un entorno colaborativo de 45 minutos. La aplicación consume datos de la API pública de **Rick and Morty**, utilizando componentes reutilizables, paso de propiedades (Props) y un sistema de navegación dinámico.

## 🛠️ Tecnologías y Herramientas
* **Framework:** React (Vite)[cite: 1]
* **Enrutamiento:** React Router Dom[cite: 1]
* **Consumo de API:** Fetch API asíncrono con `useEffect`[cite: 1]
* **Control de Versiones:** GitHub (Flujo de trabajo basado en Pull Requests)[cite: 1]

## 📌 API Utilizada
* **Rick and Morty API**[cite: 1]
* **Endpoint:** `https://rickandmortyapi.com/api/character`[cite: 1]
* **Uso:** Renderizado dinámico de tarjetas de personajes con información de ID, nombre, especie, estado e imagen[cite: 1].

## 👥 Integrantes y Roles
* **Daniel Carpio (Líder Técnico / Rutas y Layout):**
    * Configuración de `BrowserRouter`, `Routes` y `Route`[cite: 1].
    * Creación de páginas `Home` y `About`[cite: 1].
    * Implementación de la barra de navegación (`Navbar`)[cite: 1].
* **Michael Peralta & Joseph Castro (Lógica y Componentes):**
    * Consumo asíncrono de la API mediante `useEffect`[cite: 1].
    * Creación de componente reutilizable `CharacterCard` (Hijo) que recibe datos por `Props`[cite: 1].
    * Mapeo y renderizado de la lista en la página principal (`Home`)[cite: 1].

## 🌳 Flujo de Git Utilizado
Para cumplir las reglas de desarrollo del taller, se implementó la siguiente política de branching[cite: 1]:
1. **Rama main protegida:** No se realizaron commits directos a `main`[cite: 1].
2. **Ramas por característica:** Cada integrante trabajó en su propia rama nombrándola con su apellido[cite: 1]:
    * `feature/carpio-routing`[cite: 1]
    * `feature/peralta-api`[cite: 1]
    * `feature/castro-api`[cite: 1]
3. **Integración:** Se abrieron Pull Requests (PR) en GitHub, revisados y aprobados de manera cruzada antes de realizar el `Merge` final[cite: 1].
