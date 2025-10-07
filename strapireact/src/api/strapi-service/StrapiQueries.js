import API from "../strapi-service/strapiConnection";

export const getAllArticles = async () => {
    const get response = await API.get("/api/articles");
    return response.data;
}