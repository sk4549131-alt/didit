"use client"

import { useState } from 'react';
import { useRecordsContext } from "@/app/hook/recordsContext";
import Calendar from "@/components/calendar/calendar";
import { type RecordYear } from "@/app/types/record";
import { toDateKey } from '@/app/utils/date';

type StatCard = {
    label: string,
    value: string,
    dot: string
}

// 보고 있는 달의 요약 카드 값 계산
function getMonthStats(records: RecordYear, month: Date): StatCard[] {
    const { y, m } = toDateKey(month);
    // 처음 렌더링(불러오기 전)이나 기록 없는 달은 빈 객체
    const monthRecords = records[y]?.[m] ?? {};
    let completedCount = 0;

    for (const dayKey in monthRecords) {
        completedCount += monthRecords[dayKey].items.length;
    }

    return [
        { label: '이번 달 완료', value: `${completedCount}개`, dot: 'bg-brand' },
    ];
}

export default function Page() {
    const { records } = useRecordsContext();
    // 보고 있는 달
    const [month, setMonth] = useState(new Date());
    const stats = getMonthStats(records, month);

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
                {stats.map(stat => (
                    <div key={stat.label} className="relative rounded-[24px] border border-line bg-white p-6">
                        <span className={`absolute right-5 top-5 h-2 w-2 rounded-full ${stat.dot}`} />
                        <p className="text-[13px] text-muted">{stat.label}</p>
                        <p className="mt-3 text-[30px] font-bold leading-none">{stat.value}</p>
                    </div>
                ))}
            </section>

            {/* 달력 */}
            <Calendar records={records} month={month} setMonth={setMonth} />
        </div>
        </>
    )
}
