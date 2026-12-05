import { supabase } from '../lib/supabase';
import ShopClient from './ShopClient';

export const revalidate = 60;

export const metadata = {
  title: 'Shop All Handcrafted Bracelets & Accessories',
  description:
    'Explore handcrafted unisex bracelets and accessories from AUREVÉ in Bangladesh with delivery in Brahmanbaria, Dhaka, and nationwide.',
};

export default async function ShopPage() {
  const { data: settingData } = await supabase.from('admin_settings').select('*');
  const { data: prodData } = await supabase.from('products').select('*');
  const { data: orderItems } = await supabase.from('order_items').select('*');

  let freeDeliveryThreshold = 2000;
  let announcementText = '✨ Free Delivery on orders over ৳1000 across Bangladesh! ✨';

  if (settingData && settingData.length > 0) {
    settingData.forEach((item) => {
      if (item.key === 'free_delivery_threshold') {
        freeDeliveryThreshold = parseFloat(item.value) || 2000;
      }
      if (item.key === 'announcement_text') {
        announcementText = item.value;
      }
    });
  }

  const salesCountMap = {};
  (prodData || []).forEach((p) => {
    salesCountMap[p.id] = 0;
  });

  if (orderItems && orderItems.length > 0) {
    orderItems.forEach((item) => {
      if (salesCountMap[item.product_id] !== undefined) {
        salesCountMap[item.product_id] += item.quantity || 1;
      }
    });
  }

  const initialProducts = (prodData || []).map((p) => ({
    ...p,
    realSales: salesCountMap[p.id] || 0,
  }));

  return (
    <ShopClient
      initialProducts={initialProducts}
      initialAnnouncementText={announcementText}
      initialFreeDeliveryThreshold={freeDeliveryThreshold}
    />
  );
}
