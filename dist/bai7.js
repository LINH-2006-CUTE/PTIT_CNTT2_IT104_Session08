"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const flatten = (obj) => {
    let newArr = [];
    for (let i = 0; i < obj.length; i++) {
        newArr = newArr.concat([...obj[i]]);
    }
    return newArr;
};
console.log(flatten([[1, 2], [3, 4], [5, 6]]));
