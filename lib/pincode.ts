import { lookupPincode } from "india-post-pincode";

// Server-side only: importing this from a client component would ship the whole pincode dataset.
// India Post publishes districts rather than cities, so `city` repeats the district.
export function findPlace(pincode: string) {
  const place = lookupPincode(pincode);
  if (!place?.district || !place.state) return null;
  return { city: place.district, district: place.district, state: place.state };
}
