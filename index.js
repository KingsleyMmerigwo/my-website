window.alert(
    "Welcome to Techt!"
)
const menuICON = document.querySelector('.menu-icon');
const navbar =document.querySelector('.navbar');


menuICON.addEventListener('click', () => {
    navbar.classList.toggle('active');
    
});
// const book = {
//     title :"Eloquent JavaScript",
//     author : "Marijn Haverbeke",
//     pages : 472,
//     isAvailable : true
// }

// const rectangle = {
//     width : 5,
//     height : 10,
//     getArea() {
//         return this.width * this.height;
//     }
// }

// console.log(rectangle.getArea());

// const student = {
//     name : "John Doe",
//     age : 18,
//     grade : [50, 60, 70, 80, 90, 100],
//     getAverageGrade() {
//         const sum = this.grade.reduce((acc, curr) => acc + curr, 0);
//         return sum / this.grade.length;
//     }
// }
// console.log(student.getAverageGrade());

// const house = {
//     address : {
//         street : "123 Main St",
//         city : "Anytown",
//         state : "CA",
//         zip : "12345"
//     },
//     bedrooms : 3,   
//     bathrooms : 2,
//     price : 250000,
//     getPricePerBedroom() {
//         return this.price / this.bedrooms;
//     }
// }
// console.log(house.getPricePerBedroom());