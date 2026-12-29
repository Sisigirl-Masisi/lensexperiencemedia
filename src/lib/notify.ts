import 'server-only';
import type { BookingInput } from '@/lib/booking';

// Emails the owner when a booking request arrives. Uses Resend's HTTP API (no extra package).
// This must NEVER break the booking itself: the request is already saved by the time we get here,
// so every failure is logged and swallowed.

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Single line, no control characters (keeps header values clean)
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120);

export async function sendBookingAlert(d: BookingInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL;
  const from = process.env.MAIL_FROM;
  if (!apiKey || !to || !from) {
    console.warn('Booking alert skipped: RESEND_API_KEY, NOTIFY_EMAIL or MAIL_FROM is not set.');
    return;
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/$/, '');
  const dashboard = siteUrl ? `${siteUrl}/admin-dashboard/bookings` : '';

  const rows: [string, string][] = [
    ['Name', d.name],
    ['Email', d.email],
    ['Phone', d.phone || '-'],
    ['Event type', d.eventType],
    ['Preferred date', d.preferredDate || '-'],
    ['Message', d.message || '-'],
  ];

  const text =
    `New booking request\n\n` +
    rows.map(([k, v]) => `${k}: ${v}`).join('\n') +
    (dashboard ? `\n\nOpen the dashboard: ${dashboard}` : '') +
    `\n\nReply to this email to answer ${d.name} directly.`;

  const html =
    `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222;max-width:560px">` +
    `<h2 style="margin:0 0 12px">New booking request</h2>` +
    `<table style="border-collapse:collapse;width:100%">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(k)}</td>` +
          `<td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`
      )
      .join('') +
    `</table>` +
    (dashboard ? `<p style="margin:16px 0 0"><a href="${esc(dashboard)}">Open the dashboard</a></p>` : '') +
    `<p style="color:#888;font-size:12px;margin-top:16px">Reply to this email to answer ${esc(d.name)} directly.</p>` +
    `</div>`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: to.split(',').map((e) => e.trim()).filter(Boolean),
        reply_to: d.email,
        subject: `New booking request: ${oneLine(d.name)} (${d.eventType})`,
        text,
        html,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.error('Booking alert failed:', res.status, (await res.text()).slice(0, 300));
    }
  } catch (e) {
    console.error('Booking alert error:', e instanceof Error ? e.message : e);
  } finally {
    clearTimeout(timer);
  }
}