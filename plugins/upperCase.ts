import type { Plugin } from "../types.ts";

export const upperCasePlugin:Plugin = {
    name :"upperCase",
    execute(content:string):string{
        return content.toUpperCase();
    }
    
}