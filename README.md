# Control de Gastos 💵​🤑​💸​💲​

Planificador de gastos, hecho en ReactJS con TypeScript, con las siguientes características:

- Se define un presupuesto.
- Se pueden registrar "Gastos" (nombre, cantidad, categoria y fecha).
- La app muestra el listado de gastos, calcula el total de estos, el presupuesto restante y el porcentaje del presupuesto gastado.
- En el listado de gastos, en cada ítem tenemos acciones "swipe"(deslizar), hacia la derecha "actualiza" la info del gasto; hacia la izquierda "elimina" el gasto.
- Barra de filtro de gastos por "categoría".
- Cuenta con botón de "Resetear App" para reiniciar todo.
- Usa "localStorage" para almacenar los gastos y el presupuesto.
- Usa el hook "useReducer" para manejar el estado de los gastos.
- Uso del hook "useMemo" para el performance.
- Usa "Context API" para el estado global.
- Utiliza TailwindCSS para los estilos.


## Run Server 🏃​

Para **desarrollo**: 

1) Instalar dependencias.

```bash
pnpm i
```

2) Correr servidor con:

```bash
pnpm run dev
```
___

Para **producción**: 

1) Repetir pasos No.1 de desarrollo.

2) Generar carpeta "dist" con:

```bash
pnpm run build
```

3) Subir carpeta "dist" al servidor.
    
## Dependencias ​👨‍💻

| Dependencia       | Descripción                                                        |
| ----------------- | ------------------------------------------------------------------ |
| [uuid](https://www.npmjs.com/package/uuid) | Genera "ids" unicos |
| [react-date-picker](https://www.npmjs.com/package/react-date-picker) | Un selector de fechas para tu aplicación React |
| [react-calendar](https://www.npmjs.com/package/react-calendar) | Calendario definitivo para tu aplicación React |
| [react-circular-progressbar](https://www.npmjs.com/package/react-circular-progressbar) | Un componente de barra de progreso circular, construido con SVG y ampliamente personalizable |
| [@headlessui/react](https://headlessui.com/) | Componentes de interfaz de usuario totalmente accesibles y sin estilo, diseñados para integrarse a la perfección con Tailwind CSS. |
| [@heroicons/react](https://github.com/tailwindlabs/heroicons) | Hermosos iconos SVG hechos a mano por los creadores de Tailwind CSS |
| [react-swipeable-list](https://www.npmjs.com/package/react-swipeable-list) | Un componente React configurable para renderizar listas con elementos deslizables (gestos y acciones swipe) |
| [prop-types](https://www.npmjs.com/package/prop-types) | Verificación de tipos en tiempo de ejecución para las props de React y objetos similares |

**NOTA IMPORTANTE:** Se necesita la libreria "prop-types" y hacer la siguiente configuración de "Vite" para poder usar la libreria "react-swipeable-list" y para darle soporte a esos módulos CommonJS de librerías externas.

Archivo **"vite.config.ts"**:

```
import { defineConfig, esmExternalRequirePlugin } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    esmExternalRequirePlugin(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
});
```

## Screenshots 📷​

- Definición del presupuesto:
![App Screenshot](./previews/preview-1.jpg)

- Rastreador de presupuesto / Filtro Gastos por categoría:
![App Screenshot](./previews/preview-2.jpg)

- Modal nuevo gasto:
![App Screenshot](./previews/preview-3.jpg)

- Listado de gastos:
![App Screenshot](./previews/preview-4.jpg)

- Swipe right gasto - "actualiza":
![App Screenshot](./previews/preview-5.jpg)

- Modal actualizar gasto:
![App Screenshot](./previews/preview-6.jpg)

- Swipe left gasto - "elimina":
![App Screenshot](./previews/preview-7.jpg)