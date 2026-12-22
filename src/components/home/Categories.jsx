import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/productService";
import "./Categories.css";

// ShopEase categories ko DummyJSON API categories se connect karna
const shopEaseCategoryMap = {
  electronics: ["laptops", "smartphones", "tablets", "mobile-accessories"],

  fashion: [
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "womens-dresses",
    "womens-shoes",
    "womens-watches",
    "tops",
  ],

  beauty: ["beauty", "fragrances", "skin-care"],

  "home-living": ["furniture", "home-decoration", "kitchen-accessories"],

  accessories: [
    "womens-bags",
    "womens-jewellery",
    "sunglasses",
    "sports-accessories",
  ],
};

// Existing Stitch category content preserve karna
const categories = [
  {
    name: "Electronics",
    slug: "electronics",
    description: "Thoughtful technology",
  },
  {
    name: "Fashion",
    slug: "fashion",
    description: "Everyday essentials",
  },
  {
    name: "Beauty",
    slug: "beauty",
    description: "Botanical skincare",
  },
  {
    name: "Home & Living",
    slug: "home-living",
    description: "Objects for daily rituals",
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Finishing touches",
  },
];

function Categories() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["homeCategories"],
    queryFn: getProducts,
  });

  // API products se har ShopEase category ki representative image select karna
  const dynamicCategories = categories.map((category) => {
    const apiCategories = shopEaseCategoryMap[category.slug];

    const categoryProducts = data?.products?.filter((product) =>
      apiCategories.includes(product.category),
    );

    const randomIndex = categoryProducts?.length
      ? Math.floor(Math.random() * categoryProducts.length)
      : 0;

    const featuredProduct = categoryProducts?.[randomIndex];

    return {
      ...category,
      image: featuredProduct?.thumbnail,
    };
  });

  return (
    <section className="categories-section" id="categories">
      <div className="categories-heading">
        <div>
          <h2>Shop by Category</h2>
          <p>
            Five curated departments built around quality materials and lasting
            utility.
          </p>
        </div>

        <Link to="/products" className="categories-view-all">
          Browse All Departments
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {isLoading && <p>Loading categories...</p>}

      {isError && <p>Unable to load categories. Please try again.</p>}

      {!isLoading && !isError && (
        <div className="categories-grid">
          {dynamicCategories.map((category) => (
            <Link
              to={`/products?category=${category.slug}`}
              className="category-card"
              key={category.slug}
            >
              <img src={category.image} alt={category.name} loading="lazy" />

              <div className="category-card-content">
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>

                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

export default Categories;
