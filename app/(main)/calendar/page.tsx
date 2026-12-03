import Calendar from "@/components/calendar/calendar";

const stats = [
    { label: '이번 달 완료', value: '48개', desc: '지난달보다 12개 더 했어요', dot: 'bg-brand' },
    { label: '꾸준히 기록', value: '8일', desc: '연속으로 기록하고 있어요', dot: 'bg-[#c9a24a]' },
    { label: '가장 많은 분야', value: '업무', desc: '전체 기록의 38%에요', dot: 'bg-brand' },
];

export default function Page() {

    return (
        <>
        <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-8 px-14 pb-16 pt-14">
            <section>
                <p className="text-[12px] font-bold tracking-[0.18em] text-muted">MONTHLY VIEW</p>
                <h1 className="mt-3 text-[32px] font-bold">한눈에 보는 나의 성취</h1>
                <p className="mt-3 text-[14px] text-muted">매일의 작은 완료가 만든 흐름을 확인해 보세요.</p>
            </section>

            {/* 요약 카드 */}
            <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {stats.map(s => (
                    <div key={s.label} className="relative rounded-[24px] border border-line bg-white p-6">
                        <span className={`absolute right-5 top-5 h-2 w-2 rounded-full ${s.dot}`} />
                        <p className="text-[13px] text-muted">{s.label}</p>
                        <p className="mt-3 text-[30px] font-bold leading-none">{s.value}</p>
                        <p className="mt-3 text-[12px] text-muted">{s.desc}</p>
                    </div>
                ))}
            </section>

            {/* 달력 */}
            <Calendar></Calendar>
        </div>
        </>
    )
}
