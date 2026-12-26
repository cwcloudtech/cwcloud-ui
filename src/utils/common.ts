export const isUUID = (val: string) => {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val);
}

export const isEmpty = (val: any) => {
    return !val || val === "";
}

export const isNotEmpty = (val: any) => {
    return !isEmpty(val);
}

export const isBlank = (val: any) => {
    return isEmpty(val) || /^\s+$/i.test(val);
}

export const isNotBlank = (val: any) => {
    return !isBlank(val);
}

export const isValidEmail = (val: string) => {
    return /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/i.test(val);
}

export const sortObjectsByDate = (objects: any) => {
    return objects.sort((a: any, b: any) => new Date(a.creation_date).getTime() - new Date(b.creation_date).getTime());
}

export const getPriceWithUnit = (price: any) => {
    var priceUnit = process.env.REACT_APP_PRICE_UNIT
    if (price.price === null) {
       return '';
    }
    
    if (priceUnit === null) {
       return price.price;
    }
  
    return priceUnit + ' ' + price.price;
}  

export const isTrue = (varValue: any) => {
    if (typeof varValue === 'boolean') {
        return varValue;
    }
    const falseChar = ["false", "ko", "no", "off"];
    return isNotEmpty(varValue) && !falseChar.includes(String(varValue).toLowerCase());
}

export const isFalse = (varValue: any) => {
    return !isTrue(varValue);
}
