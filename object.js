// Deep clone without JSON.parse.
function deepClone(obj, map = new WeakMap()) {

    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (map.has(obj)) {
        return map.get(obj);
    }

    if (obj instanceof Date) {
        return new Date(obj);
    }

    if (Array.isArray(obj)) {
        let newArray = [];
        map.set(obj, newArray);
       for (let item of obj) {
            let clonedItem = deepClone(item, map);
            newArray.push(clonedItem);
        }
       return newArray;
    }

    if (obj instanceof Set) {
        let newSet = new Set();
        map.set(obj, newSet);
        for (let item of obj) {
            let clonedItem = deepClone(item, map);
            newSet.add(clonedItem);
        }
        return newSet;
    }

    if (obj instanceof Map) {
        let newMap = new Map();
        map.set(obj, newMap);
        for (var [key, value] of obj) {
             newMap.set(
                deepClone(key, map),
                deepClone(value, map)
            );
        }
       return newMap;
    }

    let clone = {};
    map.set(obj, clone);
    for (let key in obj) {
    let value = obj[key];
    clone[key] = deepClone(value, map);
    }
   return clone;
}
const obj = {
    a: 1,
    b: {
        c: new Date(),
        d: new Set([1, 2])
    },
    circular: null
};
obj.circular = obj;
const clone = deepClone(obj);
console.log(clone);
console.log(clone.circular === clone);
console.log(clone === obj); 
console.log(clone !== obj); 


//Deep diff two objects.
function deepDiff(a, b) {
    let result = {};
    let keys = new Set([...Object.keys(a), ...Object.keys(b)]);
   for (let key of keys) {
        let valueA = a[key];
        let valueB = b[key];
        if (!(key in a)) {
            result[key] = {
                added: valueB
            };
        }
        else if (!(key in b)) {
            result[key] = {
                removed: valueA
            };
        }
        else if (
            typeof valueA === "object" &&
            typeof valueB === "object"
        ) {
            let  nested = deepDiff(valueA, valueB);
            if (Object.keys(nested).length > 0) {
                result[key] = nested;
            }
        }
        else if (valueA !== valueB) {
            result[key] = {
                from: valueA,
                to: valueB
            };
        }
    }
    return result;
}
var obj1 = {
    x: 1,
    y: {
        z: 2
    }
};
var obj2 = {
    x: 1,
    y: {
        z: 3
    },
    w: 4
};
console.log(deepDiff(obj1, obj2));

//Flatten and unflatten nested objects.
//Flatten nested objects.
let result = {};
function flatten(obj3, parent = "") {
    for (let key in obj3) {
        let value = obj3[key];
        let newKey = "";
        if (parent === "") {
            newKey = key;
        } else {
            newKey = parent + "." + key;
        }
        let isObject =
            typeof value === "object" &&
            value !== null
        if (isObject) {
            flatten(value, newKey);
        } else {
            result[newKey] = value;
        }
    }
    return result;
}
let obj3 = {
    a: {
        b: {
            c: 1
        }
    }
};
console.log(flatten(obj3));

//unflatten nested object.
let result1 = {};
function unflatten(obj) {
    for (let key in obj) {
        let value = obj[key];
        let keys = key.split(".");
        let current = result1;
        for (let i = 0; i < keys.length; i++) {
            let part = keys[i];
            let isLast = (i === keys.length - 1);
            if (isLast) {
                current[part] = value;
            } else {
                if (!current[part]) {
                    current[part] = {};
                }
                current = current[part];
            }
        }
    }
    return result1;
}
let flatObj = {
    "a.b.c": 1
};
console.log(unflatten(flatObj));