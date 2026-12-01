declare module '*?doctest' {
  const example: () => Promise<void>;
  export default example;
}
