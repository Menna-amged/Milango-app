import {
  FETCH_REPOS_REQUEST,
  FETCH_REPOS_SUCCESS,
  FETCH_REPOS_FAILURE,
  SET_PER_PAGE,
  RepoState,
  RepoActionTypes
} from "../types/index";

export const SET_DATE = "SET_DATE";
export const SET_LANGUAGE = "SET_LANGUAGE";


const today = new Date().toISOString().split("T")[0];

const initialState: RepoState = {
  repos: [],
  loading: false,
  error: null,
  perPage: 10,
  date: "", 
  language: "",
};

export const repoReducer = (
  state = initialState,
  action: RepoActionTypes
): RepoState => {
  switch (action.type) {
    case FETCH_REPOS_REQUEST:
      return { ...state, loading: true, error: null };

    case FETCH_REPOS_SUCCESS:
      return { ...state, loading: false, repos: action.payload };

    case FETCH_REPOS_FAILURE:
      return { ...state, loading: false, error: action.payload };

    case SET_PER_PAGE:
      return { ...state, perPage: action.payload };

    case SET_DATE:
      return { ...state, date: action.payload };

    case SET_LANGUAGE:
      return { ...state, language: action.payload };

    default:
      return state;
  }
};

// Action Creators
export const setPerPage = (value: number): RepoActionTypes => ({
  type: SET_PER_PAGE,
  payload: value,
});

export const setDate = (date: string): RepoActionTypes => ({
  type: SET_DATE,
  payload: date,
});

export const setLanguage = (language: string): RepoActionTypes => ({
  type: SET_LANGUAGE,
  payload: language,
});
