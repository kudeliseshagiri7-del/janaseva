import { createServerFn } from "@tanstack/react-start";

export const getAllSchemes = createServerFn({ method: "GET" }).handler(async () => {
  const { loadAllSchemes } = await import("./schemes-db.server");
  return loadAllSchemes();
});
