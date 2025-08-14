"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const type = (num) => {
    if (Number(num) > 0) {
        return true;
    }
    return false;
};
const isEven = (arr) => {
    return arr.find((num) => Number(num) % 2 === 0 && type(num));
};
const numArr = [3, 5, 2, 1, 4, 6,];
console.log(isEven(numArr));
