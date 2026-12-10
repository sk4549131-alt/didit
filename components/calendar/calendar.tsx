"use client"

import { useState, useMemo } from "react";
import { eachDayOfInterval, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { useRecordsContext } from "@/app/hook/recordsContext";
import { type RecordYear } from "@/app/types/record";
import { getDay } from '@/app/utils/recordUtils';
import { toDateKey, toDateParam, dateFormat } from '@/app/utils/date';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const LEVEL_CLASS = [
    'bg-white border border-dashed border-line text-muted',
    'bg-brand-soft/60 text-foreground',
    'bg-brand-soft text-foreground',
    'bg-[#b9d1bf] text-foreground',
    'bg-[#6f9c80] text-white',
    'bg-brand text-white',
];
// 이전·다음 달 날짜 칸 색
const OUTSIDE_CLASS = 'bg-side text-muted opacity-50';
// 달력 칸에 보여줄 제목 최대 개수
const MAX_TITLES = 2;

type DayRecordProps = {
    records: RecordYear;
    selectedDate: Date | null;
};

// 선택한 날의 기록 목록
function DayRecord({ records, selectedDate }: DayRecordProps) {
    if (!selectedDate) return null;

    const items = getDay(records, toDateKey(selectedDate)).items;

    return (
        <div className="mt-10 border-t border-line pt-8">
            <div className="flex items-end justify-between">
                <div>
                    <p className="text-[12px] font-bold tracking-[0.18em] text-muted">DAY&apos;S RECORD</p>
                    <h3 className="mt-2 text-lg font-bold">{dateFormat(selectedDate, 'M월 d일 EEEE')}</h3>
                </div>
                <p className="text-[13px] text-muted">{items.length}개의 일을 해냈어요</p>
            </div>

            <ul className="mt-5 grid max-h-[220px] grid-cols-1 gap-3 overflow-y-auto md:grid-cols-2">
                {items.map(item => (
                    <li
                        key={item.id}
                        className="flex items-center gap-4 rounded-2xl border border-line bg-background px-5 py-4"
                    >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                        </span>
                        <div className="min-w-0">
                            <p className="truncate text-[15px] font-medium">{item.title}</p>
                            <p className="mt-1 text-[12px] text-muted">{item.time} · {item.category}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Calendar() {
    const { records } = useRecordsContext();
    // 보고 있는 달
    const [month, setMonth] = useState(new Date());
    // 클릭해서 선택한 날
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    // 달력 칸: 첫 주 일요일 ~ 마지막 주 토요일 (앞뒤 달 날짜 포함)
    const days = useMemo(() => eachDayOfInterval({
        start: startOfWeek(startOfMonth(month)),
        end: endOfWeek(endOfMonth(month)),
    }), [month]);

    return (
        <section className="rounded-[28px] border border-line bg-white p-8">
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-xl font-bold">{dateFormat(month, 'yyyy년 M월')}</h2>
                    <p className="mt-2 text-[13px] text-muted">색이 진할수록 더 많은 일을 해냈어요.</p>
                </div>
                <div className="flex items-center gap-4 text-muted">
                    <button aria-label="이전 달" className="rounded-full p-2 hover:bg-side" onClick={() => setMonth(subMonths(month, 1))}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
                    </button>
                    <button aria-label="다음 달" className="rounded-full p-2 hover:bg-side" onClick={() => setMonth(addMonths(month, 1))}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-7 gap-3">
                {WEEKDAYS.map((weekday, i) => (
                    <div
                        key={weekday}
                        className={`pb-2 text-center text-[13px] font-medium ${i === 0 ? 'text-[#c0675c]' : 'text-muted'}`}
                    >
                        {weekday}
                    </div>
                ))}

                {days.map(day => {
                    const items = getDay(records, toDateKey(day)).items;
                    const count = items.length;
                    // 색 단계는 LEVEL_CLASS 마지막 칸까지만
                    const level = Math.min(count, LEVEL_CLASS.length - 1);
                    const colorClass = isSameMonth(day, month) ? LEVEL_CLASS[level] : OUTSIDE_CLASS;
                    const selected = selectedDate !== null && isSameDay(day, selectedDate);

                    return (
                        <button
                            key={toDateParam(day)}
                            onClick={() => setSelectedDate(day)}
                            className={`flex aspect-[1.2/1] min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-3 text-left transition hover:brightness-95 ${colorClass} ${
                                selected ? 'ring-2 ring-brand ring-offset-2' : ''
                            }`}
                        >
                            {/* 날짜 숫자 */}
                            <span className="text-[13px] font-semibold">{day.getDate()}</span>

                            {/* 제목은 MAX_TITLES개까지만 (전체 개수는 아래 'N개 완료'로 표시) */}
                            <div className="flex min-h-0 min-w-0 flex-1 flex-col justify-center gap-0.5 overflow-hidden">
                                {items.slice(0, MAX_TITLES).map(item => (
                                    <span key={item.id} className="truncate text-[12px]">{item.title}</span>
                                ))}
                            </div>

                            {count > 0 && <span className="text-[12px] font-medium">{count}개 완료</span>}
                        </button>
                    );
                })}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2 text-[12px] text-muted">
                <span>적게</span>
                {LEVEL_CLASS.slice(1).map(className => (
                    <span key={className} className={`h-3 w-3 rounded-[4px] ${className}`} />
                ))}
                <span>많이</span>
            </div>

            <DayRecord records={records} selectedDate={selectedDate} />
        </section>
    );
}
