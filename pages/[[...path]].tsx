import { wardPath } from "../data";
import Shop from "../components/Shop";
export default Shop;
export function getStaticPaths() {
  return {
    paths: [
      "",
      "mattress",
      wardPath,
      "login",
      "all-products",
      "wardrobes",
      "bed",
      "sofa-set",
      "chair",
      "bedding",
      "cart",
      "wishlist",
      "account/profile",
      "account/orders",
      "alloffers",
      "search",
      "category",
      "product",
      "checkout",
      "help",
    ].map((path) => ({ params: { path: path ? path.split("/") : [] } })),
    fallback: false,
  };
}
export function getStaticProps({ params }: { params: { path?: string[] } }) {
  return { props: { path: (params.path || []).join("/") } };
}
