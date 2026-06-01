export function trimWord (text) {
    return text.trim();
}

export function validation (text) {
    const cond_null = text === null;
    const cond_undefined = text === undefined;
    const cond_no_string = typeof text !== "string";
    const cond_empty = text === "";

    if (cond_null || cond_undefined || cond_no_string || cond_empty) {
        return false;
    } else {
        return true;
    }
}


export function reverseWord(text) {
    if (!validation(text)) {
        return "";
    }
    
    const trimmed = trimWord(text);

    if (!trimmed) return "";

    const words_list_raw = trimmed.split(" ");

    const words_list = words_list_raw.filter((word) => word !== "");
    
    words_list.reverse();

    return words_list.join(" ");
}

