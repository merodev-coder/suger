import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { Product } from './models/Product.js';
import { Category } from './models/Category.js';
import { Order } from './models/Order.js';

const IMG = 'https://images.unsplash.com/photo-';

const products = [
  // ─── Skincare (9 products) ───
  { name: 'سيروم فيتامين سي المركز', category: 'skincare', subcategory: 'سيروم', price: 189, oldPrice: 250, description: 'سيروم مضاد للأكسدة يمنح البشرة إشراقة طبيعية ونضارة فورية', image: `${IMG}1611930022073-b7a4ba5fcccd?w=600`, badge: 'bestseller', stockCount: 45, tags: ['فيتامين سي', 'مضاد أكسدة'], isFeatured: true },
  { name: 'كريم مرطب بالهيالورونيك أسيد', category: 'skincare', subcategory: 'مرطب', price: 145, description: 'ترطيب عميق يدوم 72 ساعة للبشرة الجافة والعادية', image: `${IMG}1556228578-8c89e6adf883?w=600`, badge: 'natural', stockCount: 60, tags: ['هيالورونيك', 'ترطيب'] },
  { name: 'غسول الوجه الرغوي بالشاي الأخضر', category: 'skincare', subcategory: 'غسول', price: 89, description: 'تنظيف عميق للمسام دون جفاف البشرة', image: `${IMG}1556228720-195a672e8a03?w=600`, badge: 'new', stockCount: 80, tags: ['شاي أخضر', 'تنظيف'] },
  { name: 'ماسك الطين المغربي', category: 'skincare', subcategory: 'ماسك', price: 120, oldPrice: 160, description: 'ماسك معالج للمسام الواسعة والبشرة الدهنية', image: `${IMG}1596755389378-c31d21fd1273?w=600`, badge: 'natural', stockCount: 35, tags: ['طين مغربي', 'مسام'] },
  { name: 'تونر الورد الطبيعي', category: 'skincare', subcategory: 'تونر', price: 75, description: 'تونر مهدئ ومرطب بماء الورد الطبيعي', image: `${IMG}1598440947619-2c35fc9aa908?w=600`, stockCount: 90, tags: ['ماء ورد', 'تونر'] },
  { name: 'كريم واقي شمس SPF 50', category: 'skincare', subcategory: 'واقي شمس', price: 135, description: 'حماية فائقة من أشعة الشمس بملمس خفيف', image: `${IMG}1556228578-8c89e6adf883?w=600`, badge: 'bestseller', stockCount: 55, tags: ['حماية', 'واقي شمس'], isFeatured: true },
  { name: 'سيروم الريتينول الليلي', category: 'skincare', subcategory: 'سيروم', price: 210, oldPrice: 280, description: 'سيروم مضاد للتجاعيد يعمل أثناء النوم', image: `${IMG}1620916566398-39f1143ab7be?w=600`, badge: 'professional', stockCount: 25, tags: ['ريتينول', 'مضاد تجاعيد'] },
  { name: 'زيت الأرغان للوجه', category: 'skincare', subcategory: 'زيت', price: 165, description: 'زيت مغذي للبشرة الجافة والحساسة', image: `${IMG}1608248543803-ba4f8c70ae0b?w=600`, badge: 'natural', stockCount: 40, tags: ['أرغان', 'تغذية'] },
  { name: 'مقشر الوجه بحبيبات السكر', category: 'skincare', subcategory: 'مقشر', price: 95, description: 'تقشير لطيف يزيل الجلد الميت ويجدد البشرة', image: `${IMG}1596755389378-c31d21fd1273?w=600`, stockCount: 70, tags: ['تقشير', 'سكر'] },

  // ─── Haircare (8 products) ───
  { name: 'شامبو الكيراتين المعالج', category: 'haircare', subcategory: 'شامبو', price: 125, description: 'شامبو معالج بالكيراتين للشعر التالف والمجعد', image: `${IMG}1535585209827-a15fcdbc4c2d?w=600`, badge: 'bestseller', stockCount: 65, tags: ['كيراتين', 'شامبو'], isFeatured: true },
  { name: 'بلسم الأرغان للترطيب العميق', category: 'haircare', subcategory: 'بلسم', price: 110, description: 'بلسم مغذي يمنح الشعر نعومة ولمعان فوري', image: `${IMG}1522337360788-8b13dee7a37e?w=600`, badge: 'natural', stockCount: 50, tags: ['أرغان', 'بلسم'] },
  { name: 'زيت الشعر بالجوجوبا والأفوكادو', category: 'haircare', subcategory: 'زيت', price: 95, description: 'زيت طبيعي 100% لتقوية وتغذية الشعر', image: `${IMG}1608248543803-ba4f8c70ae0b?w=600`, badge: 'natural', stockCount: 75, tags: ['جوجوبا', 'أفوكادو'] },
  { name: 'ماسك البروتين للشعر المتضرر', category: 'haircare', subcategory: 'ماسك', price: 140, oldPrice: 185, description: 'علاج مكثف لإصلاح الشعر التالف في 5 دقائق', image: `${IMG}1527799820374-dcf8d9d4a388?w=600`, badge: 'professional', stockCount: 30, tags: ['بروتين', 'إصلاح'] },
  { name: 'سبراي حماية من الحرارة', category: 'haircare', subcategory: 'حماية', price: 85, description: 'حماية الشعر من السيشوار والمكواة حتى 230°C', image: `${IMG}1522337360788-8b13dee7a37e?w=600`, stockCount: 55, tags: ['حماية', 'حرارة'] },
  { name: 'سيروم الشعر بالحرير', category: 'haircare', subcategory: 'سيروم', price: 130, description: 'سيروم خفيف يمنح الشعر لمعاناً حريرياً', image: `${IMG}1535585209827-a15fcdbc4c2d?w=600`, badge: 'new', stockCount: 45, tags: ['حرير', 'لمعان'] },
  { name: 'شامبو ضد القشرة بالنعناع', category: 'haircare', subcategory: 'شامبو', price: 99, description: 'تخلصي من القشرة مع إحساس منعش بالنعناع', image: `${IMG}1527799820374-dcf8d9d4a388?w=600`, stockCount: 85, tags: ['قشرة', 'نعناع'] },
  { name: 'كريم تصفيف الشعر المجعد', category: 'haircare', subcategory: 'تصفيف', price: 78, description: 'كريم خفيف لتحديد التموجات دون تثقيل', image: `${IMG}1522337360788-8b13dee7a37e?w=600`, stockCount: 60, tags: ['تصفيف', 'مجعد'] },

  // ─── Makeup (9 products) ───
  { name: 'كريم أساس فل كفر', category: 'makeup', subcategory: 'كريم أساس', price: 175, description: 'تغطية كاملة تدوم 24 ساعة بلمسة مخملية', image: `${IMG}1586495777744-4413f21062fa?w=600`, badge: 'bestseller', stockCount: 40, colors: ['#F5D5C8', '#E8C4A8', '#D4A574', '#B8784E'], tags: ['كريم أساس', 'تغطية'], isFeatured: true },
  { name: 'باليت ظلال عيون ساحرة', category: 'makeup', subcategory: 'عيون', price: 220, oldPrice: 290, description: '12 لون مات وشيمر لإطلالات لا نهائية', image: `${IMG}1512496015851-a90fb38ba796?w=600`, badge: 'limited', stockCount: 20, colors: ['#8B4513', '#FFD700', '#FF69B4', '#800020'], tags: ['ظلال', 'باليت'] },
  { name: 'أحمر شفاه مات طويل الأمد', category: 'makeup', subcategory: 'شفاه', price: 89, description: 'لون مات ثابت لا يتأثر بالأكل والشرب', image: `${IMG}1586495777744-4413f21062fa?w=600`, badge: 'new', stockCount: 100, colors: ['#FF0000', '#CC0033', '#990066', '#FF6699'], tags: ['أحمر شفاه', 'مات'] },
  { name: 'ماسكارا تكثيف وتطويل', category: 'makeup', subcategory: 'عيون', price: 110, description: 'ماسكارا مقاومة للماء تمنحك رموشاً كثيفة وطويلة', image: `${IMG}1512496015851-a90fb38ba796?w=600`, badge: 'bestseller', stockCount: 70, tags: ['ماسكارا', 'رموش'] },
  { name: 'بودرة مضغوطة شفافة', category: 'makeup', subcategory: 'بودرة', price: 135, description: 'بودرة ناعمة لتثبيت المكياج وامتصاص اللمعان', image: `${IMG}1586495777744-4413f21062fa?w=600`, stockCount: 55, tags: ['بودرة', 'تثبيت'] },
  { name: 'هايلايتر ستراتوسفير', category: 'makeup', subcategory: 'هايلايتر', price: 155, description: 'إضاءة ذهبية مذهلة لإبراز ملامح الوجه', image: `${IMG}1512496015851-a90fb38ba796?w=600`, badge: 'limited', stockCount: 15, colors: ['#FFD700', '#FFC0CB'], tags: ['هايلايتر', 'إضاءة'] },
  { name: 'كونسيلر مصحح عيوب', category: 'makeup', subcategory: 'كونسيلر', price: 95, description: 'كونسيلر كريمي لإخفاء الهالات والعيوب', image: `${IMG}1586495777744-4413f21062fa?w=600`, stockCount: 80, colors: ['#F5D5C8', '#E8C4A8', '#D4A574'], tags: ['كونسيلر', 'هالات'] },
  { name: 'محدد عيون جل مقاوم للماء', category: 'makeup', subcategory: 'عيون', price: 65, description: 'خط دقيق وثابت يدوم طوال اليوم', image: `${IMG}1512496015851-a90fb38ba796?w=600`, stockCount: 90, tags: ['آيلاينر', 'جل'] },
  { name: 'بلاشر كريمي وردي', category: 'makeup', subcategory: 'بلاشر', price: 85, description: 'بلاشر كريمي يذوب على البشرة لمظهر طبيعي', image: `${IMG}1586495777744-4413f21062fa?w=600`, badge: 'new', stockCount: 60, colors: ['#FF69B4', '#FF1493'], tags: ['بلاشر', 'كريمي'] },

  // ─── Accessories (8 products) ───
  { name: 'فرشاة مكياج احترافية - مجموعة 12 قطعة', category: 'accessories', subcategory: 'فرش', price: 199, oldPrice: 280, description: 'مجموعة فرش احترافية بشعيرات ناعمة ومقابض خشبية', image: `${IMG}1596462502025-75a2466e66c8?w=600`, badge: 'bestseller', stockCount: 30, tags: ['فرش', 'احترافي'] },
  { name: 'إسفنجة بيوتي بلندر', category: 'accessories', subcategory: 'إسفنج', price: 45, description: 'إسفنجة مثالية لتوزيع كريم الأساس بسلاسة', image: `${IMG}1596462502025-75a2466e66c8?w=600`, badge: 'new', stockCount: 120, tags: ['بيوتي بلندر', 'إسفنج'] },
  { name: 'مرآة مكياج مضيئة LED', category: 'accessories', subcategory: 'مرايا', price: 165, description: 'مرآة بإضاءة LED طبيعية قابلة للتعديل', image: `${IMG}1596462502025-75a2466e66c8?w=600`, stockCount: 25, tags: ['مرآة', 'LED'] },
  { name: 'حقيبة مكياج جلدية', category: 'accessories', subcategory: 'حقائب', price: 139, description: 'حقيبة أنيقة بتقسيمات متعددة لتنظيم أدوات المكياج', image: `${IMG}1596462502025-75a2466e66c8?w=600`, badge: 'limited', stockCount: 20, colors: ['#000000', '#FF69B4', '#800020'], tags: ['حقيبة', 'تنظيم'] },
  { name: 'ملقط حواجب احترافي', category: 'accessories', subcategory: 'أدوات', price: 35, description: 'ملقط بطرف مائل لنتف دقيق بدون ألم', image: `${IMG}1596462502025-75a2466e66c8?w=600`, stockCount: 95, tags: ['حواجب', 'ملقط'] },
  { name: 'فرشاة تنظيف الوجه سيليكون', category: 'accessories', subcategory: 'تنظيف', price: 55, description: 'فرشاة سيليكون ناعمة لتنظيف المسام بعمق', image: `${IMG}1596462502025-75a2466e66c8?w=600`, badge: 'new', stockCount: 70, tags: ['سيليكون', 'تنظيف'] },
  { name: 'رولر الوجه جايد ستون', category: 'accessories', subcategory: 'أدوات', price: 115, description: 'رولر حجر اليشم لتنشيط الدورة الدموية وشد البشرة', image: `${IMG}1596462502025-75a2466e66c8?w=600`, badge: 'natural', stockCount: 35, tags: ['جايد', 'رولر'] },
  { name: 'أداة غواشا لنحت الوجه', category: 'accessories', subcategory: 'أدوات', price: 85, description: 'أداة غواشا من حجر الروز كوارتز لنحت الوجه', image: `${IMG}1596462502025-75a2466e66c8?w=600`, stockCount: 40, tags: ['غواشا', 'نحت'] },

  // ─── Bundles (4 products) ───
  { name: 'بوكس العناية الكاملة بالبشرة', category: 'bundles', subcategory: 'بشرة', price: 399, oldPrice: 550, description: 'سيروم + مرطب + غسول + واقي شمس بسعر خاص', image: `${IMG}1556228578-8c89e6adf883?w=600`, badge: 'offer', stockCount: 15, tags: ['بوكس', 'عناية'], isFeatured: true },
  { name: 'بوكس المكياج الأساسي', category: 'bundles', subcategory: 'مكياج', price: 449, oldPrice: 620, description: 'كريم أساس + كونسيلر + بودرة + ماسكارا + أحمر شفاه', image: `${IMG}1586495777744-4413f21062fa?w=600`, badge: 'offer', stockCount: 10, tags: ['بوكس', 'مكياج'] },
  { name: 'بوكس العناية بالشعر', category: 'bundles', subcategory: 'شعر', price: 299, oldPrice: 420, description: 'شامبو + بلسم + ماسك + سيروم بسعر مخفض', image: `${IMG}1535585209827-a15fcdbc4c2d?w=600`, badge: 'offer', stockCount: 20, tags: ['بوكس', 'شعر'] },
  { name: 'بوكس هدية شوقر بيوتي', category: 'bundles', subcategory: 'هدايا', price: 550, oldPrice: 750, description: 'مجموعة هدية فاخرة تحتوي على أفضل منتجاتنا', image: `${IMG}1512496015851-a90fb38ba796?w=600`, badge: 'limited', stockCount: 8, tags: ['هدية', 'فاخر'], isFeatured: true },
];

