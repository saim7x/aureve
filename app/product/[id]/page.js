import { supabase } from '../../lib/supabase';
import ProductDetailClient from './ProductDetailClient';

export const revalidate = 60; // প্রতি ৬০ সেকেন্ডে নতুন ডাটা আপডেট হবে

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams?.id;

  if (!id) {
    return {
      title: 'Product Details | AUREVÉ',
      description: 'Handcrafted unisex bracelets and accessories by AUREVÉ.',
    };
  }

  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (!product) {
    return {
      title: 'Product Not Found | AUREVÉ',
      description: 'Explore handcrafted bracelets and accessories from AUREVÉ in Bangladesh.',
    };
  }

  const title = `${product.title || product.name || 'Handcrafted Bracelet'} | AUREVÉ`;
  const priceText = product.price ? `৳${product.price}` : '';
  const description =
    product.description ||
    `Handcrafted unisex bracelet ${product.title || product.name || ''} ${priceText} from AUREVÉ. Available across Bangladesh.`;

  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0]
      : product.image || product.img || 'https://aureve-bd.netlify.app/images/collection-1.jpg';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [imageUrl],
      type: 'website',
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams?.id;

  const { data: prodData, error: prodError } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  const { data: revData, error: revError } = await supabase
    .from('reviews')
    .select(`
      *,
      orders (
        customer_name,
        customer_email
      )
    `)
    .eq('product_id', id);

  if (prodError) {
    console.error('Product fetch error:', prodError);
  }
  if (revError) {
    console.error('Reviews fetch error:', revError);
  }

  return (
    <ProductDetailClient
      productId={id}
      initialProduct={prodData || null}
      initialReviews={revData || []}
    />
  );
}
