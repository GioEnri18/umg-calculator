# Guía de Flujo Git Flow y Pull Requests (UMG)

En un entorno profesional (como GitHub o GitLab), un **Pull Request (PR)** es una solicitud para fusionar una rama de funcionalidad (`feature`) a la rama de desarrollo (`develop`). Localmente, esto se simula con un merge.

## 🚀 Flujo de Trabajo Paso a Paso

### 1. Ver en qué rama estás
Antes de empezar, siempre verifica tu ubicación:
```bash
git branch
```

### 2. Crear una Nueva Funcionalidad (Feature)
Vamos a crear la función de **Porcentaje**:
```bash
# 1. Asegúrate de estar en develop
git checkout develop

# 2. Crea la rama de la funcionalidad
git checkout -b feature/percentage
```

### 3. Programar la Funcionalidad
Edita el archivo `index.js` y añade:
```javascript
  percentage: (a, b) => (a * b) / 100
```

### 4. Simular el Pull Request (PR)
Cuando termines, debes enviar tus cambios a `develop`:
```bash
# 1. Guarda tus cambios
git add index.js
git commit -m "feat: add percentage operation"

# 2. Regresa a develop para "recibir" el PR
git checkout develop

# 3. Fusiona la rama (Simulación de PR Aceptado)
git merge --no-ff feature/percentage -m "Merge PR #5: Add percentage feature"

# 4. Borra la rama temporal
git branch -d feature/percentage
```

### 5. Pasar a Producción (Release a Main)
Cuando `develop` esté listo para el mundo, lo pasamos a `main`:
```bash
git checkout main
git merge --no-ff develop -m "Release v1.1: New features integrated"
git tag v1.1
```
