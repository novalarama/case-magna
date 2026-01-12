import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

function Products() {
  return (
    <div className="bg-gradient-to-b from-neutral-50 via-white to-neutral-50 py-12">
      <div className="container-custom">
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Our Products
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Browse our complete collection of premium men's skincare products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={product.id} className="animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
