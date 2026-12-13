import { useEffect, useReducer, useState } from "react";
import { recordReducer } from '@/app/utils/recordUtils';
import { RecordYearSchema } from '@/app/types/record';

const STORAGE_KEY = 'items';
// 형식이 맞지 않는 저장값을 옮겨 두는 곳 (덮어써서 잃어버리지 않도록)
const BACKUP_KEY = 'items-backup';

export function useRecords() {
    const [loaded, setLoaded] = useState(false);
    const [records, dispatch] = useReducer(recordReducer, {});

    useEffect(() => {
        // localStorage에서 불러오기
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const result = RecordYearSchema.safeParse(parseJson(raw));

            if (result.success) {
                dispatch({ type: 'load', records: result.data });
            } else {
                // 아래 저장 effect가 빈 값으로 덮어쓰기 전에 원본을 백업
                localStorage.setItem(BACKUP_KEY, raw);
                console.warn(`저장된 기록 형식이 맞지 않아 '${BACKUP_KEY}'에 백업하고 새로 시작합니다`, result.error);
            }
        }

        setLoaded(true);
    }, []);

    useEffect(() => {
        // 불러오기가 끝난 뒤에만 저장 (처음 빈 값으로 덮어쓰지 않도록)
        if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    }, [records, loaded]);

    return { records, dispatch };
}

// JSON 문법이 깨져 있으면 null (zod 검증에서 실패 처리됨)
function parseJson(raw: string): unknown {
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
}
