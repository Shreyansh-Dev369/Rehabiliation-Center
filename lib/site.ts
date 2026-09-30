export const SITE = {
 name: 'SimranShri Rehabilitation Centre',
 shortName: 'SimranShri',
 url: 'https://simranshrirehab.com',
 phone: '+91 99580 24680',
 phoneRaw: '+919958024680',
 whatsapp: '919958024680',
 email: 'help@simranshrirehab.com',
 address: {
 street: 'A-46, Sector 92',
 city: 'Noida',
 region: 'Uttar Pradesh',
 postalCode: '201304',
 country: 'IN',
 },
 geo: { lat: '28.520886', lng: '77.394621' },
 // Google Business Profile share link — used by SchemaOrg hasMap + map links
 gmbShareUrl: 'https://share.google/Gy8aHMyhJVaT2oxq5',
 foundingDate: '2018',
 cities: [
 'Noida',
 'Delhi',
 'Ghaziabad',
 'Faridabad',
 'Gurugram',
 'Lucknow',
 'Jaipur',
 'Kanpur',
 'Agra',
 'Chandigarh',
 'Meerut',
 ],
};

export const waLink = (msg = 'Hi, I need confidential help for a family member.') =>
 `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const telLink = `tel:${SITE.phoneRaw}`;
