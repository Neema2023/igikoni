export type RecipeSummary = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: "Easy" | "Medium" | "Hard";
  rating: number;
  cookTimeMinutes: number;
};

export type Recipe = RecipeSummary & {
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  servings: number;
  caloriesPerServing: number;
  tags: string[];
  mealType: string[];
};

export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};
