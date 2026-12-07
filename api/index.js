export const config = {
  runtime: 'edge',
};

const TARGET_HOST = 'https://rutracker.org';

export default async function handler(request) {
  const url = new URL(request.url);
  const targetUrl = `${TARGET_HOST}${url.pathname}${url.search}`;

  const headers = new Headers();
  headers.set(
    'User-Agent',
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
  );
  headers.set('Accept', request.headers.get('Accept') || 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8');

  try {
    const response = await fetch(targetUrl, {
      method: request.method,
      headers,
      redirect: 'follow',
    });

    const responseHeaders = new Headers(response.headers);
    responseHeaders.delete('content-encoding');
    responseHeaders.delete('content-length');

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  } catch (error) {
    return new Response(`Proxy error: ${error.message}`, { status: 502 });
  }
}
