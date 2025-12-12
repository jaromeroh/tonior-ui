import { defineConfig } from "tsup"

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "tailwind.preset": "src/tailwind.preset.ts",
  },
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  external: ["react", "react-dom", "next-themes", "tailwindcss"],
  treeshake: true,
  splitting: false,
  sourcemap: true,
  minify: false,
  // Copiar CSS a dist
  onSuccess: async () => {
    const fs = await import("fs")
    const path = await import("path")

    // Crear directorio styles
    const stylesDir = path.join("dist", "styles")
    if (!fs.existsSync(stylesDir)) {
      fs.mkdirSync(stylesDir, { recursive: true })
    }

    // Copiar globals.css
    fs.copyFileSync(
      path.join("src", "styles", "globals.css"),
      path.join(stylesDir, "globals.css")
    )

    console.log("✓ CSS copiado a dist/styles/")
  },
})
