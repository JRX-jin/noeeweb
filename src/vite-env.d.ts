/// <reference types="vite/client" />

/** Uppercase extension used by some camera exports; not covered by default `*.jpg` in vite/client. */
declare module '*.JPG' {
  const src: string;
  export default src;
}
