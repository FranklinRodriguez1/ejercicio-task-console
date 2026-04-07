# 🧠 Proyecto: Task Manager CLI con API (TypeScript)

## 🎯 Objetivo

Construir una aplicación en consola usando Node.js + TypeScript que permita:

- Consumir una API externa
- Manejar tareas
- Aplicar promesas (`async/await`)
- Usar `interface`, `type`, `class` y genéricos
- Transformar y filtrar datos

---

## 🚀 Funcionalidades

La aplicación debe poder:

1. Obtener todas las tareas desde una API
2. Obtener una tarea por ID
3. Crear una nueva tarea
4. Filtrar tareas:
   - Completadas
   - Pendientes
5. Mostrar una versión resumida de tareas (preview)

---

## 🧱 Estructura del proyecto

```
src/
│
├── models/        # Tipos y estructuras (interface, type)
├── services/      # Peticiones HTTP (fetch, promesas, genéricos)
├── controllers/   # Lógica del negocio
└── index.ts       # Punto de entrada
```

---

## 🪜 Pasos para construir el proyecto

### 1️⃣ Definir el modelo de datos

- Crear la estructura de una tarea
- Definir tipos derivados (estado, preview, etc.)

📌 Objetivo:
Separar los datos de la lógica

---

### 2️⃣ Crear un servicio genérico de API

- Crear una clase reutilizable
- Implementar métodos HTTP (GET, POST)
- Usar `fetch`
- Manejar promesas (`async/await`)
- Tipar las respuestas con genéricos `<T>`

📌 Objetivo:
Aprender a trabajar con datos dinámicos tipados

---

### 3️⃣ Crear el controlador

- Consumir el servicio API
- Manejar la lógica de negocio
- Filtrar tareas
- Crear nuevas tareas

📌 Objetivo:
Separar la lógica de negocio del acceso a datos

---

### 4️⃣ Implementar el punto de entrada (index.ts)

- Ejecutar funciones del controlador
- Mostrar resultados en consola
- Simular uso real

📌 Objetivo:
Ver cómo se conecta todo

---

### 5️⃣ Transformación de datos

Aplicar:

- `Pick` → seleccionar propiedades
- `Omit` → excluir propiedades
- `Partial` → hacer propiedades opcionales

📌 Objetivo:
Manipular estructuras de datos correctamente

---

### 6️⃣ Manejo de errores (opcional pero recomendado)

- Usar `try/catch`
- Validar respuestas de la API

📌 Objetivo:
Evitar fallos inesperados

---

## ⚠️ Reglas importantes

- ❌ No usar `any`
- ❌ No mezclar lógica con modelos
- ✔ Tipar todo correctamente
- ✔ Usar `async/await`
- ✔ Mantener estructura limpia

---

## 🧠 Conceptos que estás practicando

- Promesas en TypeScript
- Fetch API
- Clases y encapsulación
- Interfaces vs Types
- Genéricos (`<T>`)
- Separación de responsabilidades
- Arquitectura básica de proyecto

---

## 🚀 Siguiente nivel (mejoras)

- Agregar métodos PUT / PATCH / DELETE
- Crear un tipo `ApiResponse<T>`
- Manejo avanzado de errores
- Integrar con Next.js o NestJS
- Persistencia con base de datos

---

## 🏁 Resultado esperado

Una aplicación funcional en consola que:

- Consume datos reales
- Está bien estructurada
- Usa buenas prácticas de TypeScript
- Es escalable y mantenible
