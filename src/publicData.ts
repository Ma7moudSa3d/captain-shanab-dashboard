/* Public-facing data for the channel site.
   Numbers carry the exact time they were read. Nothing here is inferred. */

export const meta = {
    channel: 'كابتن شنب',
    handle: '@captain.shanab',
    tagline: 'قصص كورة متحركة · سلسلة كل يوم 4 م · حلقة كل سبت وتلات 6 م',
    youtube: 'https://www.youtube.com/@captain.shanab',
    tiktok: 'https://www.tiktok.com/@captain.shanab',
    cadence: 'كل يوم 4 م · سبت وتلات 6 م',
    readAt: '4:03 ص · الأربعاء 9 ديسمبر 2026',
    readShort: '4:03 ص · 9 ديسمبر',
    refresh: '15 دقيقة',
};

export const today = '2026-12-09';

export const dailySeries = {
    name: 'انت فين يا نجم',
    time: '4 م القاهرة',
    cadence: 'كل يوم',
    from: 9, // first day shown on the calendar
    note: 'شورتس قصيرة، لاعيب كان باين عليه يبقى نجم كبير ووصل لدوري غريب.',
};

export type Num = { label: string; value: string; note: string; series: number[] | null };

export const numbers: Num[] = [
    { label: 'مشتركين يوتيوب', value: '2', note: 'من صفحة القناة · 4:03 ص', series: null },
    { label: 'مشاهدات', value: '46', note: 'فيديو نيمار · 4:04 ص', series: null },
    { label: 'فيديوهات منشورة', value: '1', note: 'قصة نيمار', series: null },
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

export const videos: PubVideo[] = [
    { title: 'قصة نيمار — من موجي داس كروزس لحد ماراكانا', kind: 'حلقة', duration: '12:47', date: 'الثلاثاء 8 ديسمبر · 6 م', day: '2026-12-08', status: 'منشور', href: 'https://www.youtube.com/watch?v=Wgy3Y0Gg8Wk', thumb: 'https://i.ytimg.com/vi/Wgy3Y0Gg8Wk/maxresdefault.jpg', note: 'أول فيديو على القناة. 46 مشاهدة لحد 4:04 ص.' },
    { title: 'أغلى صفقة في التاريخ.. و105 جون', kind: 'شورت', duration: '0:13', date: 'الأربعاء 9 ديسمبر · 6 م', day: '2026-12-09', status: 'مجدول', note: 'من حلقة نيمار.' },
    { title: 'الدقيقة 88.. الضربة اللي كسرت ظهر نيمار', kind: 'شورت', duration: '0:27', date: 'الخميس 10 ديسمبر · 6 م', day: '2026-12-10', status: 'مجدول', note: 'من حلقة نيمار.' },
    { title: 'رجع سانتوس.. وأنقذهم من الهبوط', kind: 'شورت', duration: '0:31', date: 'الجمعة 11 ديسمبر · 6 م', day: '2026-12-11', status: 'مجدول', note: 'من حلقة نيمار.' },
    { title: 'أدريانو — التليفون اللي رن', kind: 'حلقة', duration: '15:08', date: 'السبت 12 ديسمبر · 6 م', day: '2026-12-12', status: 'مخطط', series: true, note: 'حلقة السلسلة «هو فيه توقف دولي هنا ولا ايه؟».' },
    { title: 'قصة إنريكي', kind: 'حلقة', duration: '—', date: 'الثلاثاء 15 ديسمبر · 6 م', day: '2026-12-15', status: 'مخطط', note: 'الحلقة التانية في الشهر.' },
    { title: 'موسى ديمبيليه', kind: 'حلقة', duration: '12:47', date: 'السبت 19 ديسمبر · 6 م', day: '2026-12-19', status: 'مجدول', series: true, note: 'حلقة السلسلة «هو فيه توقف دولي هنا ولا ايه؟».' },
    { title: 'ويلفريد زاها', kind: 'حلقة', duration: '—', date: 'الثلاثاء 22 ديسمبر · 6 م', day: '2026-12-22', status: 'مخطط', note: 'الحلقة الرابعة في الشهر.' },
    { title: 'تراوتمان', kind: 'حلقة', duration: '14:40', date: 'السبت 26 ديسمبر · 6 م', day: '2026-12-26', status: 'مخطط', note: 'آخر حلقة في ديسمبر.' },
];

export const upcoming = [
    { day: '2026-12-09', label: 'شورت نيمار', title: 'أغلى صفقة في التاريخ.. و105 جون' },
    { day: '2026-12-10', label: 'شورت نيمار', title: 'الدقيقة 88.. الضربة اللي كسرت ظهر نيمار' },
    { day: '2026-12-11', label: 'شورت نيمار', title: 'رجع سانتوس.. وأنقذهم من الهبوط' },
    { day: '2026-12-12', label: 'حلقة السلسلة', title: 'أدريانو — التليفون اللي رن' },
    { day: '2026-12-15', label: 'حلقة', title: 'قصة إنريكي' },
    { day: '2026-12-19', label: 'حلقة السلسلة', title: 'موسى ديمبيليه' },
    { day: '2026-12-22', label: 'حلقة', title: 'ويلفريد زاها' },
    { day: '2026-12-26', label: 'حلقة', title: 'تراوتمان' },
];

export const week = [
    { day: 'الثلاثاء', date: '8', items: [{ label: 'نيمار', tone: 'live' as const }] },
    { day: 'الأربعاء', date: '9', items: [{ label: 'شورت', tone: 'live' as const }] },
    { day: 'الخميس', date: '10', items: [{ label: 'شورت', tone: 'live' as const }] },
    { day: 'الجمعة', date: '11', items: [{ label: 'شورت', tone: 'live' as const }] },
    { day: 'السبت', date: '12', items: [{ label: 'أدريانو', tone: 'live' as const }] },
    { day: 'الأحد', date: '13', items: [] },
    { day: 'الاثنين', date: '14', items: [] },
];

export const calendar: Record<number, { label: string; tone: 'live' | 'ready' }[]> = {
    8: [{ label: 'نيمار · 6 م', tone: 'ready' }],
    9: [{ label: 'شورت · 6 م', tone: 'live' }],
    10: [{ label: 'شورت · 6 م', tone: 'live' }],
    11: [{ label: 'شورت · 6 م', tone: 'live' }],
    12: [{ label: 'أدريانو · 6 م', tone: 'live' }],
    15: [{ label: 'إنريكي · 6 م', tone: 'live' }],
    19: [{ label: 'ديمبيليه · 6 م', tone: 'live' }],
    22: [{ label: 'زاها · 6 م', tone: 'live' }],
    26: [{ label: 'تراوتمان · 6 م', tone: 'live' }],
};
