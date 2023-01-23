import { Pipe, PipeTransform } from '@angular/core';
import { nodeList } from "../common/constants";

@Pipe({
    name: 'minusSignToParens'
})

export class MinusSignToParens implements PipeTransform {

    transform(val: any, args?: any): any {
        let value = this.numberWithCommas(val);
        return (value && value.toString().charAt(0) === '-') ?
            '(' + value.toString().substring(1, value.length) + ')' : value;
    }

    transformWithDollor(val: any, args?: any): any {
        let value = this.numberWithCommas(val);
        return (value && value.toString().charAt(0) === '-') ?
            '($' + value.toString().substring(1, value.length) + ')' : '$' + value;
    }

    public numberWithCommas = (x) => {
        if (x && x != 0) {
            return x.toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }
        else
            return "0.00";
    }

    public thousandSeparator = (x) => {
        if (x && x != 0)
            return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        else
            return "0";
    }

}

@Pipe({ name: 'wordInitials' })
export class wordInitials implements PipeTransform {
    transform(value: string): string {
        let nodeColor = nodeList.find(i => i.nodeDesc.toUpperCase() == value.toUpperCase()) ? nodeList.find(i => i.nodeDesc.toUpperCase() == value.toUpperCase()).nodeColor : null;
        let text = '';
        if (nodeColor) {
            let arr = value.split(' ');
            if (arr.length > 1) {
                arr = arr.filter(function (value, index, arr) { return value.trim() != '/' });                
                text = arr[0].charAt(0).toUpperCase() + arr[1].charAt(0).toUpperCase();
                return text;
            }
            arr = value.split(/(?=[A-Z])/);
            if (arr.length > 1)
                text = arr[0].substr(0, 1) + arr[1].substr(0, 1)
            else
                text = arr[0].substr(0, 2).toUpperCase();
        }
        return text;
    }
}