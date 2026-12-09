import 'server-only';
import { regionLabel } from './regions';
import { formatKst } from './reservations';
import { SITE_URL } from './seo';
import type { NewReservation } from './reservations-db';

// Emails the operator about each new reservation through Resend (https://resend.com).
// Set RESEND_API_KEY and NOTIFY_EMAIL (comma-separated for several people); without
// them notifications are skipped. Until a domain is verified in Resend, mail can only
// go to the address the Resend account was created with.

const escapeHtml = (s: string) =>
    s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export type NotifyResult = { ok: true; to: string[] } | { ok: false; error: string };

// Resolves with what happened instead of throwing, so the admin test button can show it.
export async function notifyNewReservation(r: NewReservation): Promise<NotifyResult> {
    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.NOTIFY_EMAIL?.split(',').map((s) => s.trim()).filter(Boolean);
    if (!apiKey || !to?.length) {
        return { ok: false, error: 'RESEND_API_KEY 또는 NOTIFY_EMAIL 환경변수가 없습니다. Vercel에 넣은 뒤 다시 배포(Redeploy)했는지 확인하세요.' };
    }

    const region = regionLabel(r.region);
    // Link back to the admin on the canonical domain (none from a local dev server).
    const adminUrl = SITE_URL.startsWith('https://') ? `${SITE_URL}/admin/reservations` : null;
    const rows: [string, string][] = [
        ['지역', region],
        ['이름', r.name],
        ['연락처', r.phone],
        ['결혼 예정', r.wedding_month],
        ['방문 희망일', r.visit_day],
        ['마케팅 동의', r.agree_marketing ? '동의' : '미동의'],
        ['신청 시각', formatKst(new Date().toISOString())],
    ];

    const html = `
<div style="font-family:sans-serif;font-size:15px;color:#2b2326">
  <h2 style="margin:0 0 16px;font-size:18px">${escapeHtml(region)}웨딩박람회 새 참가신청</h2>
  <table style="border-collapse:collapse">
    ${rows
        .map(
            ([k, v]) =>
                `<tr><td style="padding:6px 16px 6px 0;color:#8a7b7e">${k}</td><td style="padding:6px 0"><b>${escapeHtml(v)}</b></td></tr>`,
        )
        .join('')}
  </table>
  ${adminUrl ? `<p style="margin-top:20px"><a href="${adminUrl}">관리자에서 신청 명단 보기</a></p>` : ''}
</div>`;

    try {
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                from: process.env.NOTIFY_FROM || '제주웨딩박람회 <onboarding@resend.dev>',
                to,
                subject: `[제주웨딩박람회] 새 참가신청 · ${r.name} (${r.visit_day})`,
                html,
                text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
            }),
        });
        if (res.ok) return { ok: true, to };
        const error = `Resend 오류 ${res.status}: ${await res.text()}`;
        console.error('신청 알림 메일 실패:', error);
        return { ok: false, error };
    } catch (e) {
        const error = e instanceof Error ? e.message : String(e);
        console.error('신청 알림 메일 실패:', error);
        return { ok: false, error };
    }
}
