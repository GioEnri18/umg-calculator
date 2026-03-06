# Calculadora Científica Git Flow (UMG)

Este proyecto demuestra la implementación de un flujo de trabajo profesional **Git Flow** en una Calculadora Científica modular construida en Node.js.

## 📊 Tabla de Ramas y Significado

| Color (Diagrama) | Nombre de Rama | Descripción en este Proyecto |
|-----------------|----------------|-----------------------------|
| **Azul** 🔵     | `main`         | Rama estable. Contiene las versiones publicadas (v0.1, v0.1.1, v1.0). |
| **Morado** 🟣   | `develop`      | Rama de integración. Aquí se unen las nuevas funciones antes de salir. |
| **Verde** 🟢    | `feature/*`    | Ramas temporales para nuevas funciones (ej: `advanced-ops` para potencia/raíz). |
| **Naranja** 🟠  | `hotfix/*`     | Correcciones urgentes desde `main` (ej: `fix-div` para división segura). |

## 🛠️ Comandos Git Ejecutados

Para replicar el historial exacto:

1. **v0.1**: `git commit -m "feat: initial release v0.1 with sum"` + `git tag v0.1`
2. **Develop**: `git checkout -b develop` + `git commit -m "feat: add subtraction"`
3. **Feature**: `git checkout -b feature/advanced-ops` -> `merge --no-ff` a `develop`.
4. **Hotfix**: `git checkout -b hotfix/fix-div` (desde `main`) -> `merge --no-ff` a `main` y `develop`.
5. **Release**: `git checkout -b release/v1.0` -> `merge --no-ff` a `main` y `develop` + `git tag v1.0`.

## 🚀 Cómo Ejecutar la Calculadora

Asegúrate de tener **Node.js** instalado y ejecuta:

```bash
node index.js
```
