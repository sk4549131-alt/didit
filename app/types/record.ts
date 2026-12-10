import { z } from 'zod'
// 기분
const MOOD_IDS = ['proud', 'calm', 'sad', 'angry'] as const;
const MoodSchema = z.enum(MOOD_IDS);
export type MoodId = z.infer<typeof MoodSchema>;

export const MOODS: { id: MoodId; label: string }[] = [
    { id: 'proud', label: '뿌듯해요' },
    { id: 'calm',  label: '평온해요' },
    { id: 'sad',   label: '아쉬워요' },
    { id: 'angry', label: '화가나요' },
];

const RecordSchema = z.object({
    id: z.string(),
    title: z.string(),
    time: z.string(),
    category: z.string(),
});

const DayEntrySchema = z.object({
    items: z.array(RecordSchema),
    note: z.string(),
    mood: MoodSchema.nullable(),
});

const RecordDaySchema   = z.record(z.string(), DayEntrySchema);
const RecordMonthSchema = z.record(z.string(), RecordDaySchema);
export const RecordYearSchema = z.record(z.string(), RecordMonthSchema);

export type DayEntry = z.infer<typeof DayEntrySchema>;
export type RecordType = z.infer<typeof RecordSchema>;
export type RecordMonth  = z.infer<typeof RecordMonthSchema>;
export type RecordYear  = z.infer<typeof RecordYearSchema>;
export type DateKey = { y: string; m: string; d: string };
export const EMPTY_DAY: DayEntry = { items: [], note: '', mood: null };