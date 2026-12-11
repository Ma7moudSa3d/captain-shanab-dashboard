/* Public-facing data for the channel site.
   Numbers carry the exact time they were read. Nothing here is inferred. */

export const meta = {
    channel: 'كابتن شنب',
    handle: '@captain.shanab',
    tagline: 'قصص كورة متحركة',
    youtube: 'https://www.youtube.com/@captain.shanab',
    tiktok: 'https://www.tiktok.com/@captain.shanab',
    tiktokHandle: '@captain.shanab',
    cadence: 'سلسلة يومية 5 م · حلقات سبت وتلات 6 م',
    readAt: '7:19 م · الجمعة 11 ديسمبر 2026',
    readShort: '7:19 م · 11 ديسمبر',
};

export const today = '2026-12-11';

export const dailySeries = {
    name: 'انت فين يا نجم',
    time: '5 م القاهرة',
    cadence: 'كل يوم',
    from: 9,               // first day of the run on the calendar
    publishedThrough: 11,  // آخر يوم نزلت فيه حلقة فعلاً (9 و10 و11 ديسمبر)
    note: 'شورتس قصيرة، لاعيب كان باين عليه يبقى نجم كبير ووصل لدوري غريب.',
};

export type Num = { label: string; value: string; note: string; series: number[] | null };

export const numbers: Num[] = [
    { label: 'مشتركين يوتيوب', value: '4', note: 'من صفحة القناة · 7:19 م', series: null },
    { label: 'مشاهدات أحدث فيديو', value: '219', note: 'شورت 11 ديسمبر · 7:19 م', series: null },
    { label: 'فيديوهات منشورة', value: '7', note: 'من صفحة القناة · 7:19 م', series: null },
    { label: 'متابعين تيك توك', value: '—', note: 'مش متوصل بعد', series: null },
];

export type PubVideo = {
    title: string;
    kind: 'حلقة' | 'شورت';
    duration: string;
    date: string;
    day: string;
    status: 'منشور' | 'مجدول' | 'مخطط';
    href?: string;
    thumb?: string;
    series?: boolean;
    note: string;
};

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

export const videos: PubVideo[] = [
    { title: 'رجع سانتوس.. وأنقذهم من الهبوط', kind: 'شورت', duration: '—', date: 'الجمعة 11 ديسمبر · 6 م', day: '2026-12-11', status: 'منشور', href: yt('Ebj3_2r0NuY'), thumb: thumb('Ebj3_2r0NuY'), note: 'شورت 03 من حلقة نيمار.' },
    { title: 'كان أحسن لاعب في إنجلترا.. فين دلوقتي؟ | أليكسيس سانشيز - انت فين يا نجم', kind: 'شورت', duration: '—', date: 'الجمعة 11 ديسمبر · 5 م', day: '2026-12-11', status: 'منشور', href: yt('RszLg3Ubq6Y'), thumb: thumb('RszLg3Ubq6Y'), series: true, note: 'الحلقة 03 من السلسلة اليومية.' },
    { title: 'الدقيقة 88.. الضربة اللي كسرت ظهر نيمار', kind: 'شورت', duration: '—', date: 'الخميس 10 ديسمبر · 6 م', day: '2026-12-10', status: 'منشور', href: yt('QaWX_tiSp1o'), thumb: thumb('QaWX_tiSp1o'), note: 'شورت 02 من حلقة نيمار.' },
    { title: 'قالوا عليه موهبة جيله.. فين دلوقتي؟ | بالوتيلي - انت فين يا نجم', kind: 'شورت', duration: '—', date: 'الخميس 10 ديسمبر · 5 م', day: '2026-12-10', status: 'منشور', href: yt('tFNvNNUD4h4'), thumb: thumb('tFNvNNUD4h4'), series: true, note: 'الحلقة 02 من السلسلة اليومية.' },
    { title: 'أغلى صفقة في التاريخ.. و105 جون', kind: 'شورت', duration: '—', date: 'الأربعاء 9 ديسمبر · 6 م', day: '2026-12-09', status: 'منشور', href: yt('4Y1jLA8C088'), thumb: thumb('4Y1jLA8C088'), note: 'شورت 01 من حلقة نيمار.' },
    { title: 'أغلى صفقة في تاريخ برشلونة.. فين دلوقتي؟ | كوتينيو - انت فين يا نجم', kind: 'شورت', duration: '—', date: 'الأربعاء 9 ديسمبر · 5 م', day: '2026-12-09', status: 'منشور', href: yt('w_Ks0UBslfs'), thumb: thumb('w_Ks0UBslfs'), series: true, note: 'الحلقة 01 من السلسلة اليومية.' },
    { title: 'كابتن شنب · قصة نيمار — من موجي داس كروزس لحد ماراكانا', kind: 'حلقة', duration: '—', date: 'الثلاثاء 8 ديسمبر · 6 م', day: '2026-12-08', status: 'منشور', href: yt('Wgy3Y0Gg8Wk'), thumb: thumb('Wgy3Y0Gg8Wk'), note: 'أول فيديو على القناة.' },
    { title: 'أدريانو — التليفون اللي رن', kind: 'حلقة', duration: '—', date: 'السبت 12 ديسمبر · 6 م', day: '2026-12-12', status: 'مجدول', series: true, note: 'مجدولة على يوتيوب.' },
    { title: 'قصة إنريكي', kind: 'حلقة', duration: '—', date: 'الثلاثاء 15 ديسمبر · 6 م', day: '2026-12-15', status: 'مجدول', note: 'مجدولة على يوتيوب.' },
    { title: 'موسى ديمبيليه', kind: 'حلقة', duration: '—', date: 'السبت 19 ديسمبر · 6 م', day: '2026-12-19', status: 'مجدول', series: true, note: 'مجدولة على يوتيوب.' },
    { title: 'ويلفريد زاها', kind: 'حلقة', duration: '—', date: 'الثلاثاء 22 ديسمبر · 6 م', day: '2026-12-22', status: 'مجدول', note: 'مجدولة على يوتيوب.' },
    { title: 'تراوتمان', kind: 'حلقة', duration: '—', date: 'السبت 26 ديسمبر · 6 م', day: '2026-12-26', status: 'مجدول', note: 'مجدولة على يوتيوب.' },
];

