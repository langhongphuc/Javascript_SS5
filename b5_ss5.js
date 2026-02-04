let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];
let numberBook = Number(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));

for (let i = 0; i < numberBook; i++) {
    let bookCode;
    let isDuplicate;
    do {
        bookCode = prompt(`Nhập mã sách thứ ${i + 1}:`).trim();
        isDuplicate = false;

        if (bookCode === "") {
            alert("Mã sách không được để trông !!!");
            continue;
        }

        for (let j = 0; j < booksId.length; j++) {
            if (booksId[j] === bookCode) {
                isDuplicate = true;
                alert("Mã sách bị trùng !!!");
                break;
            }
        }
    } while (bookCode === "" || isDuplicate);

    let bookName;
    do {
        bookName = prompt(`Nhập tên sách thứ ${i + 1}:`).trim();
    } while (bookName === "")

    let bookType;
    do {
        bookType = prompt(`Nhập thể loại của sách thứ ${i + 1}`).trim();
    } while (bookType === "");

    let quantity;
    do {
        quantity = Number(prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}`));
    } while (isNaN(quantity) || quantity < 0);

    booksId.push(bookCode);
    booksName.push(bookName);
    booksCategory.push(bookType);
    inventoryQuantity.push(quantity);
}

let countPrograming = 0;

for (let i = 0; i < booksCategory.length; i++) {
    let categoryLower = booksCategory[i].toLowerCase();
    if (categoryLower.includes("lập trình")) {
        countPrograming++;
    }
}

console.log("Tổng số sách thuộc thể loại 'Lập Trình': ", countPrograming);
console.log("Mã sách thuộc cả 2 loại 'Javascript' và 'Web':");

for (let i = 0; i < booksCategory.length; i++) {
    let categoryLower = booksCategory[i].toLowerCase();

    if (categoryLower.includes("javascript") && categoryLower.includes("web")) {
        console.log(booksId[i]);
    }
}

let min = 0;

for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[min]) {
        min = i;
    }
}

console.log("Loại sách có số lượng tồn kho thấp nhất :");
console.log(`Mã sách: ${booksId[min]}, Tên sách: ${booksName[min]}, Tồn kho: ${inventoryQuantity[min]}`);