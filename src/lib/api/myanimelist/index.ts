import { malClient } from "./client";

export async function getScoreById(idMal: number): Promise<any> {
  const fields = "mean,num_scoring_users";
  const data = await malClient<any>(`/anime/${idMal}?fields=${fields}`);
  return data;
}
