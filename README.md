# LinkedIn CV Auto-Aplicador - Manual de Usuario

## 📋 Descripción General

Sistema automatizado para aplicar tu CV a vacantes de **Manager IT**, **Cloud**, **Azure** y **Arquitecto Azure** en LinkedIn. La aplicación permite seleccionar manualmente las ofertas más relevantes y mantiene un límite de 10 aplicaciones diarias.

## 🚀 Características Principales

### ✨ Interfaz de Usuario
- **Panel de control completo** con estadísticas en tiempo real
- **Visualización detallada** de ofertas de trabajo
- **Sistema de selección manual** para mayor control
- **Carga de CV** con drag & drop
- **Diseño responsive** para desktop y móvil

### 🎯 Filtros de Búsqueda
- **Palabras clave específicas**: Manager IT, Cloud Manager, Azure Manager, Azure Architect
- **Filtros por ubicación** geográfica
- **Filtros por nivel senior** (Mid-Senior y Executive)
- **Ofertas recientes** (últimas 24-48 horas)

### 📊 Control y Seguimiento
- **Límite diario configurable** (por defecto 10 aplicaciones)
- **Contador de aplicaciones** diarias y totales
- **Historial de aplicaciones** con localStorage
- **Barra de progreso visual** del objetivo diario

## 🔧 Cómo Usar la Aplicación

### 1. Preparación Inicial
```bash
# Abrir el archivo HTML en tu navegador
open linkedin_cv_app.html
```

### 2. Configuración Básica
1. **Subir tu CV**: Arrastra o selecciona tu archivo PDF/DOC
2. **Configurar palabras clave**: Personaliza los términos de búsqueda
3. **Establecer ubicación**: Define tu zona de búsqueda preferida
4. **Ajustar límite diario**: Modifica según tus necesidades (máx. 50)

### 3. Búsqueda de Vacantes
1. Hacer clic en **"🔎 Buscar Vacantes"**
2. Revisar las ofertas mostradas con detalles completos:
   - Título del puesto y empresa
   - Ubicación y fecha de publicación
   - Descripción y requisitos
   - Número de candidatos y salario
   - Tags de tecnologías (Azure, Cloud, Manager)

### 4. Selección y Aplicación
1. **Marcar vacantes** usando los checkboxes
2. **Revisar detalles** de cada oferta antes de aplicar
3. **Confirmar selección** y hacer clic en "📨 Aplicar a Seleccionadas"
4. **Seguir progreso** en tiempo real

## 🤖 Automatización con LinkedIn

### Script de Automatización
El archivo `linkedin_automation.js` proporciona automatización real en LinkedIn:

```javascript
// Cargar script en la consola de LinkedIn
// Ir a linkedin.com/jobs
// Pegar el contenido del archivo linkedin_automation.js
// Ejecutar: linkedinAutoApplicator.startAutomation()
```

### Funciones Principales del Script

#### Inicialización
```javascript
const autoApplicator = new LinkedInAutoApplicator({
    dailyLimit: 10,
    keywords: ['Manager IT', 'Cloud Manager', 'Azure Manager'],
    location: 'Madrid, España',
    delay: 5000
});
```

#### Comandos de Consola
```javascript
// Iniciar automatización completa
linkedinAutoApplicator.startAutomation()

// Solo buscar trabajos
linkedinAutoApplicator.searchJobs()

// Detener proceso
linkedinAutoApplicator.stop()
```

## ⚙️ Configuración Avanzada

### Personalizar Palabras Clave
```javascript
const config = {
    keywords: [
        'Senior Azure Architect',
        'Cloud Infrastructure Manager', 
        'DevOps Team Lead',
        'Principal Cloud Engineer'
    ]
};
```

### Filtros de Ubicación
```javascript
const locations = [
    'Madrid, España',
    'Barcelona, Cataluña', 
    'Valencia, Valencia',
    'Sevilla, Andalucía'
];
```

### Ajustar Delays y Límites
```javascript
const config = {
    delay: 3000,        // 3 segundos entre acciones
    dailyLimit: 15,     // 15 aplicaciones máximo
    timeout: 10000      // 10 segundos timeout
};
```

## 🔒 Consideraciones de Seguridad

### Buenas Prácticas
- ✅ **Usar delays** entre aplicaciones (3-5 segundos)
- ✅ **Respetar límites diarios** (máx. 10-15 aplicaciones)
- ✅ **Revisar manualmente** las ofertas antes de aplicar
- ✅ **Personalizar CV** según el puesto
- ✅ **Variar horarios** de uso

### Limitaciones de LinkedIn
- ⚠️ LinkedIn puede **limitar aplicaciones** si detecta comportamiento automatizado
- ⚠️ **Easy Apply** no siempre disponible
- ⚠️ Algunas ofertas requieren **formularios adicionales**
- ⚠️ **Captchas** pueden interrumpir el proceso

## 📱 Uso Responsable

### Recomendaciones Éticas
1. **Aplicar solo a ofertas relevantes** para tu perfil
2. **Leer descripciones completas** antes de aplicar
3. **Mantener CV actualizado** y específico
4. **No sobrecargar** el sistema con aplicaciones masivas
5. **Seguir términos de uso** de LinkedIn

### Límites Sugeridos
- **Máximo 10 aplicaciones diarias** para evitar restricciones
- **Pausas de 30-60 segundos** entre aplicaciones
- **Revisión manual** de al menos 50% de las ofertas
- **Uso en horarios laborales** (9:00-18:00)

## 🛠️ Resolución de Problemas

### Problemas Comunes

#### Error: "No estás en LinkedIn"
```bash
Solución: Navegar a linkedin.com/jobs antes de ejecutar
```

#### Error: "Easy Apply no disponible"
```bash
Solución: La oferta requiere aplicación externa
```

#### Error: "Límite diario alcanzado"
```bash
Solución: Esperar al día siguiente o aumentar límite
```

#### Error: "CV no cargado"
```bash
Solución: Subir archivo PDF/DOC válido (máx. 5MB)
```

### Debugging
```javascript
// Activar logs detallados
localStorage.setItem('debugMode', 'true');

// Ver estadísticas actuales  
console.log(linkedinAutoApplicator.applicationsToday);
console.log(linkedinAutoApplicator.totalApplications);
```

## 📊 Métricas y Analytics

### Datos Almacenados
- **Aplicaciones diarias** y fecha
- **Total de aplicaciones** histórico
- **Configuración personalizada** del usuario
- **Historial de búsquedas** (en desarrollo)

### Informes Generados
- Tasa de éxito por palabra clave
- Empresas más aplicadas
- Evolución temporal de aplicaciones
- Análisis de respuestas (manual)

---

## 🎯 Objetivos del Sistema

Este sistema está diseñado específicamente para profesionales IT que buscan posiciones de **liderazgo técnico** en **cloud computing** y **Azure**. El enfoque en la **selección manual** garantiza aplicaciones de calidad sobre cantidad, maximizando las posibilidades de respuesta positiva.

**¡Éxito en tu búsqueda de empleo! 🚀**
