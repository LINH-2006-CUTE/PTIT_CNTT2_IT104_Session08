const obj = <T, U>(a : T, b: U) : T & U => {
    return {...a, ...b};
}

const newObj = obj({name :"Nguyễn Văn A"},{age : 19});
console.log(newObj);