import DOMPurify from "dompurify";

export function clean(html: string): string {
    return DOMPurify.sanitize(html);
}

export function htmlToText(html: string): string {
    return new DOMParser().parseFromString(html, "text/html").documentElement.textContent ?? "";
}