const categories = [
  { type: 'skincare', label: 'العناية بالبشرة', subCategories: [
    { name: 'سيروم', slug: 'serum' }, { name: 'مرطب', slug: 'moisturizer' }, { name: 'غسول', slug: 'cleanser' },
    { name: 'ماسك', slug: 'mask' }, { name: 'تونر', slug: 'toner' }, { name: 'واقي شمس', slug: 'sunscreen' },
    { name: 'زيت', slug: 'oil' }, { name: 'مقشر', slug: 'exfoliator' },
  ]},
  { type: 'haircare', label: 'العناية بالشعر', subCategories: [
    { name: 'شامبو', slug: 'shampoo' }, { name: 'بلسم', slug: 'conditioner' }, { name: 'زيت', slug: 'oil' },
    { name: 'ماسك', slug: 'mask' }, { name: 'سيروم', slug: 'serum' }, { name: 'تصفيف', slug: 'styling' },
    { name: 'حماية', slug: 'protection' },
  ]},
  { type: 'makeup', label: 'المكياج', subCategories: [
    { name: 'كريم أساس', slug: 'foundation' }, { name: 'عيون', slug: 'eyes' }, { name: 'شفاه', slug: 'lips' },
    { name: 'بودرة', slug: 'powder' }, { name: 'هايلايتر', slug: 'highlighter' }, { name: 'كونسيلر', slug: 'concealer' },
    { name: 'بلاشر', slug: 'blush' },
  ]},
  { type: 'accessories', label: 'الإكسسوارات', subCategories: [
    { name: 'فرش', slug: 'brushes' }, { name: 'إسفنج', slug: 'sponges' }, { name: 'مرايا', slug: 'mirrors' },
    { name: 'حقائب', slug: 'bags' }, { name: 'أدوات', slug: 'tools' }, { name: 'تنظيف', slug: 'cleaning' },
  ]},
  { type: 'bundles', label: 'شوقر فريندز', subCategories: [
    { name: 'بشرة', slug: 'skincare-box' }, { name: 'مكياج', slug: 'makeup-box' },
    { name: 'شعر', slug: 'hair-box' }, { name: 'هدايا', slug: 'gifts' },
  ]},
];

