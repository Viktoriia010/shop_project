import type {CategoryType} from "@/types/CategoryType.ts";
export const findCategories = (
    categories: CategoryType[],
    value: string
): CategoryType[] => {
    let result: CategoryType[] = [];

    for (const category of categories) {
        if (category.name.toLowerCase().includes(value)) {
            result.push(category);
        }

        result = [
            ...result,
            ...findCategories(category.children, value)
        ];
    }

    return result;
};