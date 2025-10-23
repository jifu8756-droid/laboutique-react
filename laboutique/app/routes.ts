import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("produits", "routes/produits.tsx"),
    route("categories", "routes/categories.tsx"),
    route("categorie/:id", "routes/categorie.$id.tsx"), //  '$' = page dynamique
    route("contact", "routes/contact.tsx"),
  ] satisfies RouteConfig;
