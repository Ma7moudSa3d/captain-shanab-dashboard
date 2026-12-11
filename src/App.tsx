import React from 'react';
import { NavLink, useRoute } from './router';
import { calendar, dailySeries, meta, numbers as fallbackNumbers, today, upcoming, videos, week, type Num, type PubVideo } from './publicData';
import { stampFrom, useChannel, useStatus, useTikTok } from './channel';

type SectionId = 'overview' | 'videos' | 'schedule';

const SECTIONS: { id: SectionId; label: string; icon: string }[] = [
    { id: 'overview', label: 'نظرة عامة', icon: 'grid' },
    { id: 'videos', label: 'الفيديوهات', icon: 'play' },
    { id: 'schedule', label: 'الجدول', icon: 'calendar' },
];

function Icon({ name }: { name: string }) {
    const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
    if (name === 'grid') return <svg {...common}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>;
    if (name === 'play') return <svg {...common}><rect x="2.5" y="4.5" width="19" height="15" rx="3" /><path d="M10.5 9.2l4.4 2.8-4.4 2.8z" fill="currentColor" stroke="none" /></svg>;
    if (name === 'calendar') return <svg {...common}><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>;
    if (name === 'external') return <svg {...common}><path d="M14 4h6v6" /><path d="M20 4l-8.5 8.5" /><path d="M18 14v4a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h4" /></svg>;
    if (name === 'clock') return <svg {...common}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 1.8" /></svg>;
    if (name === 'refresh') return <svg {...common}><path d="M20 12a8 8 0 10-3 6.2" /><path d="M20 5.5V12h-6" /></svg>;
    return null;
}

function Sparkline({ series }: { series: number[] | null }) {
    return <svg className="spark spark-flat" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true">
        <line x1="2" y1="20" x2="92" y2="20" strokeDasharray="3 4" />
        <circle cx="94" cy="20" r="2.6" className="spark-dot" />
    </svg>;
}

function tiktokRead(tt: ReturnType<typeof useTikTok>) {
    const stamp = stampFrom(tt?.fetched_at);
    const ageMin = tt?.fetched_at ? (Date.now() - new Date(tt.fetched_at).getTime()) / 60000 : null;
    const late = Boolean(tt?.stale) || (ageMin != null && !(ageMin <= 30));
    const src = !stamp ? 'مفيش قراءة' : late ? 'قراءة قديمة' : 'من تيك توك';
    return { stamp, late, src, note: stamp ? `${src} · ${stamp.short}` : src };
}

function buildNumbers(ch: ReturnType<typeof useChannel>, tt: ReturnType<typeof useTikTok>): { rows: Num[]; stamp: { time: string; date: string; short: string } | null; stale: boolean } {
    const stamp = stampFrom(ch?.fetched_at);
    const live = ch?.channel;
    if (!live || !stamp) return { rows: fallbackNumbers, stamp: null, stale: false };
    const ageMin = (Date.now() - new Date(ch?.fetched_at ?? 0).getTime()) / 60000;
    const late = Boolean(ch?.stale) || !(ageMin <= 30);
    const src = late ? 'قراءة قديمة' : 'من يوتيوب';
    const subs = live.hidden_subscriber_count ? 'مخفي' : (live.subscribers ?? '—');
    // يوتيوب ما بيديش إجمالي المشاهدات من غير API، فبنقول الرقم اللي إحنا شايفينه بصراحة
    const totalViews = live.views;
    const newest = ch?.videos?.[0];
    const viewsLabel = totalViews != null ? 'مشاهدات' : 'مشاهدات أحدث فيديو';
    const viewsValue = totalViews != null ? String(totalViews) : String(newest?.views ?? '—');
    return {
        rows: [
            { label: 'مشتركين يوتيوب', value: String(subs), note: `${src} · ${stamp.short}`, series: null },
            { label: viewsLabel, value: viewsValue, note: `${src} · ${stamp.short}`, series: null },
            { label: 'فيديوهات منشورة', value: String(live.video_count ?? '—'), note: `${src} · ${stamp.short}`, series: null },
            { label: 'متابعين تيك توك', value: tt?.stats?.followers ?? '—', note: tt?.stats?.followers != null ? tiktokRead(tt).note : 'مش مقروء', series: null },
        ],
        stamp,
        stale: late,
    };
}

