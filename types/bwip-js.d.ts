// bwip-js ships without types. Only toSVG is used (see app/admin/(panel)/orders/Barcode.tsx).
declare module "bwip-js" {
  export function toSVG(options: Record<string, string | number | boolean>): string;
  const bwipjs: { toSVG: typeof toSVG };
  export default bwipjs;
}
