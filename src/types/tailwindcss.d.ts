declare module 'tailwindcss/lib/util/flattenColorPalette' {
  const flattenColorPalette: (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    colors: Record<string, any>,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ) => Record<string, any>;
  export default flattenColorPalette;
}
