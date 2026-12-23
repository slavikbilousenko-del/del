let myList = [];

while (true) {
    let answer = prompt("Введите число или stop:");

    if (answer == "stop") {
        break;
    }

    answer = Number(answer);

    if (answer % 2 == 0) {
        answer = answer * -1;
    } else {
        answer = answer * 100 / 15;
    }

    myList.push(answer);
}

console.log("Результат:", myList);