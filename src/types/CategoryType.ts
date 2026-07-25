
export type CategoryType = {
    "id": number,
    "name": string,
    "slug": string,
    "url": null|string,
    "image" : null|File,
    "parentId": null|number,
    "children": CategoryType[],

}