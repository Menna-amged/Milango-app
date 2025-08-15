// Action Types
export const FETCH_REPOS_REQUEST = "FETCH_REPOS_REQUEST";
export const FETCH_REPOS_SUCCESS = "FETCH_REPOS_SUCCESS";
export const FETCH_REPOS_FAILURE = "FETCH_REPOS_FAILURE";
export const SET_PER_PAGE = "SET_PER_PAGE";
export const SET_DATE = "SET_DATE";
export const SET_LANGUAGE = "SET_LANGUAGE";

// Repo Interface
export interface Repo {
  id: number;
  name: string;
  full_name: string; 
  description: string;
  stargazers_count: number;
  forks: number; 
  language: string | null; 
  updated_at: string; 
  html_url: string;

}

// State Interface
export interface RepoState {
  repos: Repo[];
  loading: boolean;
  error: string | null;
  perPage: number;
  date: string;
  language: string;
}

// Action Interfaces
interface FetchReposRequestAction {
  type: typeof FETCH_REPOS_REQUEST;
}

interface FetchReposSuccessAction {
  type: typeof FETCH_REPOS_SUCCESS;
  payload: Repo[];
}

interface FetchReposFailureAction {
  type: typeof FETCH_REPOS_FAILURE;
  payload: string;
}

interface SetPerPageAction {
  type: typeof SET_PER_PAGE;
  payload: number;
}

interface SetDateAction {
  type: typeof SET_DATE;
  payload: string;
}

interface SetLanguageAction {
  type: typeof SET_LANGUAGE;
  payload: string;
}

export type RepoActionTypes =
  | FetchReposRequestAction
  | FetchReposSuccessAction
  | FetchReposFailureAction
  | SetPerPageAction
  | SetDateAction
  | SetLanguageAction;
