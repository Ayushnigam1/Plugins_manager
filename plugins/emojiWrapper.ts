import type { Plugin } from "../types.ts";


export const emojiWrapperPlugin: Plugin = {
    name: "emojiWrapper",
    execute(content: string): string {
        return `😊 ${content} 😊`;
    }
}