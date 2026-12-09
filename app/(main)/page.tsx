"use client"

import { use } from "react";
import { atToday, parseDateParam } from "@/app/utils/date"
// Components
import RecordForm from "@/components/record/record-form";
import Header from "@/components/ui/header";
// hook
import { useRecordsContext } from '@/app/hook/recordsContext'
// type
import { MoodId, MOODS, type DateKey, EMPTY_DAY } from '@/app/types/record';
import { dateFormat } from "@/app/utils/date";

type Props = {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default function Page({ searchParams }: Props) {
    // URL의 ?date= 에서 날짜 계산 (없으면 오늘)
    const date = parseDateParam(use(searchParams).date);
    const { records, dispatch } = useRecordsContext();
    
    const key: DateKey = {
        y: dateFormat(date, 'yyyy'),
        m: dateFormat(date, 'MM'),
        d: dateFormat(date, 'dd'),
    };
    const dayEntry = records[key.y]?.[key.m]?.[key.d] ?? EMPTY_DAY;

    function changeNote(e: React.ChangeEvent<HTMLTextAreaElement>) {
        dispatch({ type: 'setNote', key, note: e.target.value });
    }

    function changeMood(id: MoodId) {
        dispatch({ type: 'setMood', key, mood: id });
    }

    return (
        <>
        { /* 헤더 */}
        <Header date={date} />

        <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-10 px-14 pb-16 pt-14">
            { /* 사용자 입력 */}
            <RecordForm dateKey={key} isPast={!atToday(date)} records={records} dispatch={dispatch} />

            <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-[28px] border border-brand/10 bg-brand-soft/70 p-8">
                    <p className="text-[13px] font-bold tracking-[0.18em] text-brand">TODAY&apos;S NOTE</p>
                    <h3 className="mt-4 text-xl font-bold">오늘의 나에게 한마디</h3>
                    <textarea
                        value={dayEntry.note}
                        onChange={changeNote}
                        placeholder="오늘 가장 기억하고 싶은 순간을 남겨보세요."
                        className="mt-5 h-[120px] w-full resize-none rounded-2xl bg-white/80 p-5 text-[15px] outline-none placeholder:text-muted/70"
                    />
                </div>
                <div className="rounded-[28px] border border-[#e9dfc4] bg-sand p-8">
                    <p className="text-[13px] font-bold tracking-[0.18em] text-[#8a7a45]">MOOD</p>
                    <h3 className="mt-4 text-xl font-bold">지금 기분은 어떤가요?</h3>
                    <div className="mt-5 flex flex-wrap gap-3">
                        {MOODS.map(({id, label}) => (
                            <button
                                onClick={() => changeMood(id)}
                                key={id}
                                className={`rounded-full px-5 py-3 text-[15px] ${
                                    dayEntry.mood === id ? 'bg-brand font-medium text-white' : 'bg-white/80 hover:bg-white'
                                }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>
        </div>
        </>
    )
}
