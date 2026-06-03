class Task {
  constructor(task) {
    this.task = task;
  }

  run() {
    console.log(this.task);
  }
}

class User {
  constructor(task) {
    this.task = task;
  }

  run() {
    console.log(this.task);
  }
}

const task1 = new Task("Не дышать 59 минут");
const electric = new User(task1);

electric.do();
