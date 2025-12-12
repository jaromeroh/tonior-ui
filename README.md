# @tonior/ui

Design System compartido para tonior.xyz y sus aplicaciones.

Inspirado en Linear.app - minimalista, elegante y moderno.

## Instalación

```bash
npm install @tonior/ui
```

## Uso

### 1. Importar estilos globales

En tu archivo principal de CSS o layout:

```css
@import "@tonior/ui/styles";
```

O en JavaScript/TypeScript:

```tsx
import "@tonior/ui/styles"
```

### 2. Usar el preset de Tailwind

```ts
// tailwind.config.ts
import toniorPreset from "@tonior/ui/tailwind"

export default {
  presets: [toniorPreset],
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@tonior/ui/dist/**/*.{js,mjs}",
  ],
}
```

### 3. Configurar ThemeProvider

```tsx
// app/layout.tsx
import { ThemeProvider } from "@tonior/ui"

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

### 4. Usar componentes

```tsx
import { Button, Card, Input, Badge, ThemeToggle } from "@tonior/ui"

export function MyComponent() {
  return (
    <Card hover gradientBorder>
      <CardHeader>
        <CardTitle>Título</CardTitle>
        <CardDescription>Descripción</CardDescription>
      </CardHeader>
      <CardContent>
        <Input placeholder="Email" />
        <Button>Enviar</Button>
        <Badge variant="success">Activo</Badge>
      </CardContent>
    </Card>
  )
}
```

## Componentes

- **Button** - Botón con variantes: primary, secondary, ghost, danger
- **Card** - Tarjeta con opciones de hover y borde gradiente
- **Input** - Campo de entrada con soporte para errores
- **Textarea** - Área de texto
- **Label** - Etiqueta para formularios
- **Badge** - Etiqueta/insignia con variantes de estado
- **ThemeProvider** - Proveedor de tema dark/light
- **ThemeToggle** - Botón para cambiar entre temas

## Utilidades

- **cn()** - Combina clases de Tailwind sin conflictos

## CSS Variables

El sistema usa CSS variables para los colores, permitiendo temas claros y oscuros:

```css
--background
--foreground
--surface
--card
--text-primary
--text-muted
--border
--border-hover
--accent-violet
--accent-blue
--accent-cyan
--shadow-sm
--shadow-md
--shadow-lg
--radius
--radius-lg
--radius-xl
```

## Licencia

MIT
