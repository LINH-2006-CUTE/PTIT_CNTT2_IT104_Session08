"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const obj = (a, b) => {
    return { ...a, ...b };
};
const newObj = obj({ name: "Nguyễn Văn A" }, { age: 19 });
console.log(newObj);
