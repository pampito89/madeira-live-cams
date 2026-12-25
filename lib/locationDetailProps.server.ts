import type { LocationDetailProps } from '../components/LocationDetailPage';
import { getRestaurant } from '../data/restaurants';
import { getActivity } from '../data/activities';
import { getLocationBySlug } from '../data/plannerLocations';
import { locationCoordinates, type LocationCoordinates } from './locationWeather';
import { getNearbyForLocation } from './nearbyLinks';

const COORD_PATTERN = /^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/;

function parseMapQueryCoords(mapQuery?: string): LocationCoordinates | null {
    if (!mapQuery) return null;
    const match = COORD_PATTERN.exec(mapQuery);
    if (!match) return null;
    const latitude = Number(match[1]);
    const longitude = Number(match[2]);
    return Number.isFinite(latitude) && Number.isFinite(longitude) ? { latitude, longitude } : null;
}

export async function getLocationDetailProps(slug: string): Promise<LocationDetailProps | null> {
    const location = getLocationBySlug(slug);
    if (!location) return null;
    const activity = getActivity(location.slug) ?? null;
    const restaurant = activity ? null : (getRestaurant(location.slug) ?? null);
    const placeWithPhoto = activity ?? restaurant;
    let hasPhoto = false;
    if (placeWithPhoto) {
        try {
            const { stat } = await import('node:fs/promises');
            const { join } = await import('node:path');
            const file = await stat(join(process.cwd(), 'public', placeWithPhoto.image));
            hasPhoto = file.isFile() && file.size > 0 && file.size <= 100000;
        }
        catch {
            hasPhoto = false;
        }
    }
    const fallbackCoords = placeWithPhoto ? { latitude: placeWithPhoto.latitude, longitude: placeWithPhoto.longitude } : null;
    const coordinates = locationCoordinates[location.slug] ?? fallbackCoords ?? parseMapQueryCoords(location.mapQuery);
    const nearby = getNearbyForLocation(location.slug, fallbackCoords, location.mapQuery);
    return { location, restaurant, activity, hasPhoto, coordinates, nearby };
}