function KpiCard({ n }: { n: Num }) {
    return <div className="kpi">
        <span className="kpi-label">{n.label}</span>
        <div className="kpi-value-row">
            <span className="kpi-value">{n.value}</span>
            <Sparkline series={n.series} />
        </div>
        <span className="kpi-note">{n.note}</span>
    </div>;
}

function SecHead({ title, hint }: { title: string; hint: string }) {
    return <div className="sec-head">
        <h1>{title}</h1>
        <p>{hint}</p>
    </div>;
}

const seriesTag = (d: number) => (d <= dailySeries.publishedThrough ? '' : ' · مخطط');

const AR_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

function dayLabel(iso: string) {
    const d = new Date(`${iso}T12:00:00+02:00`);
    return `${AR_DAYS[d.getDay()]} ${d.getDate()} ${AR_MONTHS[d.getMonth()]}`;
}

function todayIso() {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

function isoFromOffset(offset: number) {
    const base = new Date(`${todayIso()}T12:00:00+02:00`);
    base.setDate(base.getDate() + offset);
    return `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, '0')}-${String(base.getDate()).padStart(2, '0')}`;
}

function daysFrom(iso: string) {
    const a = new Date(`${iso}T00:00:00+02:00`).getTime();
    const b = new Date(`${todayIso()}T00:00:00+02:00`).getTime();
    return Math.round((a - b) / 86400000);
}

function TikTokPanel({ tt }: { tt: ReturnType<typeof useTikTok> }) {
    const read = tiktokRead(tt);
    const handle = tt?.profile?.handle ?? meta.tiktokHandle;
    const href = tt?.profile?.url ?? meta.tiktok;
    const cells: { label: string; value?: string | null }[] = [
        { label: 'متابعين', value: tt?.stats?.followers },
        { label: 'لايكات', value: tt?.stats?.likes },
        { label: 'فيديوهات', value: tt?.stats?.videos },
    ];
    return <div className="panel">
        <div className="panel-head">
            <h2>تيك توك</h2>
            <span className="panel-sub">حساب تاني · الأرقام دي من تيك توك، مش من يوتيوب</span>
        </div>
        <div className="tt-grid">
            {cells.map((c) => {
                const has = c.value != null && c.value !== '';
                return <div className="tt-stat" key={c.label}>
                    <span className="tt-label">{c.label}</span>
                    <b>{has ? c.value : '—'}</b>
                    <span className="tt-note">{has ? read.note : 'مش مقروء'}</span>
                </div>;
            })}
        </div>
        <div className="vlinks">
            <a className="vlink" href={href} target="_blank" rel="noreferrer">{handle} على تيك توك <Icon name="external" /></a>
        </div>
        <p className="panel-foot">دي أرقام البروفايل العامة بس: متابعين ولايكات وعدد الفيديوهات. مفيش تحليلات مشاهدة ولا أرقام لكل فيديو، والقراءة بتتم لما الصفحة تتحدث.</p>
    </div>;
}

function Overview() {
    const ch = useChannel();
    const tt = useTikTok();
    const status = useStatus();
    const work = status?.working_on ?? [];
    const workStamp = stampFrom(status?.updated_at);
    const { rows: numberRows, stale } = buildNumbers(ch, tt);
    const rows: { key: string; day: string; title: string; sub: string; tone: 'live' | 'wait' }[] = [];
    for (let i = 0; i < 8 && rows.length < 5; i++) {
        const iso = isoFromOffset(i);
        const dated = upcoming.filter((u) => u.day === iso);
        const seriesLive = Number(iso.slice(8)) > dailySeries.publishedThrough;
        if (seriesLive) {
            rows.push({ key: `${iso}-series`, day: iso, title: dailySeries.name, sub: `${dailySeries.time} · سلسلة يومية${seriesTag(Number(iso.slice(8)))}`, tone: i === 0 ? 'live' : 'wait' });
        }
        dated.forEach((u) => rows.push({ key: `${iso}-${u.title}`, day: iso, title: u.title, sub: `6 م · ${u.label}`, tone: 'wait' }));
    }
    const next = rows.slice(0, 6);
    return <>
        {status?.notice ? <p className="empty-line notice-line">{status.notice}</p> : null}
        <div className="kpi-grid">{numberRows.map((n) => <KpiCard key={n.label} n={n} />)}</div>
        {stale ? <p className="empty-line">الأرقام دي أقدم من 30 دقيقة، والتحديث التلقائي متأخر. دي آخر قراءة سليمة، مش رقم النهاردة.</p> : null}

        {work.length ? <div className="panel">
            <div className="panel-head">
                <h2>شغال دلوقتي</h2>
                <span className="panel-sub">{workStamp ? `آخر تحديث ${workStamp.short}` : ''}</span>
            </div>
            <ul className="now-list">
                {work.map((w) => <li key={w.id}>
                    <i className={`dot dot-${w.state === 'in_progress' ? 'live' : 'idle'}`} />
                    <div>
                        <p className="now-title">{w.title}</p>
                        {w.detail ? <p className="now-detail">{w.detail}</p> : null}
                    </div>
                    {w.badge ? <span className="chip chip-ghost">{w.badge}</span> : null}
                </li>)}
            </ul>
        </div> : null}

        <div className="row-2">
            <div className="panel">
                <div className="panel-head">
                    <h2>أقرب اللي جاي</h2>
                    <span className="panel-sub">سلسلة كل يوم 5 م · حلقات 6 م</span>
                </div>
                <ul className="now-list">
                    {next.map((u) => {
                        const d = daysFrom(u.day);
                        return <li key={u.key}>
                            <i className={`dot dot-${u.tone}`} />
                            <div>
                                <p className="now-title">{u.title}</p>
                                <p className="now-detail">{dayLabel(u.day)} · {u.sub}</p>
                            </div>
                            <span className="chip chip-ghost">{d === 0 ? 'النهاردة' : d === 1 ? 'بكرة' : `بعد ${d} يوم`}</span>
                        </li>;
                    })}
                </ul>
            </div>

            <div className="panel">
                <div className="panel-head">
                    <h2>القناة</h2>
                    <span className="panel-sub">{meta.cadence}</span>
                </div>
                <ul className="now-list">
                    <li>
                        <i className="dot dot-live" />
                        <div>
                            <p className="now-title">سلسلة «{dailySeries.name}»</p>
                            <p className="now-detail">{dailySeries.note} نزل منها 3 حلقات: كوتينيو 9 ديسمبر، بالوتيلي 10، سانشيز 11. اللي جاي مخطط لحد ما يتنشر.</p>
                        </div>
                        <span className="chip chip-ghost">{dailySeries.cadence} 5 م</span>
                    </li>
                    <li>
                        <i className="dot dot-live" />
                        <div>
                            <p className="now-title">سلسلة «هو فيه توقف دولي هنا ولا ايه؟»</p>
                            <p className="now-detail">حلقات السبت 6 م: أدريانو 12 ديسمبر، وديمبيليه 19، وتراوتمان 26.</p>
                        </div>
                        <span className="chip chip-ghost">حلقة</span>
                    </li>
                    <li>
                        <i className="dot dot-live" />
                        <div>
                            <p className="now-title">تيك توك</p>
                            <p className="now-detail">الحساب متوصل، والأرقام بتتقرا من البروفايل العام. ليها قراءة لوحدها تحت.</p>
                        </div>
                        <span className="chip chip-ghost">متوصل</span>
                    </li>
                    <li>
                        <i className="dot dot-wait" />
                        <div>
                            <p className="now-title">أرقام يوتيوب</p>
                            <p className="now-detail">آخر قراءة {stampFrom(ch?.fetched_at)?.short ?? 'مش متاحة'}.</p>
                        </div>
                        <span className="chip chip-ghost">آخر قراءة</span>
                    </li>
                </ul>
                <p className="panel-foot">الصفحة دي بتتحدث لوحدها من يوتيوب، ومش بتعرض أي رقم مش مقروء من مصدره.</p>
            </div>
        </div>

        <div className="panel">
            <div className="panel-head">
                <h2>الأسبوع الجاري</h2>
                <span className="panel-sub">8 — 14 ديسمبر</span>
            </div>
            <div className="week">
                {week.map((d) => <div className={`week-day has`} key={d.date}>
                    <span className="week-name">{d.day}</span>
                    <span className="week-date">{d.date}</span>
                    <div className="week-items">
                        {Number(d.date) > dailySeries.publishedThrough ? <span className="week-chip week-series">{`يومي 5 م${seriesTag(Number(d.date))}`}</span> : null}
                        {d.items.map((it) => <span key={it.label} className={`week-chip week-${it.tone}`}>{it.label}</span>)}
                    </div>
                </div>)}
            </div>
        </div>

        <TikTokPanel tt={tt} />
    </>;
}

function posterDate(iso: string) {
    const d = new Date(`${iso}T12:00:00+02:00`);
    return { day: d.getDate(), month: AR_MONTHS[d.getMonth()] };
}

const CARD_TONE: Record<PubVideo['status'], string> = { 'منشور': 'ready', 'مجدول': 'scheduled', 'مخطط': 'proposed' };
const CHIP_TONE: Record<PubVideo['status'], string> = { 'منشور': 'ready', 'مجدول': 'live', 'مخطط': 'ghost' };

function Videos() {
    return <>
        <div className="video-grid">
            {videos.map((v) => <article className={`vcard vcard-${CARD_TONE[v.status]}`} key={v.title}>
                <div className={`vposter${v.kind === 'شورت' ? ' vposter-short' : ''}${v.thumb ? ' vposter-has-img' : ''}`}>
                    {v.thumb ? <img className="vposter-img" src={v.thumb} alt="" loading="lazy" /> : null}
                    {v.duration !== '—' ? <span className="vdur">{v.duration}</span> : null}
                    <span className="vkind">{v.kind}</span>
                    {v.href ? <span className="vplay"><Icon name="play" /></span> : null}
                    {v.thumb ? null : <>
                        <span className="vposter-date"><b>{posterDate(v.day).day}</b>{posterDate(v.day).month}</span>
                        <span className="vposter-note">الثمبنيل بعد النشر</span>
                    </>}
                </div>
                <div className="vbody">
                    <div className="vmeta">
                        <span className={`chip chip-${CHIP_TONE[v.status]}`}>{v.status}</span>
                        {v.series ? <span className="chip chip-ghost">سلسلة</span> : null}
                    </div>
                    <h3 className="vtitle">{v.title}</h3>
                    <p className="vdate">{v.date}</p>
                    <p className="vnote">{v.note}</p>
                    {v.href ? <div className="vlinks">
                        <a className="vlink" href={v.href} target="_blank" rel="noreferrer">اتفرج على يوتيوب <Icon name="external" /></a>
                    </div> : null}
                </div>
            </article>)}
        </div>
        <p className="page-foot">التواريخ دي خطة النشر وممكن تتغير. الفيديو اللي ليه لينك هو اللي منشور فعلاً على القناة.</p>
    </>;
}

const WEEK_NAMES = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];

