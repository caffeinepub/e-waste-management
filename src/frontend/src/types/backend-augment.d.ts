/**
 * Bridge type declarations for the generated platform backend.
 *
 * useActor.ts (protected) calls actor._initializeAccessControlWithSecret(token).
 * backend.d.ts (protected) defines backendInterface without that method.
 * backend.ts (protected) has Backend class that implements backendInterface.
 * config.ts (protected) returns createActor(...) typed as Backend cast to backendInterface.
 *
 * We resolve the circular type gap by extending both the interface and
 * providing a prototype augmentation for the Backend class.
 */
export {};

// Extend the backendInterface to include the platform admin method
declare module "../backend" {
  interface backendInterface {
    _initializeAccessControlWithSecret(secret: string): Promise<void>;
  }
}

// Merge the Backend class prototype to declare the additional method
// This satisfies TypeScript's structural check for config.ts
declare module "../backend" {
  interface Backend extends backendInterface {
    _initializeAccessControlWithSecret(secret: string): Promise<void>;
  }
}
