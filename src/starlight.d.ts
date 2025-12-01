// Shim declarations for Vite-style virtual modules and other unknown imports.
// Add more `declare module` lines for specific modules as needed.

// Matches Vite virtual modules like `virtual:whatever`.
declare module "virtual:*" {
  const value: any;
  export default value;
}

// Raw imports with query strings (e.g. `file.jsonc?raw`)
declare module "*?raw" {
  const value: string;
  export default value;
}

// JSONC files imported as raw text
declare module "*.jsonc" {
  const value: any;
  export default value;
}

// Astro content virtual module
declare module "astro:content" {
  // Minimal shims for the parts of `astro:content` used by dependencies.
  export namespace z {
    // Very small shape of Zod schema that starlight expects.
    type Schema = {
      safeParse: (input: any, opts?: any) => any;
      safeParseAsync: (input: any, opts?: any) => Promise<any>;
    };
    type input<T = any> = any;
    type output<T = any> = any;
    type SafeParseReturnType<T1 = any, T2 = any> = any;
    type ZodErrorMap = any;
  }

  export function getCollection(...args: any[]): any;
  export type CollectionEntry = any;
  export type DataCollectionKey = any;
}

// Starlight integration modules — treat as `any` to avoid compiling upstream TS sources
declare module "@astrojs/starlight" {
  const mod: any;
  export = mod;
}

declare module "@astrojs/starlight/*" {
  const mod: any;
  export = mod;
}

// Minimal ambient namespace augmentation for packages referencing `StarlightApp`
declare namespace StarlightApp {
  interface I18n {
    [key: string]: any;
  }
}

// Explicitly declare known internal starlight modules so TS uses these shims
declare module "@astrojs/starlight/utils/error-map" {
  const m: any;
  export = m;
}

declare module "@astrojs/starlight/utils/plugins" {
  const m: any;
  export = m;
}

declare module "@astrojs/starlight/utils/translations" {
  const m: any;
  export = m;
}

declare module "@astrojs/starlight/integrations/expressive-code/theming" {
  const m: any;
  export = m;
}

// Example for a specific module name — uncomment and edit if you need to
// silence types for a particular package (replace `my-virtual-module`):
// declare module 'my-virtual-module' {
//   const value: any;
//   export default value;
// }
