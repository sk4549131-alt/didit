export const MOODS = [
    { id: 'proud', label: '뿌듯해요' },
    { id: 'calm',  label: '평온해요' },
    { id: 'sad',   label: '아쉬워요' },
    { id: 'angry', label: '화가나요' },
] as const;


export type RecordType = {
    id: string
    title: string
    time: string
    category: string
}

export type DayEntry = {
    items: RecordType[]
    note: string
    mood: MoodId | null
}

export type MoodId = typeof MOODS[number]['id']; 
export type DateKey = {
    y: string,
    m: string,
    d: string,
};
export type RecordDay = Record<string, DayEntry>;
export type RecordMonth = Record<string, RecordDay>;
export type RecordYear = Record<string, RecordMonth>;

export const EMPTY_DAY: DayEntry = { items: [], note: '', mood: null };