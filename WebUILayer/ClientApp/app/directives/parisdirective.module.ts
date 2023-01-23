import { NgModule } from "@angular/core";
import { InputFocusedDirective } from './inputfocused.directive';
import { SsnMaskDirective } from './ssn.directive';
import { AuotFocusDirective } from "./autoFocusDirective";
import { boxResizerDirective } from "./boxResizer.directive";
import { DisableDirective } from "./disableEffect.directive";
import { ControlWidth } from "./controlwidth.directive";
import { NumericFocus } from "./numericfocus.directive";

@NgModule({
    imports: [],
    declarations: [
        InputFocusedDirective, SsnMaskDirective, AuotFocusDirective, boxResizerDirective, DisableDirective, ControlWidth, NumericFocus
    ],
    exports: [
        InputFocusedDirective, SsnMaskDirective, AuotFocusDirective, boxResizerDirective, DisableDirective, ControlWidth, NumericFocus]
})

export class ParisDirectiveModule { }