const sampleOrders = [
  {
    orderID: 'SB-10001',
    customerDetails: { name: 'سارة أحمد', phone: '0501234567', email: 'sara@email.com', address: 'الرياض، حي الملقا', city: 'الرياض' },
    items: [
      { name: 'سيروم فيتامين سي المركز', price: 189, quantity: 1 },
      { name: 'كريم مرطب بالهيالورونيك أسيد', price: 145, quantity: 1 },
      { name: 'غسول الوجه الرغوي بالشاي الأخضر', price: 89, quantity: 1 },
    ],
    totalPrice: 423, shippingCost: 25, paymentMethod: 'card', status: 'Completed',
  },
  {
    orderID: 'SB-10002',
    customerDetails: { name: 'نورة محمد', phone: '0559876543', email: 'noura@email.com', address: 'جدة، حي الروضة', city: 'جدة' },
    items: [
      { name: 'باليت ظلال عيون ساحرة', price: 220, quantity: 1 },
      { name: 'ماسكارا تكثيف وتطويل', price: 110, quantity: 1 },
    ],
    totalPrice: 330, shippingCost: 30, paymentMethod: 'bank_transfer', status: 'Shipping',
  },
  {
    orderID: 'SB-10003',
    customerDetails: { name: 'ريم خالد', phone: '0541112233', email: 'reem@email.com', address: 'الدمام، حي الفيصلية', city: 'الدمام' },
    items: [
      { name: 'بوكس العناية الكاملة بالبشرة', price: 399, quantity: 1 },
      { name: 'فرشاة مكياج احترافية - مجموعة 12 قطعة', price: 199, quantity: 1 },
    ],
    totalPrice: 598, shippingCost: 25, paymentMethod: 'cod', status: 'Pending',
  },
  {
    orderID: 'SB-10004',
    customerDetails: { name: 'لمى عبدالله', phone: '0567778899', email: 'lama@email.com', address: 'المدينة المنورة', city: 'المدينة' },
    items: [
      { name: 'شامبو الكيراتين المعالج', price: 125, quantity: 2 },
    ],
    totalPrice: 250, shippingCost: 30, paymentMethod: 'apple_pay', status: 'Completed',
  },
  {
    orderID: 'SB-10005',
    customerDetails: { name: 'هند سعود', phone: '0533445566', email: 'hind@email.com', address: 'الرياض، حي النرجس', city: 'الرياض' },
    items: [
      { name: 'كريم أساس فل كفر', price: 175, quantity: 1 },
      { name: 'كونسيلر مصحح عيوب', price: 95, quantity: 1 },
      { name: 'بودرة مضغوطة شفافة', price: 135, quantity: 1 },
      { name: 'أحمر شفاه مات طويل الأمد', price: 89, quantity: 2 },
    ],
    totalPrice: 583, shippingCost: 25, paymentMethod: 'card', status: 'Processing',
  },
  {
    orderID: 'SB-10006',
    customerDetails: { name: 'منى فهد', phone: '0521234567', email: 'mona@email.com', address: 'تبوك', city: 'تبوك' },
    items: [
      { name: 'بوكس هدية شوقر بيوتي', price: 550, quantity: 1 },
    ],
    totalPrice: 550, shippingCost: 35, paymentMethod: 'card', status: 'Cancelled',
  },
];

async function seed() {
  try {
    console.log('🌱 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected');

    // Clear existing data
    console.log('🗑️  Clearing old data...');
    await Promise.all([
      Product.deleteMany({}),
      Category.deleteMany({}),
      Order.deleteMany({}),
    ]);

    // Seed categories
    console.log('📂 Seeding categories...');
    await Category.insertMany(categories);

    // Seed products
    console.log('🧴 Seeding products...');
    for (const p of products) {
      await Product.create(p);
    }

    // Seed sample orders
    console.log('📦 Seeding orders...');
    await Order.insertMany(sampleOrders);

    const counts = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      Order.countDocuments(),
    ]);

    console.log(`\n✅ Seed complete!`);
    console.log(`   📦 ${counts[0]} products`);
    console.log(`   📂 ${counts[1]} categories`);
    console.log(`   🛒 ${counts[2]} orders`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
}

seed();
