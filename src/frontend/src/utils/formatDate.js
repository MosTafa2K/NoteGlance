import { format, parseISO } from "date-fns";

export function formatDateTime(isoString) {
    try {
        const date = parseISO(isoString);
        return format(date, "yyyy-MM-dd HH:mm");
    } catch (err) {
        return isoString;
    }
}
