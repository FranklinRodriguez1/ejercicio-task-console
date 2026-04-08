# Ejercicio: The Universal Data Fetcher

## 🎯 Objetivo
Construir un sistema genérico en TypeScript para consumir cualquier API REST de forma reutilizable y segura.

---

## 🌐 Contexto

Vas a consumir una API pública. Puedes elegir una de estas:

- JSONPlaceholder → https://jsonplaceholder.typicode.com  
- Rick & Morty API → https://rickandmortyapi.com/api  

---

## 🧩 Parte 1 — La Interfaz `ApiResponse<T>`

Crea una interfaz genérica que represente cualquier respuesta que pueda devolver tu sistema.

Debe contener:

- El dato que esperas recibir (puede no existir)
- El código de estado HTTP
- Un posible mensaje de error

```ts
// Pista: usa genéricos (<T>) para que sirva con cualquier tipo de dato
interface ApiResponse<T> {
  // ¿Qué campos necesitas aquí?
}