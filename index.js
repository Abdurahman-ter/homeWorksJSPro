import { Task } from "./task.js";
import { User } from "./user.js";

const task1 = new Task("Не дышать 59 минут");
const electric = new User(task1)

electric.do()
