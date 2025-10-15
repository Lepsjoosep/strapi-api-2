import API from "../strapi-service/strapiConnection";

export const getAllArticles = async () => {
    const response = await API.get("/api/articles");
    return response.data;
}