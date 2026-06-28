import { Day } from "../AbstractDay.js";
import { Days } from "../Enums/DayEnum.js";
import { Priority} from "../Enums/PriorityEnum.js";
import type { DayStrategy } from "./interface/dayStrategy.js";

export class Monday extends Day implements DayStrategy{

    constructor(priority: Priority = Priority.LOW, info: string = "")
    {
        super(info)
        this.name = Days.MONDAY
        this.priority = priority
    
    }
    Task(): void{
        const project = this.info ?? "Projeto sem nome"
        console.log(`Organize suas atividades com relação ao projeto "${project}"`);
    }
}