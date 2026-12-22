/** Same address as the Google Business Profile listing. Keep the two identical. */
export const address = {
  street: '56, Alagappa Puram',
  city: 'Karaikudi',
  region: 'Tamil Nadu',
  postalCode: '630003',
}

export const addressLine = `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`

export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Offora Tech, ${addressLine}`)}`
