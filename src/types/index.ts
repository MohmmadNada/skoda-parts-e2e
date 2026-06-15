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

export interface ICheckoutData {
  productPath: string;
  orderPath: string;
  orderUrlPattern: RegExp;
  validationErrorMessage: string;
}

export interface ICartData {
  productPath: string;
  expectedCartCount: string;
}
