// ЗАДАНИЕ 1 //
const regExp = /^[0-9]+$/;

const containsOnlyDigits = (str) => {
    return regExp.test(str);
}

console.log(containsOnlyDigits("12345")); 
console.log(containsOnlyDigits("12a45")); 

// ЗАДАНИЕ 2 //
let messageCount = 0;
const intervalId = setInterval(() => {
    console.log("Прошла секунда");
    messageCount++;

    if (messageCount >=60) {
        clearInterval(intervalId);
        console.log("После 60 сеунд интервал остановлен");
    }
}, 1000);

// ЗАДАНИЕ 3 //
let count = 0;
setInterval(() => {
    if (count < 10) {
        count++;
        console.log(`Прошло секунд ${count}`);
    }
}, 1000)
// ЗАДАНИЕ 4 //
let timerSeconds=10;
let timerInterval=null;
secondCountElement = document.querySelector(".second");
buttonElements = document.querySelector(".buttons");
startButton = document.querySelector("#start");
stopButton = document.querySelector("#stop");
resetButton = document.querySelector("#reset");

startButton.addEventListener("click", () => {
    if (timerInterval !== null) return;
    timerInterval = setInterval(() => {
        secondCountElement.innerHTML = timerSeconds;
        timerSeconds--;

        if (timerSeconds <0) {
            secondCountElement.innerHTML="0";
            clearInterval(timerInterval);
            timerInterval = null;
        }
    }, 1000);
});
stopButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
});
resetButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 10;
    secondCountElement.innerHTML = timerSeconds;
});
// ЗАДАНИЕ 5 //
blockElement = document.querySelector(".block");
blockElement.addEventListener("click", () => {
    blockElement.classList.toggle("active");
})
// ЗАДАНИЕ 6 //
const request = new XMLHttpRequest();
request.open("GET", "test1.json");
request.setRequestHeader("Content-Type", "application/json");
request.send();
request.onload = () => {
    const test1data = JSON.parse(request.response);
    console.log(test1data);
}

// ЗАДАНИЕ 7 //

loginInputElement = document.querySelector("#loginInput");
checkBtnElement = document.querySelector("#checkBtn");
userCardElement = document.querySelector("#userCard");
messageElement = document.querySelector("#message");

const DEFAULT_IMAGE = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxIHBhUSBxAWFhUVFRgYExUXFRAQEhYSFRgXFhUWExUdICggGBolGxUVJTUhJSkrLi4uFx8zODMsNygtLisBCgoKBQUFDgUFDisZExkrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrKysrK//AABEIAOEA4QMBIgACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAABQYCAwQBB//EADQQAQABAgIHBAgHAQAAAAAAAAABAgMEEQUSITFBUXETMmGRFCKBoaKx0eEjMzRCUsHwgv/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwD6IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM7dqq7P4dMz0iZdFOjLtX7fOaQcg7J0Zdj9vvpc92xVa/MpmOsbPMGsAAAAAAAAAAAAAAAAAAAAAAHtuiblcRRGczuB7atzdrytxnMpnCaKptxnf9aeX7Y+rpwOEjC29m+d88/s6QeU0xTGVMZPQAeTGe96A4MVoui9Gdv1Z8N3thC4ixVh7mV2PpPRaWnFYenE2srnsnjE84BWBsxFmcPdmm5w98c2sAAAAAAAAAAAAAAAAAABMaEw2VM11cdkdOM/7kh4jOdi1WbfZWopjhGQMwAAAAAAAR+l8N2uH1qd9O32cUEtkxnG1Vr9vsr008pmAYAAAAAAA8mcoB6NvoF3+XwyA1AAAAAAAA24SNbFUZ/wAo+a0KthqtTE0zPCqPmtIAAAAAAAACuaVjLH1ez5QsauaUq1sfV7I8ogHKAAAAAAxr7rJjX3QW8AFSAAAAAAAB4tOFu9vh4qjjG3rx96rpTQuJ1atSvjtp68YBMgAAAAAAAxrqiiiZq3RtlVrlfaXJmeMzPml9NYnVt6lG+d/T7oYAAAAAABjX3WTGvugt4AKkAAAAAAAAROU7ABPaOx8YinVud75+MO9UonKdiTwmlpojLExnHON/t5gmhps4qi/+VVE+G6fJuABqu4imzH4tUR8/IG1yY/GxhaOdXCP7nwceK0vsyw0f9T/UfVFV1TXVnXOczvkC5XNyuZrnOZ3vAAAAAAAAY3NlE9GTGuM6J6AsnpEjj9I8Pe9BEAAAAAAAAAAAztWar0/hUzPSNnmDW2U3qqY9WqqOkzDst6JuVd/KPfPub6dC/wArnw/cEbVfrq71dXnLWl50LyufD92i5oiunuTE+cSCPG29hq7H5tMx48PNqAAAAAAAAAeTuegOn0uj+cebxH+iU+IDoAAAAAAAAbcPhqsTVlajrO6I6y68Bo2b/rXtlPCOM/SE3btxaoyojKI4A4MLoqi3tvetPw+XFIU0xTGVMPQAAAACdu9w4nRlF7uRqzzjd7YdwCs4rB14afXjZzjd9mhbKo1oyqQ+P0Xq+tho2cafp9ARYAAAAAAAAAAAAAAACT0Xo/tMq78bP2xz8Z8GnReD9Ju5192PfPJPxGW4HoAAAAAAAAAAAIvSmj9eJrsRt4xz8Y8UKtyF0vg+zq17cbJ70cp5gjAAAAAAAAAAAAGVq3N25FNG+ZYpXQdjOZrq6R/YJTD2YsWYpo4f7NsAAAAAAAAAAAAABjcoi5RMVbp3sgFXxdicNfmmfZ4xwak3puxr2YrjfTv6T90IAAAAAAAAAAAs2BtdjhaY8NvWdsq5h6O0v0xzqiPetUAAAAAAAAAAAAAAAAAwu24u25irjEx5qtVTq1TE8Ni2K3pKjUx1XXPzjMHMAAAAAAAAADo0f+to6wsoAAAAAAAAAAAAAAAAAK/pj9dPSPkAOIAAAAAH/9k='

checkBtnElement.addEventListener("click", () => {
    if (loginInputElement.value === "") {
        userCardElement.style.display = "none";
        messageElement.textContent = "Пожалуйста, введите логин";
        return;
    };


    const secondRequest = new XMLHttpRequest();
    secondRequest.open("GET", "test2.json");
    secondRequest.setRequestHeader("Content-Type", "application/json");
    secondRequest.send();
    secondRequest.onload = () => {
        if (secondRequest.status !== 200) {
            messageElement.textContent = "Ошибка загрузки данных";
            return;
        }
        const test2data = JSON.parse(secondRequest.response);
        const foundUser = test2data.find((user) =>
            user.login === loginInputElement.value
        );

        if (foundUser) {
            userCardElement.style.display = "block";
            const image = foundUser.image || DEFAULT_IMAGE;
            userCardElement.innerHTML = `
                <img src="${image}" alt="User Image" class="user-image">
                <h2>${foundUser.role}</h2>
                <p>Логин: ${foundUser.login}</p>
                <p>Почта: ${foundUser.email}</p>
            `;
            messageElement.textContent = "";
        } else {
            userCardElement.style.display = "none";
            messageElement.textContent = `Пользователь ${loginInputElement.value} не найден`;
        }
    }
});
