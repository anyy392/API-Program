// let h1=document.querySelector("h1");
// function saveToDb(data,deley) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let intr = Math.floor(Math.random() * 5) + 1;
//             if(intr>3){
//                 reject("weak connection");
//             }
//                 h1.style.color=data;
//                 resolve("promise resollve");


//         }, deley);

//     });
// }

// async function demo(){
// try{

//     await  saveToDb("red",1000);
//   await    saveToDb("yellow",1000);
//    await   saveToDb("green",1000);
//    await   saveToDb("blue",1000);
//       saveToDb("gray",1000);

// }
// catch(er){
//     console.log("fund an error:",er);
// }
// console.log("done with execution");

// };

// saveToDb('hello').then((result) => {
//     console.log('result', result);
//     console.log('data 1 save');
//     return saveToDb('hellp');
// }).then((result) => {
//     console.log('result', result);
//     console.log('data 2 save');
//     return saveToDb("hello");
// }).then((result) => {
//     console.log('result', result);
//     console.log('data 3 save');
//     return saveToDb('hello');
// }).then((result) => {
//     console.log('result', result);
//     console.log("data 4  save");
// })
//     .catch((error) => {
//         console.log("error", error);
//         console.log("failure");
//     })

// let h1 = document.querySelector("h1");

// function colorChange(colour, deley) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             h1.style.color = colour;
//             resolve("color changed");
//         }, deley);
//     });
// }

// colorChange('red', 1000)
//     .then((ele) => {
//         console.log(ele,"red");
//         return colorChange('green', 2000);
//     }).then((ele) => {
//         console.log(ele,'green');
//         return colorChange('yellow', 2000);
//     }).then((ele) => {
//         console.log(ele,'yellow');
//         return colorChange('orange', 2000);
//     }).then((ele) => {
//         console.log(ele,'orange');
//         return colorChange('blue', 2000);
//     }).then((ele) => {
//         console.log(ele,'blue');
//         return colorChange('gray', 2000);
//     }).then((ele) => {
//         console.log(ele,'gray');
//         return colorChange('pink', 2000);
//     }).then((ele) => {
//         console.log(ele,'pink');
//         // return colorChange('red', 2000);

//     });  


// let form = document.querySelector('form');
// let btn = document.querySelector('button');
// btn.addEventListener("click", (event) => {
//     event.preventDefault();
//     console.log("submit");


// });
// function getData() {
//         .then((ele) => {
//             let res=ele.json();
//             return res;
//         }).then((data)=>{
//             data.res;
//         })
//         .catch((ere) => {
//             console.log(ere);
//         });
//     console.log("completed");
// };

// let btn=document.querySelector("button");
// let p=document.querySelector("p");
// let url = "https://catfact.ninja/fact";
// async function getdata() {
//     try {

//         let res = await fetch(url);
//         let data = await res.json();
//         let result=data.fact;
//         p.innerText=result;
//         console.log("done with execution.");

//     } catch (e) {
//         console.log(e);
//     };
// };
// btn.addEventListener("click",()=>{
//      getdata();


// })

// 'https://dog.ceo/api/breeds/image/random'

// let btn = document.querySelector("button");
// let img = document.querySelector("img");
// async function imgChange() {
//     let url = "https://dog.ceo/api/breeds/image/random";
//     let res = await axios.get(url);
//     console.log(res.data.message);
//     img.src = res.data.message;
//     console.log("done");


// }

// btn.addEventListener("click", () => {
//     imgChange();
// })

// let url = "https://icanhazdadjoke.com";
// let btn = document.querySelector("button");
// let p = document.querySelector("p");
// async function getJoke() {
//     try{

//         let config={Headers:{Accept:"application/json"}};
//         let res = await axios.get(url);
//        console.log(res.data);
//     }catch(e){
//         console.log(e);
//     }

// };

// btn.addEventListener("click",()=>{
//     getJoke();
// });

// let url = "https://icanhazdadjoke.com/";
// let p=document.querySelector("p");
// async function getJock() {
//     let config= {headers:{accept:"application/json"}};
//     let ans=await axios.get(url,config);
//     let res=await ans.data.joke;
//     p.innerText=await res;
//     console.log("done");
// }
// let btn=document.querySelector("button");
// btn.addEventListener("click",()=>{
//     getJock();
// });

// let url="http://universities.hipolabs.com/search?name=";
// let btn= document.querySelector("button");
// let input=document.querySelector("input");
// let p=document.querySelector("p");
// async function getData(){
//     let res= await axios.get(url);

// }

// let url = "https://api.potterdb.com/v1/characters";

// async function getData() {
//     try {
//         let res = await axios.get(url);
//         console.log(res.data.data);
//     } catch (e) {
//         console.log(e);
//     }
// }

// getData();

let p = document.querySelector("p");
let btn = document.querySelector("button");
async function getfact() {
    try {
        let url = "https://catfact.ninja/fact";
        let res = await axios.get(url);
        p.innerText=await res.data.fact;
    } catch (e) {
        console.log(e);
    }

}
btn.addEventListener("click",()=>{
    getfact();
})