declare module 'react';
declare module 'react-dom/client';
declare module 'react/jsx-runtime' {
  export function jsx(type: any, props: any, key?: any): any;
  export function jsxs(type: any, props: any, key?: any): any;
  export function jsxDEV(type: any, props: any, key?: any, isStatic?: any): any;
}

declare module 'html5-qrcode' {
  export const Html5Qrcode: any;
  export const Html5QrcodeSupportedFormats: any;
}

declare module 'qrcode' {
  const qrcode: any;
  export default qrcode;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}