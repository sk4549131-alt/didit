import { format, subDays, addDays, isToday, isFuture, parse, isValid } from 'date-fns';
import { type DateKey } from '@/app/types/record';
import { ko } from 'date-fns/locale';

type DateParts = {
    year: number;
    month: number;
    day: number;
    weekday: string;
};

export function toDateKey(date: Date): DateKey {
    return {
        y: format(date, 'yyyy'),
        m: format(date, 'MM'),
        d: format(date, 'dd'),
    };
}

// Date 분리
function dateParts(date: Date) : DateParts{
    return {
        year: Number(format(date, 'yyyy')),
        month: Number(format(date, 'M')),
        day: Number(format(date, 'd')),
        weekday: format(date, 'EEE'),   
    }
}

// Date 포멧 설정
function dateFormat(date = new Date(), formatDate = 'yyyyMMdd') : string{
    return format(date, formatDate, { locale: ko });
}

function subDate(date = new Date()) : Date {
    return subDays(date, 1);
}

function addDate(date = new Date()) : Date {
    return addDays(date, 1);
}

function atToday(date: Date) : boolean {
    return isToday(date);
}

// URL용 날짜 문자열 (2026-12-05)
function toDateParam(date: Date) : string {
    return format(date, 'yyyy-MM-dd');
}

// URL의 ?date= 값을 Date로 (없거나 이상하거나 미래 날짜면 오늘)
function parseDateParam(value: string | string[] | undefined) : Date {
    if (typeof value !== 'string') return new Date();
    const date = parse(value, 'yyyy-MM-dd', new Date());
    return isValid(date) && !isFuture(date) ? date : new Date();
}

export {
    toDateParam,
    parseDateParam,
    dateParts,
    dateFormat,
    subDate,
    addDate,
    atToday,
    type DateParts,
}