import type { LocationDetailProps } from '../components/LocationDetailPage';
import { getRestaurant } from '../data/restaurants';
import { getActivity } from '../data/activities';
import { getLocationBySlug } from '../data/plannerLocations';
import { getNearbyForLocation } from './nearbyLinks';

export async function getLocationDetailProps(slug: string): Promise<LocationDetailProps | null> {
    const location = getLocationBySlug(slug);
    if (!location) return null;
    const restaurant = getRestaurant(location.slug) ?? getActivity(location.slug) ?? null;
    let hasPhoto = false;
    if (restaurant) {
        try {
            const { stat } = await import('node:fs/promises');
            const { join } = await import('node:path');
            const file = await stat(join(process.cwd(), 'public', restaurant.image));
            hasPhoto = file.isFile() && file.size > 0 && file.size <= 100000;
        }
        catch {
            hasPhoto = false;
        }
    }
    const fallbackCoords = restaurant ? { latitude: restaurant.latitude, longitude: restaurant.longitude } : null;
    const nearby = getNearbyForLocation(location.slug, fallbackCoords, location.mapQuery);
    return { location, restaurant, hasPhoto, nearby };
}
