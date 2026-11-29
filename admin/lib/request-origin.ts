export function isAllowedOrigin(request: Request): boolean {
    const origin = request.headers.get('origin');

    if (!origin || origin === 'null') return false;

    if (request.headers.get('sec-fetch-site') === 'cross-site') {
        return false;
    }

    const allowed = new Set<string>([
        'http://localhost:3005',
        'http://127.0.0.1:3005'
    ]);

    const configured = process.env.INDUS_ADMIN_ORIGIN;

    if (configured) {
        try {
            allowed.add(new URL(configured).origin);
        } catch {
            return false;
        }
    }

    return allowed.has(origin);
}