let returnLateBook = [];
let numberReturnLateBook = prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?");

for (let i = 1; i <= numberReturnLateBook; i++) {
    let bookName = prompt(`Nhập tên cuốn sách bị trả muộn thứ ${i}:`);
    returnLateBook.push(bookName);
}

console.log("Tổng số sách bị trả muộn: ", numberReturnLateBook);

console.log("Danh sách sách bị trả muộn:");
for (let i = 1; i <= numberReturnLateBook; i++) {
    console.log(`${i}. ${returnLateBook[i - 1]}`);
}

let count = 0;
for (let j = 0; j < returnLateBook.length; j++) {
    if (returnLateBook[j].length > 20) {
        count++;
    }
}

console.log("Số lượng sách có tên dài hơn 20 ký tự: ", count);