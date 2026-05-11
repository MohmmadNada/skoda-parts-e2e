export interface IProductCard {
  title: string;
  compatibilityText: string;
}

export interface ISearchData {
  term: string;
  expectedModel: string;
  catalogPath: string;
}

export interface IAutocompleteSuggestion {
  title: string;
  modelTags: string[];
}
