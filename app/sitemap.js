import { supabase } from './lib/supabase';

export default async function sitemap() {
  const baseUrl = 'https://aureve-bd.netlify.app';

  const { data: products } = await supabase.from('products').select('id, created_at');

  const productUrls = (products || []).map((product) => ({
    url: `${baseUrl}/product/${product.id}`,
    lastModified: product.created_at ? new Date(product.created_at) : new Date(),
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/shop`,
      lastModified: new Date(),
    },
    ...productUrls,
  ];
}
