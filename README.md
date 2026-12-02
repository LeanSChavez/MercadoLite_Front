# MercadoLite — Frontend (React + TypeScript)

> **Nota sobre este repositorio:** Este proyecto es una copia pública del desarrollo realizado en equipo dentro de un repositorio privado universitario para la materia **Algoritmos 3** en la **Universidad Nacional de San Martín (UNSAM)**. Se publica con fines de portfolio para mostrar la arquitectura, el modelado de dominio y las buenas prácticas aplicadas.
>
> 🔗 **Repositorio Frontend:** [MercadoLite_Front](https://github.com/LeanSChavez/MercadoLite_Back)

---

## ¿Qué es MercadoLite?

**MercadoLite** es una aplicación web (SPA) para la gestión integral de pedidos, envíos y transportistas. Permite administrar el ciclo de vida operativo de cada entrega desde una interfaz responsiva conectada a una API REST desarrollada en Kotlin y Spring Boot.

### Funcionalidades principales
* **Dashboard operativo:** Visualización rápida del estado general de pedidos, envíos y métricas clave.
* **Gestión y seguimiento de envíos:** Consulta paginada, filtrado dinámico por estado o búsqueda, creación de nuevos envíos y actualización de estados operativos (`Pendiente`, `En camino`, `Demorado`, `Entregado`).
* **Administración de transportistas:** Listado, consulta y alta de nuevos transportistas asignables a las entregas.
* **Manejo de errores y feedback al usuario:** Notificaciones visuales (Toasts) e interceptación controlada de respuestas HTTP (`200`, `400`, `404`, `500`) y pantallas de error.

---

## Stack Tecnológico

* **Core:** React, TypeScript, Vite
* **UI & Estilos:** Chakra UI, CSS3
* **Enrutamiento:** React Router
* **Comunicación HTTP:** Axios
* **Testing:** Vitest, Testing Library
* **Calidad y Automatización:** ESLint, Git Hooks, CI/CD con GitHub Actions

---

## Arquitectura del Proyecto

El código está organizado separando la lógica de dominio, la comunicación con el backend y la capa de presentación:

```text
src/
├── components/       # Componentes reutilizables de interfaz (tablas, layouts, toasts)
│   └── ui/           # Componentes base y configuración de Chakra UI (provider, toaster)
├── domain/           # Modelos y objetos de dominio (Envio, Pedido, Transportista)
├── dtos/             # Data Transfer Objects para paginación, formularios y vistas
├── hooks/            # Custom Hooks (debounce de búsqueda, manejo de notificaciones)
├── pages/            # Vistas completas de la aplicación y sus tests unitarios
│   ├── dashboard/
│   ├── nuevoEnvio/
│   ├── pageError/
│   ├── sharedPage/
│   └── transportistas/
├── services/         # Capa de servicios con Axios para consumo de endpoints REST
├── tests/            # Configuración global y utilidades de renderizado para tests
├── utils/            # Funciones auxiliares y manejo centralizado de errores HTTP
├── routes.tsx        # Definición de rutas de la aplicación
└── main.tsx          # Punto de entrada
```

---

## Aprendizajes Clave

* **Arquitectura Frontend desacoplada:** Separación clara entre componentes visuales, modelos de dominio, DTOs y servicios HTTP con Axios (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), evitando acoplar las vistas directamente a la estructura cruda de la API.
* **Manejo eficiente del estado y ciclo de vida en React:** Uso consciente de `useState`, `useEffect` y Custom Hooks (como *debounce* en búsquedas) para evitar renderizados innecesarios y sincronizar la UI con datos asíncronos.
* **Testing automatizado en Frontend:** Escritura de pruebas unitarias y de integración de componentes con Vitest, mockeando servicios para validar flujos de usuario, formularios y renderizado condicional.
* **Trabajo colaborativo y CI/CD:** Uso de flujos de ramas en Git, revisiones de Pull Requests y pipelines automatizados en GitHub Actions como barrera de calidad antes de integrar cambios.

---

## Instalación y Ejecución Local

1. **Clonar el repositorio:**
   ```bash
   git clone git@github.com:LeanSChavez/MercadoLite_Front.git
   cd MercadoLite_Front
   ```

2. **Instalar dependencias:**
   ```bash
   pnpm install
   ```

3. **Levantar el entorno de desarrollo:**
   ```bash
   pnpm dev
   ```
