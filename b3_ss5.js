let booksId = [];
let booksName = [];
let inventoryQuantity = [];
let numberTypeBook = Number(prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?"));

for (let i = 1; i <= numberTypeBook; i++) {
    let bookCode;
    do {
        bookCode = prompt("Nhập mã sách (không được để trống):");
    } while (bookCode === "");

    let bookName;
    do {
        bookName = prompt("Nhập tên sách (không được để trống):");
    } while (bookName === "");

    let bookQuantity;
    do {
        bookQuantity = Number(prompt("Nhập số lượng tồn kho hiện tại (số nguyên ≥ 0)"));
    } while (isNaN(bookQuantity) || bookQuantity < 0);

    booksId.push(bookCode);
    booksName.push(booksName);
    inventoryQuantity.push(bookQuantity);
}

console.log("Danh sách cần xem xét bổ sung (", booksId.length, " loại):");
for (let i = 0; i <= booksId.length; i++) {
    console.log(`${i + 1}. Mã: ${booksId[i]} - Tên: ${booksName[i]} - Còn: ${inventoryQuantity[i]} bản`)
}

let lowStockCount = 0;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] <= 5) {
        lowStockCount++;
    }
}

console.log("Số sách có tồn kho ≤ 5 bản:", lowStockCount, "loại");

console.log("Các mã sách đã hết hàng (0 bản):");
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] === 0) {
        console.log(booksId[i]);
    }
}