function Schedule() {
    const now = todayIso();
    const todayDay = now.startsWith('2026-12') ? Number(now.slice(8)) : -1;
    const firstIndex = 3; // 1 December 2026 is a Tuesday, and the week starts on Saturday
    const cells: (number | null)[] = [
        ...Array.from({ length: firstIndex }, () => null),
        ...Array.from({ length: 31 }, (_, i) => i + 1),
    ];
    while (cells.length % 7 !== 0) cells.push(null);
    return <>
        <div className="panel">
            <div className="panel-head">
                <h2>ديسمبر 2026</h2>
                <span className="panel-sub">خطة النشر · سبت وتلات 6 م</span>
            </div>
            <div className="cal">
                <div className="cal-head">{WEEK_NAMES.map((w) => <span key={w}>{w}</span>)}</div>
                <div className="cal-grid">
                    {cells.map((day, i) => <div className={`cal-cell${day === todayDay ? ' cal-today' : ''}${day && (calendar[day] || day > dailySeries.publishedThrough) ? ' cal-has' : ''}`} key={i}>
                        {day ? <span className="cal-day">{day}</span> : null}
                        {day && day > dailySeries.publishedThrough
                            ? <span className="cal-entry cal-series">{`يومي 5 م${seriesTag(day)}`}</span>
                            : null}
                        {day && calendar[day]
                            ? calendar[day].map((e) => <span key={e.label} className={`cal-entry cal-${e.tone}`}>{e.label}</span>)
                            : null}
                    </div>)}
                </div>
            </div>
            <div className="cal-legend">
                <span><i className="dot dot-ready" />اتنشر</span>
                <span><i className="dot dot-live" />جاي</span>
                <span><i className="dot dot-idle" />سلسلة يومية 5 م</span>
            </div>
            <p className="cal-note">السلسلة اليومية نزلت 9 و10 و11 ديسمبر الساعة 5 م. أي حلقة جاية منها مخطط لحد ما تتنشر على يوتيوب. حلقات السبت والتلات 6 م مجدولة لحد 26 ديسمبر.</p>
        </div>
        <p className="page-foot">الجدول ده خطة، وبيتظبط لما ميعاد يتأكد. مش وعد بنشر في اللحظة دي بالظبط.</p>
    </>;
}

