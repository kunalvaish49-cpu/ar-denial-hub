/**
 * AR Denial Hub — Cloudflare Worker Proxy
 * ─────────────────────────────────────────
 * Holds your Anthropic API key server-side.
 * Team members use this Worker's URL instead of a personal key.
 *
 * DEPLOY:
 *   1. wrangler secret put ANTHROPIC_API_KEY   (paste sk-ant-… when prompted)
 *   2. wrangler deploy
 *   3. Paste the worker URL in the tool's "Team Proxy" tab
 *
 * The key is NEVER in code or logs — only in Cloudflare Secrets.
 */

export default {
  async fetch(request, env) {

    // ── CORS preflight ──────────────────────────────────────
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: corsHeaders(request),
        status: 204,
      });
    }

    // ── Only allow POST ─────────────────────────────────────
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // ── Validate API key secret is configured ───────────────
    if (!env.ANTHROPIC_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'ANTHROPIC_API_KEY secret not configured. Run: wrangler secret put ANTHROPIC_API_KEY' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // ── Parse request body ──────────────────────────────────
    let body;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // ── Forward to Anthropic ────────────────────────────────
    const anthropicResp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type':    'application/json',
        'x-api-key':       env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(body),
    });

    const data = await anthropicResp.json();

    // ── Return with CORS headers ────────────────────────────
    return new Response(JSON.stringify(data), {
      status: anthropicResp.status,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders(request),
      },
    });
  },
};

/**
 * CORS headers — restrict to your GitHub Pages domain for security.
 * Change the allowed origin to your actual GitHub Pages URL.
 */
function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';

  // Allow your GitHub Pages URL + localhost for dev
  const allowedOrigins = [
    'https://kunalvaish49-cpu.github.io',   // ← your GitHub Pages URL
    'http://localhost',
    'http://127.0.0.1',
    'null',  // file:// origin
  ];

  const allowedOrigin = allowedOrigins.some(o => origin.startsWith(o))
    ? origin
    : allowedOrigins[0];

  return {
    'Access-Control-Allow-Origin':  allowedOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age':       '86400',
  };
}
