// Keep unit tests independent of TanStack's server-RPC compilation.
export default {
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
  test: { include: ["src/test/**/*.test.ts"], maxWorkers: 2 },
};
