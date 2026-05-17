export function saveVolunteerSignup(data: unknown): void {
    if (typeof window === 'undefined') return;
    const KEY = 'nabras_volunteer_signups';
    const raw = localStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    list.push({ ...(data as object), timestamp: Date.now() });
    localStorage.setItem(KEY, JSON.stringify(list));
}