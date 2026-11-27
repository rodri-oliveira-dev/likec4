/// <reference types="@likec4/vite-plugin/modules" />
/// <reference path="../.astro/types.d.ts" />

// Starlight provides this virtual module at build time. Its declaration is
// not exposed to the docs typechecker by the installed Starlight version.
declare module 'virtual:starlight/user-config' {
  const config: {
    logo?: {
      alt: string
      replacesTitle?: boolean
    } & ({ src: string } | { light: string; dark: string })
  }
  export default config
}
