import { Day } from "../AbstractDay.js";
import { Days } from "../Enums/DayEnum.js";
import { Priority} from "../Enums/PriorityEnum.js";
import type { DayStrategy } from "./interface/dayStrategy.js";

export class Sunday extends Day implements DayStrategy{

    constructor(priority: Priority = Priority.LOW, info: string = "")
    {
        super(info)
        this.name = Days.SUNDAY
        this.priority = priority
    
    }
    Task(): void{
        const project = this.info ?? "Projeto sem nome"
        console.log(`Planejar as atividades para a próxima semana do projeto "${project}"`);
    }
}
