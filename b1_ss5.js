let returnBook = [];
let numberReturnBook = Number(prompt("Bạn muốn trả bao nhiêu cuốn sách ?"));

for (let i = 1; i <= numberReturnBook; i++) {
    let nameBook = prompt(`Nhập tên sách bạn muốn trả thứ ${i}:`);
    returnBook.push(nameBook);
}

console.log("Tổng số sách đã được trả: ", numberReturnBook);
console.log("Danh sách đã trả:");

for (let i = 1; i <= numberReturnBook; i++) {
    console.log(`${i}. ${returnBook[i - 1]}`);
}