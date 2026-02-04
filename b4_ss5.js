let booksId = [];
let booksName = [];
let bookStatus = [];
let numberBook = Number(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

for (let i = 0; i < numberBook; i++) {
    let id;
    do {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
    } while (id === "");

    let name;
    do {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (name === "");

    let statusChoice;
    let statusText = "";

    do {
        statusChoice = Number(prompt("Chọn tình trạng:\n1. Hỏng nhẹ\n2. Hỏng nặng\n3. Cần sửa gấp"));
    } while (statusChoice < 1 || statusChoice > 3);

    if (statusChoice === 1) {
        statusText = "Hỏng nhẹ";
    } else if (statusChoice === 2) {
        statusText = "Hỏng nặng";
    } else {
        statusText = "Cần sửa gấp";
    }

    booksId.push(id);
    booksName.push(name);
    bookStatus.push(statusText);
}

console.log("DANH SÁCH BAN ĐẦU:");
for (let i = 0; i < booksId.length; i++) {
    console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
}

let choice;
do {
    choice = Number(prompt("Bạn muốn làm gì?\n1. Sửa tình trạng sách\n2. Loại bỏ sách\n0. Kết thúc"));

    if (choice === 1) {
        let editId = prompt("Nhập mã sách cần sửa:");
        let foundIndex = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === editId) {
                foundIndex = i;
                break;
            }
        }

        if (foundIndex !== -1) {
            let newStatusChoice;
            do {
                newStatusChoice = Number(prompt("Chọn tình trạng mới:\n1. Hỏng nhẹ\n2. Hỏng nặng\n3. Cần sửa gấp\n4. Đã sửa xong\n5. Loại bỏ"));
            } while (newStatusChoice < 1 || newStatusChoice > 5);

            if (newStatusChoice === 1) {
                bookStatus[foundIndex] = "Hỏng nhẹ";
            } else if (newStatusChoice === 2) {
                bookStatus[foundIndex] = "Hỏng nặng";
            } else if (newStatusChoice === 3) {
                bookStatus[foundIndex] = "Cần sửa gấp";
            } else if (newStatusChoice === 4) {
                bookStatus[foundIndex] = "Đã sửa xong";
            } else bookStatus[foundIndex] = "Loại bỏ";
        } else {
            alert("Không tìm thấy mã sách!");
        }
    } else if (choice === 2) {
        let deleteId = prompt("Nhập mã sách cần xóa:");
        let deleteIndex = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === deleteId) {
                deleteIndex = i;
                break;
            }
        }

        if (deleteIndex !== -1) {
            booksId.splice(deleteIndex, 1);
            booksName.splice(deleteIndex, 1);
            bookStatus.splice(deleteIndex, 1);
            alert("Đã xóa sách!");
        } else {
            alert("Không tìm thấy mã sách!");
        }
    }

    console.log("DANH SÁCH HIỆN TẠI:");
    for (let i = 0; i < booksId.length; i++) {
        console.log(`${i + 1}. ${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
    }

} while (choice !== 0);

let countFixed = 0;
let countRemoved = 0;

for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") countFixed++;
    if (bookStatus[i] === "Loại bỏ") countRemoved++;
}

console.log("BÁO CÁO CUỐI:");
console.log("Tổng số sách còn lại:", booksId.length);
console.log("Số sách đã sửa xong:", countFixed);
console.log("Số sách loại bỏ:", countRemoved);

console.log("Danh sách sách còn lại:");
for (let i = 0; i < booksId.length; i++) {
    console.log(`${booksId[i]} - ${booksName[i]} - ${bookStatus[i]}`);
}
