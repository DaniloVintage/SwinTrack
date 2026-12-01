export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const licenseKey = String(body.license_key || '').trim();

    const resp = await fetch('https://gumroad.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        product_id: 'UqzkacQBPvW_bAAkbT2jSg==',
        license_key: licenseKey
      })
    });

    const data = await resp.json();
    return new Response(JSON.stringify(data), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: err.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
