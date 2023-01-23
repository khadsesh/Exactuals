interface String {
    replaceChar(val: string): string;
}

String.prototype.replaceChar = function (val: string) {
    if (this) {
        return `${this}`;
    }
    return val;
}



