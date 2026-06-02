import { mockData } from "./mockData";

export async function useSanityData({ query }) {
  return mockData[query] ?? [];
}