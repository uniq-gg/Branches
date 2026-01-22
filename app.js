// function hello() {
//     console.log("Hello, world!");
// }

// setTimeout(hello, 5000);

// setTimeout(() => {
//     console.log('Hi Unique');
// }, 3000);


//Callback Function Example

// Example 1
// function sum(a, b) {
//     console.log(a + b);
// }

// function calculator(a, b, sumCallback) {
//     sumCallback(a, b);
// }

// calculator(5, 10, sum);

// Example 2

// const hello = () => {
//     console.log("Hello, world!");
// }

// setTimeout(hello, 5000);

//Example 3 //callback hell

// function getData(dataId, getNextData) {
//     setTimeout(() => {
//         console.log('data', dataId);
//         if (getNextData) {
//             getNextData();
//         }
//     }, 2000);
// }

// //callback hell
// getData(1, () => {
//     getData(2, () => {
//         getData(3, () => {
//             getData(4);
//         });
//     });
// });

// Promise Example

//How it works
// let promise = new Promise((resolve, reject) => {
//     console.log("Promise is pending");
//     // resolve("Promise is resolved");
//     reject("some error occured");
// });

//Example 1

// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log('data', dataId);
//             resolve("Sucessful");
//         }, 5000);
//     });
// }

//Example 2

// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log('I am a promise');
//         // resolve('Promise resolved');
//         reject('Network error');
//     });
// }

// let promise = getPromise();
// promise.then((res) => {
//     console.log('Promise sucessfully handled!', res);
// });

// promise.catch((err) => {
//     console.log('Promise rejected not handled!', err);
// });

//Async Promise Chain Example 

// function asyncFunc1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log('Data 1');
//             resolve("Async Sucessful");
//         }, 5000);
//     });
// }

// function asyncFunc2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log('Data 2');
//             resolve("Async Sucessful");
//         }, 5000);
//     });
// }

// console.log("Fetching Data1...");
// asyncFunc1().then((res) => {
//     console.log("Fetching Data2...");
//     asyncFunc2().then((res) => {});
// });

//Promise Chaining Example 2

// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log('data', dataId);
//             resolve("Sucessful");

//         }, 2000);
//     });
// }

// // Begining the promise chain
// // getData(1).then((res) => {
// //     console.log(res);
// //     getData(2).then(() => {
// //         console.log(res);
// //     })
// // });

// // Better way using promise chaining

// getData(1)
//     .then((res) => {
//         return getData(2);
//     })
//     .then((res) => {
//         return getData(3);
//     })
//     .then((res) => {
//         console.log(res);
//     });

//Async Await Example

// function api() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Weather Data");
//             resolve("200");
//         }, 3000);
//     });
// }

// async function fetchData() {
//     await api();
//     await api();
// }

//Example 2

function getData(dataId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('data', dataId);
            resolve("Sucessful");
        }, 2000);
    });
}

async function fetchData() {
    console.log('Getting data1...');
    await getData(1);
    console.log('Getting data2...');
    await getData(2);
    console.log('Getting data3...');
    await getData(3);
}

//IIEF - Immediately Invoked Function Expression

(async function() {
    console.log('Getting data1...');
    await getData(1);
    console.log('Getting data2...');
    await getData(2);
    console.log('Getting data3...');
    await getData(3);
})();