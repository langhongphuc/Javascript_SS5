let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];
let numberReader = Number(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

for (let i = 0; i < numberReader; i++) {
    let cardId;
    let isDuplicate;

    do {
        cardId = prompt(`Nhập mẫ thẻ bạn đọc thứ ${i +1}:`).trim();
        isDuplicate = false;

        if (cardId === "") {
            alert("Mã thẻ không được để trống !!!");
            continue;
        }

        for (let j = 0; j < readerCardIds.length; j++) {
            if (readerCardIds[j] === cardId) {
                isDuplicate = true;
                alert("Mã thẻ bị trùng lặp !!!");
                break;
            }
        }
    } while (cardId === "" || isDuplicate);

    let reader;
    do {
        reader = prompt(`Nhập tên bạn đọc thứ ${i + 1}:`).trim();
    } while (reader === "");

    let bookCode;
    do {
        bookCode = prompt(`Nhập mã sách đang mượn của bạn đọc thứ ${i + 1}`).trim();
    } while (bookCode === "");

    let day;
    do {
        day = Number(prompt(`Nhập số ngày hạn của bạn đọc thứ ${i + 1}:`));
    } while (isNaN(day) || day < 0);

    readerCardIds.push(cardId);
    readerNames.push(reader);
    borrowedBookCodes.push(bookCode);
    overdueDays.push(day);
}

let count10 = 0;

for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        count10++;
    }
}

console.log("Tổng số bạn đọc quá hạn >= 10 ngày: ", count10);
console.log("Các bạn đọc đang mượn cả sách JS và PYT: ");

for (let i = 0; i < borrowedBookCodes.length; i++) {
    let codeUpper = borrowedBookCodes[i].toUpperCase();

    if (codeUpper.includes("JS") && codeUpper.includes("PYT")) {
        console.log(readerCardIds[i]);
    }
}

let max = 0;

for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > overdueDays[max]) {
        max = i;
    }
}

console.log("Bạn đọc quá hạn cao nhất: ", readerNames[max], " ", overdueDays[max], "ngày");

let count7 = 0;

for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) {
        count7++;
    }
}

if (count7 === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (count7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}