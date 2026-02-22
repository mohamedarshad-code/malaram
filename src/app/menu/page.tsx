'use client';

import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';
import MenuAccordion from '@/components/MenuAccordion';
import CTABanner from '@/components/CTABanner';

const menuData = [
  {
    category: 'Starters & Appetisers',
    items: [
      { name: 'Paneer Tikka', description: 'Marinated cottage cheese grilled in tandoor with aromatic spices' },
      { name: 'Vegetable Samosa', description: 'Crispy pastry filled with spiced potatoes and peas' },
      { name: 'Medu Vada', description: 'Fluffy urad dal fritters served with sambar and coconut chutney' },
      { name: 'Hara Bhara Kebab', description: 'Spinach and green pea patties with mint chutney' },
      { name: 'Mushroom Manchurian', description: 'Indo-Chinese style mushroom in a tangy sauce' },
      { name: 'Masala Papad', description: 'Roasted papad topped with onion, tomato, and spices' },
      { name: 'Corn Cheese Balls', description: 'Golden fried corn and cheese croquettes' },
      { name: 'Aloo Tikki Chaat', description: 'Spiced potato patties with yoghurt and chutneys' },
    ],
  },
  {
    category: 'Main Course',
    items: [
      { name: 'Paneer Butter Masala', description: 'Creamy tomato gravy with soft cottage cheese cubes' },
      { name: 'Dal Makhani', description: 'Slow-cooked black lentils in rich buttery gravy' },
      { name: 'Chettinad Kuzhambu', description: 'Aromatic South Indian curry with freshly ground spices' },
      { name: 'Malai Kofta', description: 'Stuffed cheese and potato dumplings in creamy sauce' },
      { name: 'Baingan Bharta', description: 'Fire-roasted aubergine mash with aromatic tempering' },
      { name: 'Kadai Vegetables', description: 'Mixed vegetables in spiced bell pepper and tomato gravy' },
      { name: 'Chana Masala', description: 'Chickpeas simmered in a robust onion-tomato masala' },
      { name: 'Sambar', description: 'Traditional South Indian lentil stew with seasonal vegetables' },
      { name: 'Rasam', description: 'Tamarind and tomato broth with aromatic spices' },
    ],
  },
  {
    category: 'Rice & Biryani',
    items: [
      { name: 'Hyderabadi Vegetable Biryani', description: 'Fragrant basmati rice layered with spiced vegetables and saffron' },
      { name: 'Lemon Rice', description: 'Tangy South Indian rice tempered with mustard and curry leaves' },
      { name: 'Coconut Rice', description: 'Toasted coconut and cashew rice with South Indian tempering' },
      { name: 'Tomato Rice', description: 'Mildly spiced rice cooked in tomato masala' },
      { name: 'Jeera Pulao', description: 'Cumin-flavoured basmati rice with fresh herbs' },
      { name: 'Curd Rice', description: 'Cooling yoghurt rice tempered with mustard seeds and ginger' },
    ],
  },
  {
    category: 'Breads',
    items: [
      { name: 'Butter Naan', description: 'Soft leavened bread baked in tandoor, brushed with butter' },
      { name: 'Garlic Naan', description: 'Tandoor bread infused with garlic and coriander' },
      { name: 'Tandoori Roti', description: 'Whole wheat flatbread baked in clay oven' },
      { name: 'Paratha', description: 'Flaky layered flatbread, plain or stuffed' },
      { name: 'Poori', description: 'Deep-fried puffed bread served with potato masala' },
      { name: 'Appam', description: 'Lacy fermented rice crepe with soft centre' },
    ],
  },
  {
    category: 'Desserts',
    items: [
      { name: 'Gulab Jamun', description: 'Golden milk dumplings soaked in rose-scented sugar syrup' },
      { name: 'Ras Malai', description: 'Soft paneer discs in saffron and cardamom cream' },
      { name: 'Jalebi', description: 'Crispy fermented batter spirals dipped in sugar syrup' },
      { name: 'Mysore Pak', description: 'Rich ghee and gram flour fudge from South India' },
      { name: 'Payasam', description: 'Traditional South Indian milk and vermicelli pudding' },
      { name: 'Kesari', description: 'Semolina halwa infused with saffron and cashews' },
      { name: 'Ice Cream Selection', description: 'Assorted premium flavours including kulfi and seasonal specials' },
    ],
  },
  {
    category: 'Beverages',
    items: [
      { name: 'Filter Coffee', description: 'Authentic South Indian decoction coffee' },
      { name: 'Masala Chai', description: 'Spiced milk tea with cardamom and ginger' },
      { name: 'Fresh Lime Soda', description: 'Refreshing sweet or salted lime soda' },
      { name: 'Mango Lassi', description: 'Creamy yoghurt smoothie with Alphonso mango' },
      { name: 'Buttermilk', description: 'Spiced churned yoghurt drink with curry leaves' },
      { name: 'Rose Sherbet', description: 'Traditional chilled rose water beverage' },
      { name: 'Fresh Fruit Juices', description: 'Seasonal fruit juices made to order' },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-deep-green overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-muted-gold-light text-xs uppercase tracking-[6px] font-medium mb-4">Curated With Care</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-[family-name:var(--font-heading)] leading-tight mb-6">
              Our Exquisite<br /><span className="text-muted-gold-light">Menu</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              A symphony of flavours spanning South Indian classics, North Indian royalty, and international vegetarian cuisine — all crafted with the finest ingredients.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Menu Content */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading title="Explore Our Offerings" subtitle="The Menu">
              Every dish is a testament to our commitment to authentic flavours and impeccable quality. Menus are fully customisable to your event.
            </SectionHeading>
          </AnimatedSection>

          <MenuAccordion data={menuData} />

          <AnimatedSection className="text-center mt-16">
            <div className="glass-card rounded-2xl p-8 max-w-2xl mx-auto">
              <p className="text-deep-green font-bold font-[family-name:var(--font-heading)] text-xl mb-2">
                Looking for Something Special?
              </p>
              <p className="text-charcoal-light text-sm mb-4">
                Our menu is fully customisable. We can create bespoke dishes tailored to your preferences, dietary requirements, and regional cuisine requests.
              </p>
              <p className="text-muted-gold font-medium text-sm">
                Contact us for a personalised menu consultation.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <CTABanner
        title="Ready to Create Your Custom Menu?"
        subtitle="Let our culinary experts design the perfect menu for your event. Tastings available on request."
        buttonText="Request Menu Consultation"
      />
    </>
  );
}
