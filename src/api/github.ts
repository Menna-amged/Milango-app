import { GITHUB_TOKEN } from "@env"; 

import { Repo } from "../redux/types";

const BASE_URL = "https://api.github.com/search/repositories";

interface FetchReposParams {
  perPage?: number;
  date?: string;
  language?: string;
}

export const fetchRepos = async ({
  perPage = 10,
  date = "2019-01-10",
  language = "",
}: FetchReposParams): Promise<Repo[]> => {
  const query = `created:>${date}${language ? `+language:${language}` : ""}`;
  const response = await fetch(
    `${BASE_URL}?q=${query}&sort=stars&order=desc&per_page=${perPage}`,
    {
      headers: {
        Authorization: `token ${GITHUB_TOKEN}`, // 👈 هنا التوكين
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Error fetching repos: ${response.statusText}`);
  }

  const data = await response.json();
  return data.items;
};