export function App() {
    const route = useRoute();
    const ch = useChannel();
    const tt = useTikTok();
    const { rows: numberRows, stamp, stale: lateAll } = buildNumbers(ch, tt);
    const lastUpdate = stamp ? stamp.short : meta.readShort;
    return <div className="app" dir="rtl" lang="ar">
        <aside className="side">
            <div className="brand">
                <span className="avatar">ك</span>
                <div>
                    <p className="brand-name">{meta.channel}</p>
                    <p className="brand-handle">{meta.handle}</p>
                </div>
            </div>
            <nav className="nav">
                {SECTIONS.map((s) => <NavLink key={s.id} to={s.id === 'overview' ? '/' : `/${s.id}`} className="nav-item">
                    <Icon name={s.icon} />
                    <span>{s.label}</span>
                </NavLink>)}
            </nav>
            <div className="side-foot">
                <a href={meta.youtube} target="_blank" rel="noreferrer">يوتيوب <Icon name="external" /></a>
                <a href={meta.tiktok} target="_blank" rel="noreferrer">تيك توك <Icon name="external" /></a>
                <p className="stamp"><Icon name="clock" /> آخر تحديث {lastUpdate}</p>
                <p className="stamp"><Icon name="refresh" /> {lateAll ? 'التحديث متأخر، الأرقام قديمة' : 'التحديث مش بمواعيد ثابتة'}</p>
            </div>
        </aside>
        <div className="main">
            <header className="topbar">
                <div>
                    <h1>{meta.channel}</h1>
                    <p>{meta.tagline}</p>
                </div>
                <div className="topbar-right">
                    <span className="top-chip"><b>{numberRows[0].value}</b> مشترك</span>
                    <span className="top-chip top-chip-quiet">{meta.cadence}</span>
                </div>
            </header>
            <main className="content">
                {route === '/videos' ? <><SecHead title="الفيديوهات" hint="اللي منشور واللي جاي، بالتواريخ" /><Videos /></>
                    : route === '/schedule' ? <><SecHead title="الجدول" hint="ديسمبر 2026 · سبت وتلات 6 م" /><Schedule /></>
                        : <><SecHead title="نظرة عامة" hint="أرقام القناة، وأقرب اللي جاي" /><Overview /></>}
            </main>
            <footer className="foot">
                الأرقام من يوتيوب، آخر قراءة {stamp ? stamp.short : meta.readAt}. الأرقام بتتحدث لما القراءة التلقائية تشتغل، ومفيش ميعاد مضمون، والوقت اللي فوق هو وقت القراءة الفعلي{lateAll ? '، وهو أقدم من 30 دقيقة' : ''}. أرقام تيك توك بتتقرا من البروفايل العام هناك، وكل رقم مكتوب جنبه مصدره ووقت قراءته.
            </footer>
        </div>
    </div>;
}
