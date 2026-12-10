"use client"

import { createContext, useContext, type Dispatch } from "react";
import { useRecords } from "@/app/hook/useRecords";
import { type RecordYear } from "@/app/types/record";
import { type RecordAction } from "@/app/utils/recordUtils";

export type RecordsContextValue = {
    records: RecordYear;
    dispatch: Dispatch<RecordAction>;
};

const RecordsContext = createContext<RecordsContextValue | null>(null);

export function RecordsProvider({ children }: { children: React.ReactNode }) {
    const { records, dispatch } = useRecords();

    return (
        <RecordsContext value={{ records, dispatch }}>
            {children}
        </RecordsContext>
    )
}

export function useRecordsContext() {
    const value = useContext(RecordsContext);
    if (!value) throw new Error('RecordsProvider 안에서만 쓸 수 있어요');
    return value;
}