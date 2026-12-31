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
};
