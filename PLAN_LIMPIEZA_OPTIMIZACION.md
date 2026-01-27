# Plan de Limpieza y Optimización del Código

## 📋 Resumen Ejecutivo

Este plan organiza la refactorización del proyecto en fases, aplicando buenas prácticas de programación y optimizando el código existente.

---

## 🎯 Fase 1: Estructura y Organización (Prioridad Alta)

### 1.1 Crear estructura de módulos
**Objetivo**: Separar responsabilidades en módulos reutilizables

**Tareas**:
- [x] Crear `srv/lib/` para utilidades compartidas
- [x] Crear `srv/handlers/` para handlers separados por entidad
- [x] Crear `srv/utils/` para funciones auxiliares
- [x] Crear `srv/config/` para constantes y configuración

**Archivos a crear**:
```
srv/
├── lib/
│   ├── registrador.js      # Sistema de logging configurable
│   ├── ayudante-bd.js     # Utilidades para acceso a BD
│   └── validadores.js     # Validaciones centralizadas
├── handlers/
│   ├── productos.js       # Handlers específicos de productos
│   ├── categorias.js     # Handlers específicos de categorías
│   ├── stocks.js          # Handlers específicos de stock
│   └── manejador-borrador.js # Handlers para gestión de drafts
├── utils/
│   ├── ayudante-categoria.js # Funciones para trabajar con categorías
│   └── generador-codigo.js   # Generación de códigos secuenciales
├── config/
│   └── constantes.js     # Constantes del sistema
├── service.js              # Archivo principal (refactorizado)
├── service.cds
└── annotations.cds
```

---

## 🔧 Fase 2: Eliminación de Código Duplicado (Prioridad Alta)

### 2.1 Extraer función común para obtener category_ID
**Problema**: Lógica duplicada en múltiples handlers

**Solución**: Crear función reutilizable
```javascript
// srv/utils/ayudante-categoria.js
function getCategoryIdFromContext(req) { ... }
```

### 2.2 Centralizar lógica de publicación de draft
**Problema**: Código duplicado en `draftActivate` y `after CREATE`

**Solución**: Crear función `publishProductFromDraft(productId)`

### 2.3 Unificar acceso a base de datos
**Problema**: Acceso directo a SQLite repetido

**Solución**: Crear módulo `db-helper.js` con funciones encapsuladas

---

## 📝 Fase 3: Sistema de Logging (Prioridad Media)

### 3.1 Crear logger configurable
**Objetivo**: Reemplazar `console.log/error/warn` con sistema profesional

**Tareas**:
- [ ] Crear `srv/lib/registrador.js` con niveles (debug, info, warn, error)
- [ ] Configurar según entorno (desarrollo vs producción)
- [ ] Reemplazar todos los `console.*` por logger apropiado

**Beneficios**:
- Logs configurables por nivel
- Fácil deshabilitar logs de debug en producción
- Formato consistente

---

## 🛡️ Fase 4: Manejo de Errores (Prioridad Alta)

### 4.1 Centralizar manejo de errores
**Tareas**:
- [ ] Crear clase de errores personalizados
- [ ] Mejorar mensajes de error (más descriptivos)
- [ ] Agregar códigos de error estándar
- [ ] Implementar logging de errores apropiado

### 4.2 Validaciones centralizadas
**Tareas**:
- [ ] Crear `srv/lib/validadores.js`
- [ ] Mover validaciones comunes aquí
- [ ] Reutilizar en múltiples handlers

---

## ⚡ Fase 5: Optimizaciones de Performance (Prioridad Media)

### 5.1 Optimizar consultas a base de datos
**Tareas**:
- [ ] Cachear consulta de categorías en filtro jerárquico
- [ ] Usar transacciones de forma más eficiente
- [ ] Evitar consultas innecesarias

### 5.2 Mejorar generación de códigos
**Tareas**:
- [ ] Optimizar búsqueda del último código
- [ ] Considerar usar secuencias de BD si es posible

### 5.3 Reducir acceso directo a SQLite
**Tareas**:
- [ ] Usar API de CAP cuando sea posible
- [ ] Solo usar SQLite directo cuando sea absolutamente necesario

---

## 📚 Fase 6: Documentación y Comentarios (Prioridad Baja)

### 6.1 Estandarizar comentarios
**Tareas**:
- [ ] Usar JSDoc para funciones importantes
- [ ] Documentar parámetros y retornos
- [ ] Agregar comentarios de "por qué" no solo "qué"

### 6.2 Crear documentación técnica
**Tareas**:
- [ ] Documentar arquitectura de handlers
- [ ] Explicar flujo de draft
- [ ] Documentar decisiones de diseño

---

## 🧪 Fase 7: Testing y Validación (Prioridad Media)

### 7.1 Agregar validaciones
**Tareas**:
- [ ] Validar estructura de datos
- [ ] Agregar tests unitarios para funciones críticas
- [ ] Validar integridad referencial

---

## 📊 Priorización de Implementación

### ✅ Fase 1: Estructura y Organización - COMPLETADA
**Estado**: ✅ Todos los archivos y directorios creados según especificación

**Archivos creados**:
- ✅ `srv/lib/registrador.js` - Sistema de logging configurable
- ✅ `srv/lib/ayudante-bd.js` - Utilidades para acceso a BD
- ✅ `srv/lib/validadores.js` - Validaciones centralizadas
- ✅ `srv/handlers/productos.js` - Handlers específicos de productos
- ✅ `srv/handlers/categorias.js` - Handlers específicos de categorías
- ✅ `srv/handlers/stocks.js` - Handlers específicos de stock
- ✅ `srv/handlers/manejador-borrador.js` - Handlers para gestión de drafts
- ✅ `srv/utils/ayudante-categoria.js` - Funciones para trabajar con categorías
- ✅ `srv/utils/generador-codigo.js` - Generación de códigos secuenciales
- ✅ `srv/config/constantes.js` - Constantes del sistema

**Estructura verificada**: ✅ Coincide exactamente con la especificación de Fase 1

### Sprint 2 (Importante - Próxima semana)
- [ ] Fase 2: Eliminación de código duplicado
- [ ] Fase 3: Sistema de logging (mejoras)
- [ ] Fase 4: Manejo de errores

### Sprint 3 (Mejoras - Siguiente)
8. ✅ Fase 5: Optimizaciones de performance
9. ✅ Fase 6: Documentación
10. ✅ Fase 7: Testing

---

## 🎨 Buenas Prácticas a Aplicar

### Código
- ✅ DRY (Don't Repeat Yourself) - Eliminar duplicación
- ✅ SOLID principles - Separación de responsabilidades
- ✅ Nombres descriptivos - Variables y funciones claras
- ✅ Funciones pequeñas - Una responsabilidad por función
- ✅ Manejo de errores consistente

### Estructura
- ✅ Módulos por responsabilidad
- ✅ Separación de concerns (lógica, datos, UI)
- ✅ Configuración centralizada

### Performance
- ✅ Evitar consultas N+1
- ✅ Cachear cuando sea apropiado
- ✅ Usar transacciones eficientemente

---

## 📝 Notas de Implementación

- Cada fase debe ser completada y probada antes de continuar
- Mantener compatibilidad hacia atrás durante la refactorización
- Hacer commits frecuentes por cada mejora
- Documentar cambios importantes