export const upcoming = [
    { day: '2026-12-12', label: 'حلقة السلسلة', title: 'أدريانو — التليفون اللي رن' },
    { day: '2026-12-15', label: 'حلقة', title: 'قصة إنريكي' },
    { day: '2026-12-19', label: 'حلقة السلسلة', title: 'موسى ديمبيليه' },
    { day: '2026-12-22', label: 'حلقة', title: 'ويلفريد زاها' },
    { day: '2026-12-26', label: 'حلقة', title: 'تراوتمان' },
];

export const week = [
    { day: 'الثلاثاء', date: '8', items: [{ label: 'نيمار', tone: 'ready' as const }] },
    { day: 'الأربعاء', date: '9', items: [{ label: 'كوتينيو', tone: 'ready' as const }, { label: 'شورت 01', tone: 'ready' as const }] },
    { day: 'الخميس', date: '10', items: [{ label: 'بالوتيلي', tone: 'ready' as const }, { label: 'شورت 02', tone: 'ready' as const }] },
    { day: 'الجمعة', date: '11', items: [{ label: 'سانشيز', tone: 'ready' as const }, { label: 'شورت 03', tone: 'ready' as const }] },
    { day: 'السبت', date: '12', items: [{ label: 'أدريانو', tone: 'live' as const }] },
    { day: 'الأحد', date: '13', items: [] },
    { day: 'الاثنين', date: '14', items: [] },
];

export const calendar: Record<number, { label: string; tone: 'live' | 'ready' }[]> = {
    8: [{ label: 'نيمار · 6 م', tone: 'ready' }],
    9: [{ label: 'كوتينيو · 5 م', tone: 'ready' }, { label: 'شورت 01 · 6 م', tone: 'ready' }],
    10: [{ label: 'بالوتيلي · 5 م', tone: 'ready' }, { label: 'شورت 02 · 6 م', tone: 'ready' }],
    11: [{ label: 'سانشيز · 5 م', tone: 'ready' }, { label: 'شورت 03 · 6 م', tone: 'ready' }],
    12: [{ label: 'أدريانو · 6 م', tone: 'live' }],
    15: [{ label: 'إنريكي · 6 م', tone: 'live' }],
    19: [{ label: 'ديمبيليه · 6 م', tone: 'live' }],
    22: [{ label: 'زاها · 6 م', tone: 'live' }],
    26: [{ label: 'تراوتمان · 6 م', tone: 'live' }],
};
