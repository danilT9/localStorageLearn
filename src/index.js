// const message = "Local Storage"
// localStorage.setItem('message', message);
// console.log(localStorage.getItem('message'));

// const user = {
//     login: "user",
//     password: "not_user"
// };
// const archiveUser = JSON.stringify(user);
// localStorage.setItem('user', archiveUser);
// const userInfo = localStorage.getItem('user');
// console.log(userInfo);
// console.log(typeof(userInfo));

// const userDataParsed = JSON.parse(userInfo);
// console.log(userDataParsed, userDataParsed.login, userDataParsed.password);

// const array = ['string1', 'string2', 'string3'];
// localStorage.setItem('array', array);
// console.log(localStorage.getItem('array'));

// const number = 12;
// localStorage.setItem('number', number);
// console.log(localStorage.getItem('number'));


// // Видалити ключ з LocalStorage
// localStorage.removeItem(array);
// localStorage.removeItem(number);

// Очистимо сховище
// console.log(localStorage);
// localStorage.clear();


// localStorage.setItem('test1', 'testString1');
// localStorage.setItem('test2', 'testString2');
// console.log(localStorage);
// // 1. Створіть функцію, яка буде додавати об'єкт в localStorage. Назва об'єкту має бути ключем, а сам об'єкт - значенням.
// function addObject(object) {
//     const objectToString = JSON.stringify(object);
//     localStorage.setItem(object, objectToString);
//     return localStorage.getItem(object);
// };
// const user = { login: "user", password: "123" }
// console.log(addObject(user));
// // 2. Створіть функцію, яка буде отримувати значення з localStorage за ключем і повертати його як результат функції.
// function getKeyFromLocalStorage(key) { return localStorage.getItem(key); }
// console.log(getKeyFromLocalStorage('test1'))
// // 3. Створіть функцію, яка буде видаляти значення з localStorage за ключем.
// function removeKeyFromLocalStorage(key) { localStorage.removeItem(key); }
// removeKeyFromLocalStorage('test1')
// // 4. Створіть функцію, яка буде очищувати localStorage.
// function clearLocalStorage() { localStorage.clear(); }
// // clearLocalStorage();
// // 5. Створіть функцію, яка буде повертати кількість елементів в localStorage.
// function getItemsLengthFromLocalStorage() { return Number(localStorage.length); }
// console.log(getItemsLengthFromLocalStorage);
// // 6. Створіть функцію, яка буде повертати масив ключів з localStorage.
// function getArrayOfKeysFromLocalStorage() { return Object.keys(localStorage); };
// console.log(getArrayOfKeysFromLocalStorage());
// // 7. Створіть функцію, яка буде перевіряти, чи існує об'єкт в localStorage за ключем.
// // function checkValidationOfObjectInLocalStorage(key) {
// //     if (Object.keys(JSON.parse(key))) {
// //         return true;
// //     } else {
// //         return false;
// //     }
// // }
// // console.log(checkValidationOfObjectInLocalStorage(''));
// // 8. Створіть функцію, яка буде перевіряти, чи існує значення в localStorage.

// // 9. Створіть функцію, яка буде додавати нове значення до масиву, збереженого в localStorage.

// // 10. Створіть функцію, яка буде видаляти останній елемент з масиву, збереженого в localStorage.
// function removeTheLastItemInArrayOfLocalStorage() {
//     const localStorageLength = getItemsLengthFromLocalStorage() - 1;
//     const localStorageArray = getArrayOfKeysFromLocalStorage();
//     const lastItem = localStorageArray[localStorageLength];
//     console.log(localStorage);
//     localStorage.removeItem(lastItem);
//     console.log(localStorage);
// };
// removeTheLastItemInArrayOfLocalStorage()





