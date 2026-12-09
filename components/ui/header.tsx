import Link from 'next/link';
import { dateFormat, subDate, addDate, atToday, toDateParam } from "@/app/utils/date";

type Props = {
    date: Date,
}

export default function Header({ date } : Props) {
    // 이동할 주소를 미리 계산
    const prevHref = `/?date=${toDateParam(subDate(date))}`;
    const nextHref = `/?date=${toDateParam(addDate(date))}`;

    return (
        <header className="flex h-[82px] items-center justify-end gap-8 border-b border-line px-14">
            <div className="flex items-center gap-5 text-[15px] font-medium">
                <Link href={prevHref} aria-label="이전 날짜" className="text-muted">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
                </Link>
                <span className="flex items-center gap-2.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
                    { dateFormat(date, 'MM월 dd일 (EEE)') }
                </span>
                {
                    !atToday(date) && (
                        <Link href={nextHref} aria-label="다음 날짜" className="text-muted">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
                        </Link>
                    )
                }
                <Link href="/">Today</Link>
            </div>
        </header>
    )
}
