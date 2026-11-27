import ICategory from "../interfaces/ICategory";
import { categoryModule } from "../helpers/modules";

export const getAllCategoriesService = async () => {
  const allCategories = await categoryModule.find();
  return allCategories;
};

export const createCategoryService = async (categoryData: ICategory) => {
  const category = {
    name: categoryData.name,
    slug: categoryData.slug,
  };

  const newCategory = await categoryModule.create(category);
  const results = await categoryModule.save(newCategory);
  return results;
};

export const updateCategoryService = async (
  id: string,
  categoryData: ICategory,
) => {
  const category = await categoryModule.findOneBy({ id });
  if (category) {
    const update = await categoryModule.merge(category, categoryData);
    const results = await categoryModule.save(update);
    return results;
  } else {
    throw new Error("Category not found");
  }
};

export const deleteCategoryService = async (id: string) => {
  const deletedCategory = await categoryModule.delete(id);
  return deletedCategory;
};
