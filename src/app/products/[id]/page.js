import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import AddToCartButton from "@/components/AddToCartButton";

export default async function ProductPage({ params }) {
  await connectDB();

  const product = await Product.findById(params.id);

  if (!product) return <p>Product not found</p>;

  const productData = JSON.parse(JSON.stringify(product));

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-3">{productData.title}</h1>

      <p className="text-gray-600 mb-3">
        {productData.description}
      </p>

      <p className="text-green-600 font-semibold mb-3">
        ${productData.price}
      </p>

      <AddToCartButton product={productData} />
    </main>
  );
}