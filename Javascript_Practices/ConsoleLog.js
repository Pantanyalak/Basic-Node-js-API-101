
// Variable หรือ ตัวแปร คือ พื้นที่เก็บข้อมูลที่สามารถเปลี่ยนแปลงค่าได้ในภายหลัง 
// ใน JavaScript เราสามารถประกาศตัวแปรได้ด้วยคำสั่ง `var`, `let`, หรือ `const` โดยแต่ละคำสั่งมีลักษณะการทำงานที่แตกต่างกัน
// - `var` เป็นตัวแปรที่สามารถประกาศได้หลายครั้งและมีขอบเขตการใช้งานเป็นฟังก์ชัน (function scope) ไม่นิยมใช้ในปัจจุบันเนื่องจากอาจทำให้เกิดปัญหาเกี่ยวกับการประกาศตัวแปรซ้ำและการเข้าถึงตัวแปรที่ไม่คาดคิด
// - `let` เป็นตัวแปรที่สามารถประกาศได้หลายครั้งแต่มีขอบเขตการใช้งานเป็นบล็อก (block scope)
// - `const` เป็นตัวแปรที่ไม่สามารถเปลี่ยนแปลงค่าได้หลังจากที่ถูกประกาศแล้ว และมีขอบเขตการใช้งานเป็นบล็อก (block scope)

const name = "John";
let age = 30;
let CustomerName = ["John", "Jane", "Doe"]

console.log("\nHello my age is " + age + "\nand my name is " + name); // Concatenation

const CustomerLength = CustomerName.length;

CustomerName.forEach((customer, index) => {
    console.log(`Customer ${index + 1}: ${customer}`); // Template literals
});

for (let index = 0; index < CustomerLength; index++) {
    const element = CustomerName[index];
    console.log(`Customer ${index + 1}: ${element}`); // Template literals  
}

if (age > 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}