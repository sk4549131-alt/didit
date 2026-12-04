import { useEffect, useReducer, useState } from "react";
import { recordReducer } from '@/app/utils/recordUtils';

export function useRecords() {
    const [loaded, setLoaded] = useState(false);
    const [records, dispatch] = useReducer(recordReducer, {});

    useEffect(() => {
        // localStorage에서 불러오기
        const raw = localStorage.getItem('items');
        if (raw) dispatch({ type: 'load', records: JSON.parse(raw) });
        setLoaded(true);
    }, []);

    useEffect(() => {
        // 불러오기가 끝난 뒤에만 저장 (처음 빈 값으로 덮어쓰지 않도록)
        if (loaded) localStorage.setItem('items', JSON.stringify(records));
    }, [records, loaded]);

    return { records, dispatch };
}
