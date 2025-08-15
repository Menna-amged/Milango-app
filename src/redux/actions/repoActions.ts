import { Dispatch } from "redux";
import {
  FETCH_REPOS_REQUEST,
  FETCH_REPOS_SUCCESS,
  FETCH_REPOS_FAILURE,
  SET_PER_PAGE,
  Repo,
  RepoActionTypes
} from "../types/index";
import { RootState } from "../store";


let cache: { [key: string]: { data: Repo[]; timestamp: number } } = {};

export const loadRepos = (perPage: number) => {
  return async (dispatch: Dispatch<RepoActionTypes>, getState: () => RootState) => {
    dispatch({ type: FETCH_REPOS_REQUEST });

    const { date, language } = getState().repos;

    const cacheKey = `${perPage}-${date}-${language}`;
    const now = Date.now();

    
    if (cache[cacheKey] && now - cache[cacheKey].timestamp < 60000) {
      dispatch({ type: FETCH_REPOS_SUCCESS, payload: cache[cacheKey].data });
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    if (date && date > today) {
      dispatch({
        type: FETCH_REPOS_FAILURE,
        payload: "Selected date is in the future. Please choose a valid date.",
      });
      return;
    }

    try {
      let query = "stars:>1";
      if (language) query += `+language:${encodeURIComponent(language)}`;
      if (date && date.trim() !== "") query += `+created:>${date}`;

      const response = await fetch(
        `https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=${perPage}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch repositories");
      }

      const data = await response.json();

  
      cache[cacheKey] = { data: data.items, timestamp: now };

      dispatch({ type: FETCH_REPOS_SUCCESS, payload: data.items as Repo[] });
    } catch (error: any) {
      dispatch({ type: FETCH_REPOS_FAILURE, payload: error.message });
    }
  };
};

export const setPerPage = (value: number): RepoActionTypes => ({
  type: SET_PER_PAGE,
  payload: value,
});
