import type { Plugin } from "../types.ts";


export const WordCounterPlugin: Plugin = {
    name: "wordCounter",
    execute(content: string): string {
        const wordCount = content.split(/\s+/).filter(word => word.length > 0).length;
        return `${content} (Word Count: ${wordCount})`;
    }
}