// 1. Створіть поле textarea, яке “автозбереже” своє значення при кожній зміні. Отже, якщо користувач випадково закриє сторінку і знову відкриє її, він знайде свій незавершений текст у полі.
const textArea = document.getElementById("textarea");
textArea.value = localStorage.getItem('text');
textArea.addEventListener("keydown", (e) => {
    localStorage.setItem('text', e.target.value);
});
// 2. Створіть форму з полем name, e-mail, comments. Збережіть поточний стан форми у localStorage, щоб користувач міг продовжити редагування форми пізніше.
const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const eMailInput = document.getElementById("e-mail");
const commentsInput = document.getElementById("comments");
nameInput.value = localStorage.getItem('name');
nameInput.addEventListener("keydown", (e) => {
    localStorage.setItem('name', e.target.value);
});
eMailInput.value = localStorage.getItem('email');
eMailInput.addEventListener("keydown", (e) => {
    localStorage.setItem('email', e.target.value);
});
commentsInput.value = localStorage.getItem('comments');
commentsInput.addEventListener("keydown", (e) => {
    localStorage.setItem('comments', e.target.value);
});
// 3. Запитайте в користувача його ім'я, вік та адресу електронної пошти, та збережіть їх в localStorage.
const userInfoForm = document.getElementById("userInfoForm");
userInfoForm.addEventListener("formdata", e => {
    const nameInput = document.getElementById("names");
    const ageInput = document.getElementById("age");
    const addressInput = document.getElementById("address");
    e.preventDefault();
    if (nameInput.value.length > 0 && ageInput.value.length > 0 && addressInput.value.length > 0) {
        localStorage.setItem("names", nameInput.value);
        localStorage.setItem("age", ageInput.value);
        localStorage.setItem("address", addressInput.value);
    } else { alert("Помилка!") };
});

// 4. Використовуйте дані, збережені в localStorage, для відображення інформації про користувача на веб-сторінці.
const infoLine1 = document.getElementById("line1");
const infoLine2 = document.getElementById("line2");
const infoLine3 = document.getElementById("line3");
infoLine1.textContent = localStorage.getItem('names');
infoLine2.textContent = localStorage.getItem('age');
infoLine3.textContent = localStorage.getItem('address');
// 5. Дозвольте користувачу оновити свої дані, збережені в localStorage, через форму на сторінці.
// +
// 6. Дозвольте користувачу видалити свої дані з localStorage.
const userRemoveDataForm = document.getElementById("userRemoveDataForm");
const removeKeyInput = document.getElementById("remove-key-input");
userRemoveDataForm.addEventListener("formdata", e => {
    e.preventDefault();
    if (removeKeyInput.value.length > 0) {
        localStorage.removeItem(removeKeyInput.value);
    } else { alert("Помилка"); }
});
// 7. Створення списку улюблених елементів. Дозвольте користувачу додавати та видаляти елементи до списку улюблених, які будуть зберігатись у localStorage.
const favoritesElementsList = document.getElementById("favorites-elements-list");
const formForAddFavEl = document.getElementById("form-for-add-fav-el");
const titleInput = document.getElementById("title");
const imgUrlInput = document.getElementById("img-url");
const descriptionInput = document.getElementById("desc");
let index = localStorage.getItem('index');

formForAddFavEl.addEventListener("submit", e => {
    e.preventDefault();
    if (titleInput.value.length > 0 && imgUrlInput.value.length > 0 && descriptionInput.value.length > 0) {
        const tempElement = {
            title: titleInput.value,
            img: imgUrlInput.value,
            description: descriptionInput.value
        };
        let tempElementToString = JSON.stringify(tempElement);
        index += 1
        localStorage.setItem('index', index)
        let lsName = "userElement" + index
        localStorage.setItem(lsName, tempElementToString);
        let tempElementStringToJSON = JSON.parse(tempElementToString);
        let tempInnerHtmlElement = `
        <li>
            <img src="${tempElementStringToJSON.img}">
            <h2>${tempElementStringToJSON.title}</h2>
            <p>${tempElementStringToJSON.description}</p>
        </li>
        `
        console.log(`${tempElementStringToJSON.img} ${tempElementStringToJSON.title} ${tempElementStringToJSON.description}`)
        favoritesElementsList.insertAdjacentHTML("afterend", tempInnerHtmlElement)
    } else { alert("Помилка"); }
});
// 8. Відновлення попередньої сесії. Використайте дані, збережені в localStorage, щоб відновити попередній стан веб-сторінки після закриття браузера.

