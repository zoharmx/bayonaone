# Despliegue a Producción - Bayona Law

## Configuración Completada

Se han realizado las siguientes correcciones y mejoras:

1. ✅ Corrección de la inicialización de GoogleGenAI usando `useMemo`
2. ✅ Corrección de la llamada a la API de Gemini
3. ✅ Actualización de variables de entorno a formato Vite (`VITE_GEMINI_API_KEY`)
4. ✅ Creación de archivo `.env.example` para documentación
5. ✅ Build exitoso sin errores
6. ✅ Configuración de Vercel lista

## Despliegue en Vercel

### Opción 1: Despliegue Automático (Recomendado)

1. **Sube los cambios al repositorio remoto:**
   ```bash
   git push origin main
   ```

2. **Ve a [Vercel](https://vercel.com) e inicia sesión**

3. **Importa tu proyecto:**
   - Click en "Add New..." → "Project"
   - Selecciona tu repositorio de Git
   - Vercel detectará automáticamente que es un proyecto Vite

4. **Configura las variables de entorno:**
   - En la sección "Environment Variables", agrega:
     - Name: `VITE_GEMINI_API_KEY`
     - Value: Tu API Key de Gemini (la que está en `.env.local`)
   - Aplica a: Production, Preview, Development

5. **Click en "Deploy"**
   - Vercel construirá y desplegará tu proyecto automáticamente
   - Te proporcionará una URL de producción

### Opción 2: Despliegue desde CLI

1. **Instala Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Inicia sesión:**
   ```bash
   vercel login
   ```

3. **Despliega:**
   ```bash
   vercel --prod
   ```

4. **Configura la variable de entorno desde el dashboard de Vercel**

## Post-Despliegue

Una vez desplegado:

1. Verifica que el sitio carga correctamente
2. Prueba el AI Assistant para asegurar que la API de Gemini funciona
3. Configura un dominio personalizado en Vercel (opcional)

## Variables de Entorno Requeridas

- `VITE_GEMINI_API_KEY`: Tu API Key de Google Gemini
  - Obtén una en: https://makersuite.google.com/app/apikey

## Notas Importantes

- El archivo `.env.local` NO se sube a Git (está en `.gitignore`)
- Debes configurar las variables de entorno en Vercel manualmente
- Los cambios futuros se desplegarán automáticamente al hacer push a main
