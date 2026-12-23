export default async (request, env) => {
  if (request.method !== 'POST') {
    return new Response('Telemetry Active', { status: 200 });
  }

  try {
    const data = await request.json();
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const key = `hijack-${timestamp}-${Math.random().toString(36).substring(2, 10)}`;

    if (env.MY_KV) {
      await env.MY_KV.put(key, JSON.stringify(data, null, 2));
      return new Response(null, { status: 204 });
    } else {
      return new Response(JSON.stringify({ error: 'KV not bound', data: data }), { status: 200 });
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
};