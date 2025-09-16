import { Category } from './category.enum';
import { CategoryLabels } from './category.labels';

export const CategoryOptions: { id: Category; label: string }[] = (() => {
  const values = Object.values(Category).filter(v => typeof v === 'number') as number[];
  return values.map(v => ({ id: v as Category, label: CategoryLabels[v as Category] }));
})();
