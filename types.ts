export interface Plugin{
    name:string,
    execute:(content:string)=>string
}
export interface Context{
    content:string,
}
