export const AMSOIL_DEALER_NUMBER = '5039461';

const amsoil = (path: string) =>
  `https://www.amsoil.com${path}?zo=${AMSOIL_DEALER_NUMBER}`;

export const AMSOIL_LINKS = {
  storeHome: amsoil('/'),
  productGuide: amsoil('/guides/'),
  preferredCustomer: amsoil('/offers/pc/'),
};

export const GA_MEASUREMENT_ID = 'G-7DN7RGQS49';

export const BUSINESS = {
  name: 'Fastlane Synthetics',
  areaServed: 'USA',
  email: 'fastlanesynthetics@gmail.com',
};

export const AUTHOR = {
  name: 'Fastlane Synthetics',
  bio: 'Fastlane Synthetics is an independent AMSOIL dealership based in Georgia and serving customers across the USA. We provide practical product guidance for daily drivers, motorcycles, powersports equipment, diesel applications, and other vehicles and equipment that need dependable lubrication support. Orders are completed directly through AMSOIL.',
};

export const DISCLOSURE =
  'Fastlane Synthetics is an independent AMSOIL Dealer. Links to AMSOIL.com may earn us a commission at no extra cost to you.';

export const OFFER = {
  topBar:
    'Free shipping on orders of $100 or more. Save approximately 25% off retail as a Preferred Customer.',
  button: 'Save About 25%',
};
