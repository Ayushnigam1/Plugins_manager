import type{ Plugin } from "./types.ts";

export class PluginManager{
    plugins:Plugin[]=[]
    
    registerPlugin(plugin:Plugin){
        if (!plugin.name) throw new Error("Plugin must have a name");
        this.plugins.push(plugin);
        console.log(`Plugin registered: ${plugin.name} \n`);

    }

    executePlugins(context:string):string{
        let result = context;
        for(const plugin of this.plugins){
            result = plugin.execute(result);
        }
        return result;
    }


}