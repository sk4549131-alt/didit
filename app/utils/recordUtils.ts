import { type RecordYear, type DateKey, type DayEntry, type RecordType, type MoodId, EMPTY_DAY, RecordMonth } from '@/app/types/record';

export type RecordAction =
    | { type: 'load';       records: RecordYear }
    | { type: 'addItem';    key: DateKey; item: RecordType }
    | { type: 'removeItem'; key: DateKey; id: string }
    | { type: 'setNote';    key: DateKey; note: string }
    | { type: 'setMood';    key: DateKey; mood: MoodId };
// 그날 데이터 꺼내기 (없으면 기본값)
export function getDay(records: RecordYear, { y, m, d }: DateKey): DayEntry {
    return records[y]?.[m]?.[d] ?? EMPTY_DAY;
}

// 그날 데이터 중 patch에 있는 필드만 바꾼 새 records 반환
function changeDay(records: RecordYear, key: DateKey, patch: Partial<DayEntry>): RecordYear {
    const { y, m, d } = key;

    return {
        ...records,
        [y]: {
            ...records[y],
            [m]: {
                ...records[y]?.[m],
                [d]: {
                    ...getDay(records, key),
                    ...patch,
                },
            },
        },
    };
}

export function recordReducer(records: RecordYear, action: RecordAction): RecordYear {
    switch (action.type) {
        case 'load':
            return action.records;

        case 'addItem': {
            const day = getDay(records, action.key);
            return changeDay(records, action.key, { items: [...day.items, action.item] });
        }

        case 'removeItem': {
            const day = getDay(records, action.key);
            return changeDay(records, action.key, { items: day.items.filter(item => item.id !== action.id) });
        }

        case 'setNote':
            return changeDay(records, action.key, { note: action.note });

        case 'setMood': {
            // 같은 기분을 다시 누르면 선택 해제
            const day = getDay(records, action.key);
            return changeDay(records, action.key, { mood: day.mood === action.mood ? null : action.mood });
        }

        default: {
            // 액션을 추가하고 case를 빼먹으면 여기서 타입 에러
            const unhandled: never = action;
            return unhandled;
        }
    }
}
