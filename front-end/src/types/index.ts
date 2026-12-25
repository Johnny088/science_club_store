export type CategoryNameType =
  | 'Роботи на колесах'
  | 'Роботи гусеничні'
  | 'Роботи крокуючі'
  | 'Роботи-маніпулятори'
  | 'Робо-платформи'
  | 'Міжплатні стійки'
  | 'Шестерні'
  | 'Колеса';

export interface CategoryType {
  id: number;
  name: CategoryNameType;
}
