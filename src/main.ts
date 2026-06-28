import type { DayStrategy } from "./strategy/interface/dayStrategy.js";
import { Monday } from "./strategy/moondayStrategy.js";
import { Thursday } from "./strategy/thursdayStrategy.js";
import { Tuesday } from "./strategy/tuesdayStrategy.js";
import { Wednesday } from "./strategy/wednesdayStrategy.js";
import { Friday } from "./strategy/fridayStrategy.js";
import { Saturday } from "./strategy/saturdayStrategy.js";
import { Sunday } from "./strategy/sundayStrategy.js";
import { Days } from "./Enums/DayEnum.js";
import { Priority } from "./Enums/PriorityEnum.js";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { createInterface } from "readline/promises";
import { stdin as input, stdout as output } from "process";

const rl = createInterface({ input, output });
const WeekPlan = new Map<string, DayStrategy | undefined>();

WeekPlan.set(Days.MONDAY, undefined);
WeekPlan.set(Days.TUESDAY, undefined);
WeekPlan.set(Days.WEDNESDAY, undefined);
WeekPlan.set(Days.THURSDAY, undefined);
WeekPlan.set(Days.FRIDAY, undefined);
WeekPlan.set(Days.SATURDAY, undefined);
WeekPlan.set(Days.SUNDAY, undefined);

function executeDayTask(day: string): void
{
    const dayStrategy = WeekPlan.get(day);
    console.log(`Dia: ${day}`);
    console.log(`Tarefa:`);
    if (dayStrategy) {
        dayStrategy.Task();
    } else {
        console.log(`Nenhuma tarefa definida para ${day}.`);
    }
}

async function setDayTask(): Promise<void>
{
    const day = parseInt(await rl.question("Digite o número do dia da semana (segunda = 1, domingo = 7):") || "1");
    const project = (await rl.question("Digite o nome do projeto:")) || "Projeto sem nome";
    const priorityInput = parseInt((await rl.question("Digite a prioridade (3=LOW, 2=MEDIUM, 1=HIGH):")) || "3");
    if(day < 1 || day > 7)
    {
        console.log(`Número de dia inválido: ${day}`);
        return;
    }
    if(priorityInput < 1 || priorityInput > 3)
    {
        console.log(`Prioridade inválida: ${priorityInput}`);
        return;
    }
    let priority: Priority;
    switch (priorityInput) {
        case 1:
            priority = Priority.HIGH;
            break;
        case 2:
            priority = Priority.MEDIUM;
            break;
        case 3:
            priority = Priority.LOW;
            break;
        default:
            console.log(`Prioridade inválida: ${priorityInput}`);
            return;
    }

    switch (day) {
        case 1:
            WeekPlan.set(Days.MONDAY, new Monday(priority, project));
            break;
        case 2:
            WeekPlan.set(Days.TUESDAY, new Tuesday(priority, project));
            break;
        case 3:
            WeekPlan.set(Days.WEDNESDAY, new Wednesday(priority, project));
            break;
        case 4:
            WeekPlan.set(Days.THURSDAY, new Thursday(priority, project));
            break;
        case 5:
            WeekPlan.set(Days.FRIDAY, new Friday(priority, project));
            break;
        case 6:
            WeekPlan.set(Days.SATURDAY, new Saturday(priority, project));
            break;
        case 7:
            WeekPlan.set(Days.SUNDAY, new Sunday(priority, project));
            break;
        default:
            console.log(`Dia inválido: ${day}`);
            break;
    }
}

async function consultDay(): Promise<void>
{
    const day = parseInt(await rl.question("Digite o número do dia da semana (segunda = 1, domingo = 7):") || "1");
    if(day < 1 || day > 7)
    {
        console.log(`Número de dia inválido: ${day}`);
        return;
    }
    switch (day) {
        case 1:
            executeDayTask(Days.MONDAY);
            break;
        case 2:
            executeDayTask(Days.TUESDAY);
            break;
        case 3:
            executeDayTask(Days.WEDNESDAY);
            break;
        case 4:
            executeDayTask(Days.THURSDAY);
            break;
        case 5:
            executeDayTask(Days.FRIDAY);
            break;
        case 6:
            executeDayTask(Days.SATURDAY);
            break;
        case 7:
            executeDayTask(Days.SUNDAY);
            break;
        default:
            console.log(`Dia inválido: ${day}`);
            break;
    }
}

async function main(): Promise<void> {
    console.log("Olá usuário! Bem-vindo ao Planejador de Tarefas da Semana!");

    console.log("Para hoje:");
    const hoje  = new Date();
    const diaSemana = format(hoje, 'EEEE', { locale: ptBR });
    executeDayTask(diaSemana);

    let continuar = true;
    while(continuar)
    {
        const opcao = parseInt((await rl.question("Digite 1 para definir uma tarefa, 2 para consultar uma tarefa, 0 para sair:")) || "0");
        switch (opcao) {
            case 1:
                await setDayTask();
                break;
            case 2:
                await consultDay();
                break;
            case 0:
                continuar = false;
                console.log("Saindo do Planejador de Tarefas da Semana. Até logo!");
                break;
            default:
                console.log(`Opção inválida: ${opcao}`);
                break;
        }
    }

    await rl.close();
}

main();