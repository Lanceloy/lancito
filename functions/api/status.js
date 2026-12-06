/**
 * Cloudflare Pages Function: /api/status
 * GET  -> Detects whether server-side Cloudflare Relay is active & configured (never exposes secrets).
 * POST -> Verifies Admin Passcode or Guest Invite Code and returns role ('admin' | 'guest').
 */

function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}

function parseGuestCodes(raw = '') {
  const entries = [];
  String(raw || '')
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .forEach((item) => {
      const idx = item.indexOf(':');
      if (idx > 0) {
        const label = item.slice(0, idx).trim();
        const code = item.slice(idx + 1).trim();
        if (code) entries.push({ label, code });
      } else {
        entries.push({ label: '', code: item });
      }
    });
  return entries;
}

function verifyPasscode(env, passcode) {
  const input = String(passcode || '').trim();
  if (!input) return null;

  const adminCode = String(env.ADMIN_PASSCODE || '').trim();
  if (adminCode && input === adminCode) {
    return { valid: true, role: 'admin', label: '' };
  }

  const guests = parseGuestCodes(env.GUEST_PASSCODES || '');
  const matched = guests.find((g) => g.code === input);
  if (matched) {
    return { valid: true, role: 'guest', label: matched.label || '' };
  }
  return null;
}

export async function onRequestGet({ env }) {
  const configured = Boolean(env.GITHUB_TOKEN && env.GITHUB_OWNER && env.GITHUB_REPO);
  return jsonResp({
    relayAvailable: true,
    configured,
    hasGemini: Boolean(env.GEMINI_API_KEY),
    hasAdminPasscode: Boolean(env.ADMIN_PASSCODE),
    hasGuestPasscodes: Boolean(env.GUEST_PASSCODES),
    owner: env.GITHUB_OWNER || '',
    repo: env.GITHUB_REPO || '',
    branch: env.GITHUB_BRANCH || 'main'
  });
}

export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json().catch(() => ({}));
    const result = verifyPasscode(env, body.passcode);
    if (!result) {
      return jsonResp(
        { valid: false, error: '口令无效，请核对站长口令或好友邀请码 / Invalid passcode.' },
        401
      );
    }
    return jsonResp(result, 200);
  } catch (err) {
    return jsonResp({ valid: false, error: err.message || 'Server error' }, 500);
  }
}
