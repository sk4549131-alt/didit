import { type RecordYear, EMPTY_DAY, DateKey, type DayEntry } from '@/app/types/record';
import { Dispatch, SetStateAction } from 'react';

type UpdateDayArgs = {
    setRecords : Dispatch<SetStateAction<RecordYear>>, 
    key : DateKey,
    update: (day: DayEntry) => Partial<DayEntry>, 
}

export function updateDay({setRecords, key, update} : UpdateDayArgs ) {
    const { y, m, d } = key;

    setRecords(prev => {
        const day = prev[y]?.[m]?.[d] ?? EMPTY_DAY; 

            return {
                ...prev,
                [y]: {
                    ...prev[y],
                    [m]: {
                        ...prev[y]?.[m],
                        [d]: {
                            ...day,
                            ...update(day)
                        }
                    }
                }
            }
    });
}