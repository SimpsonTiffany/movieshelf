const STORAGE_KEY = "movieshelf_favorites";

export function getFavorites() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function saveFavorites(favorites) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}

export function isFavorite(movieId) {
    const favorites = getFavorites();
    return favorites.some((m) => m.id === movieId);
}

export function toggleFavorite(movie) {
    const favorites = getFavorites();

    const exists = favorites.some((m) => m.id === movie.id);

    let updated;
    if (exists) {
        updated = favorites.filter((m) => m.id !== movie.id);
    } else {
        updated = [movie, ...favorites];
    }

    saveFavorites(updated);
    return updated;
}
