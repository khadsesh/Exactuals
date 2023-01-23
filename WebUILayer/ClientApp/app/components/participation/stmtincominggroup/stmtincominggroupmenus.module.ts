import { NgModule } from '../../angular.component';
import { StmtIncomingGroupMenusComponent } from "./stmtincominggroupmenus.component";
import { ParisCommonModule } from "../../common/pariscommon.Module";

@NgModule({
    declarations: [StmtIncomingGroupMenusComponent],
    imports: [ParisCommonModule],
    exports: [StmtIncomingGroupMenusComponent]
})

export class StmtIncomingGroupMenusModule { }