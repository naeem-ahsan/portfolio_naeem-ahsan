interface Service {
  id: string;
  title: string;
  benefit: string;
  deliverables: readonly string[];
  action: string;
}

export const services: readonly Service[] = [
  {
    id: 'business-websites',
    title: 'Business & Corporate Websites',
    benefit: 'Give customers a clear picture of what you do and an easy way to get in touch. Your team can update the site as your business changes.',
    deliverables: [
      'Small business websites',
      'Corporate websites',
      'Landing pages and microsites',
      'Custom WordPress websites',
      'Layouts that work on phones, tablets and desktops',
      'Easy-to-manage content',
    ],
    action: 'Discuss a new website',
  },
  {
    id: 'ecommerce-development',
    title: 'E-commerce Development',
    benefit: 'Make it easier for customers to find what they want and buy online. Get a new store built around your products or improve the one you already run.',
    deliverables: [
      'New Shopify storefronts and improvements to existing stores',
      'WooCommerce store development',
      'Store theme customisation',
      'Product and collection pages',
      'Custom features for your store',
      'Improvements to browsing and buying',
    ],
    action: 'Discuss your online store',
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign & Modernisation',
    benefit: 'Bring an outdated site up to date so visitors can find what they need and your team can manage content more easily.',
    deliverables: [
      'Redesigns for outdated websites',
      'Better layouts on phones and tablets',
      'Clearer navigation and easier-to-use pages',
      'Modernised page layouts',
      'Simpler ways to edit and publish content',
    ],
    action: 'Discuss a redesign',
  },
  {
    id: 'custom-development',
    title: 'Custom Web Development',
    benefit: 'Build a feature around how your business actually works, whether that means taking bookings, handling registrations or connecting tools you already use.',
    deliverables: [
      'Custom WordPress plugins',
      'Business registration systems',
      'Custom forms and online booking',
      'Connections to third-party tools and services',
      'Reusable page sections and features',
      'Tailored tools for your business needs',
    ],
    action: 'Discuss a custom feature',
  },
  {
    id: 'website-performance',
    title: 'Website Performance & Troubleshooting',
    benefit: 'Make your site faster and easier to use by fixing the issues that slow visitors down or get in their way.',
    deliverables: [
      'Faster page loading',
      'Bug fixes',
      'Technical foundations for search visibility',
      'Fixes for issues across browsers',
      'Layout fixes for different screen sizes',
      'Usability improvements',
    ],
    action: 'Get help fixing your site',
  },
  {
    id: 'maintenance-support',
    title: 'Website Maintenance & Support',
    benefit: 'Keep your site current as your business evolves. Get reliable help with occasional updates, new campaigns or ongoing development.',
    deliverables: [
      'Website updates',
      'Ongoing feature improvements',
      'Content and campaign support',
      'WordPress and Shopify troubleshooting',
      'Preventive maintenance',
      'Long-term development support',
    ],
    action: 'Discuss ongoing support',
  },
];
