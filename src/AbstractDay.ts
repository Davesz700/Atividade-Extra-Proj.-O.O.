export abstract class Day
{
    protected name?: string
    protected priority?: string
    protected info?: string

    constructor(info: string = "")
    {
        this.info = info
    }

    public getDay():string | undefined
    {
        return this.name
    }

    public setInfo(info: string): void
    {
        this.info = info
    }

    public getInfo(): string | undefined
    {
        return this.info
    }
}

