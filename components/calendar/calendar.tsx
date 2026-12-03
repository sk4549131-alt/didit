"use client"

import { useState, useMemo } from "react";
import { eachDayOfInterval, startOfMonth, endOfMonth, startOfWeek, endOfWeek } from 'date-fns';

const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
const levelClass = [
    'bg-white border border-dashed border-line text-muted',
    'bg-brand-soft/60 text-foreground',
    'bg-brand-soft text-foreground',
    'bg-[#b9d1bf] text-foreground',
    'bg-[#6f9c80] text-white',
    'bg-brand text-white',
];

export default function Calendar() {
    const [month, setMonth] = useState(new Date());
    
    const days = useMemo(() => eachDayOfInterval({
        start: startOfWeek(startOfMonth(month)),
        end: endOfWeek(endOfMonth(month)),
    }), [month]);

    return (
        <section className="rounded-[28px] border border-line bg-white p-8">
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-xl font-bold">2026년 11월</h2>
                    <p className="mt-2 text-[13px] text-muted">색이 진할수록 더 많은 일을 해냈어요.</p>
                </div>
                <div className="flex items-center gap-4 text-muted">
                    <button aria-label="이전 달" className="rounded-full p-2 hover:bg-side">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
                    </button>
                    <button aria-label="다음 달" className="rounded-full p-2 hover:bg-side">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
                    </button>
                </div>
            </div>

            <div className="mt-8 grid grid-cols-7 gap-3">
                {weekdays.map((w, i) => (
                    <div
                        key={w}
                        className={`pb-2 text-center text-[13px] font-medium ${i === 0 ? 'text-[#c0675c]' : 'text-muted'}`}
                    >
                        {w}
                    </div>
                ))}

                {/* {cells.map((day, i) => {
                    if (day === null) return <div key={`empty-${i}`} />;
                    const count = counts[day] ?? 0;
                    const selected = day === selectedDay;
                    return (
                        <button
                            key={day}
                            className={`flex aspect-[1.2/1] flex-col justify-between rounded-2xl p-3 text-left transition hover:brightness-95 ${levelClass[count]} ${
                                selected ? 'ring-2 ring-brand ring-offset-2' : ''
                            }`}
                        >
                            <span className="text-[13px] font-semibold">{day}</span>
                            {count > 0 && <span className="text-[12px] font-medium">{count}개 완료</span>}
                        </button>
                    );
                })} */}
            </div>

            <div className="mt-6 flex items-center justify-end gap-2 text-[12px] text-muted">
                <span>적게</span>
                {[1, 2, 3, 4, 5].map(l => (
                    <span key={l} className={`h-3 w-3 rounded-[4px] ${levelClass[l]}`} />
                ))}
                <span>많이</span>
            </div>

            {/* 선택한 날의 기록 */}
            <div className="mt-10 border-t border-line pt-8">
                <div className="flex items-end justify-between">
                    <div>
                        <p className="text-[12px] font-bold tracking-[0.18em] text-muted">DAY&apos;S RECORD</p>
                        <h3 className="mt-2 text-lg font-bold">11월 19일 목요일</h3>
                    </div>
                    <p className="text-[13px] text-muted">4개의 일을 해냈어요</p>
                </div>

                {/* <ul className="mt-5 grid max-h-[220px] grid-cols-1 gap-3 overflow-y-auto md:grid-cols-2">
                    {records.map(r => (
                        <li
                            key={r.title}
                            className="flex items-center gap-4 rounded-2xl border border-line bg-background px-5 py-4"
                        >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
                            </span>
                            <div className="min-w-0">
                                <p className="truncate text-[15px] font-medium">{r.title}</p>
                                <p className="mt-1 text-[12px] text-muted">{r.time} · {r.category}</p>
                            </div>
                        </li>
                    ))}
                </ul> */}
            </div>
        </section>
    )
}