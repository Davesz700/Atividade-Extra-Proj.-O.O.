import { Day } from "../AbstractDay.js";
import { Days } from "../Enums/DayEnum.js";
import { Priority} from "../Enums/PriorityEnum.js";
import type { DayStrategy } from "./interface/dayStrategy.js";

export class Saturday extends Day implements DayStrategy{

    constructor(priority: Priority = Priority.LOW, info: string = "")
    {
        super(info)
        this.name = Days.SATURDAY
        this.priority = priority
    
    }
    Task(): void{
        const project = this.info ?? "Projeto sem nome"
        console.log(`Continuar com o trabalho em progresso no projeto "${project}"`);
    }
}
