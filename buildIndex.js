import { Task } from "./buildTask.js";
import { User } from "./buildUser.js";

const task1 = new Task("Не дышать 59 минут");
const electric = new User(task1)

electric.do()