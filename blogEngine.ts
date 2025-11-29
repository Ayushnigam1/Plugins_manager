import { PluginManager } from "./pluginManager.ts";
import type { Context, Plugin } from "./types.ts";

export class BlogEngine{
    pluginManager:PluginManager
    constructor(){
        this.pluginManager = new PluginManager();
    }
    publish(content:string):string{
        console.log("Executing with plugins...\n")
        const processedResult = this.pluginManager.executePlugins(content)
        return processedResult;
    }

    addPlugin(plugin:Plugin){
        this.pluginManager.registerPlugin(plugin);
        return this;
    }

}