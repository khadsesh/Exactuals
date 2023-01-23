import { NgModule, CommonModule, FormsModule, AngularDraggableModule, AngularSplitModule, HttpModule } from '../../angular.component';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { FlyoffSearchModule } from '../../flyoffsearch/flyoffsearch.module';
import { DialogModule, ButtonsModule, InputsModule } from '../../kendo.component';
import { LoaderModule } from '../../common/loader.module';
import { ContractSearchComponent } from "../../participation/common/contractsearch/contractsearch.component";
import { StmtSearchComponent } from '../../participation/common/stmtsearch/stmtsearch.component';
import { TerritoryHierarchyComponent } from '../../participation/common/territoryhierarchy/territoryhierarchy.component';
import { IncludeExcludeComponent } from '../../participation/setupstmt/includeexclude.component';
import { SetupStmtItemHierAdjustmentItemDetailComponent } from "../setupstmtitemhierarchy/itemhieradjustmentitemdetail.component";
import { SetupStmtItemHierCopyItemCopyAttributesComponent } from "../setupstmtitemhierarchy/itemhiercopyattributecopyitem.component";
import { MultiStateProgressBarComponent } from "../../participation/common/multistateprogressbar/multistateprogressbar.component";
import { SetupStmtDocumentComponent } from "../../participation/setupstmt/stmtdocument.component";
import { StmtComponent } from '../../participation/setupcontract/stmt.component';
import { ContractProductComponent } from '../../participation/setupcontract/contractproduct.component';
import { SetupContractStmtCopyComponent } from '../../participation/setupcontract/setupcontractstmtcopy.component';
import { SetupContractCopyContractComponent } from "../../participation/setupcontract/setupcontractcopycontract.component";
import { SetupContractOverrideRouteComponent } from '../../participation/setupcontract/setupcontractoverrideroute.component';
import { ItemSnapshotComponent } from '../../participation/common/itemsnapshot/itemsnapshot.component';
import { ParisDirectiveModule } from "../../../directives/parisdirective.module";

@NgModule({
    imports: [
        HttpModule, FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule, ParisCommonModule, ParisDirectiveModule, FlyoffSearchModule, DialogModule, ButtonsModule, LoaderModule, InputsModule
    ],
    declarations: [
        ContractSearchComponent, StmtSearchComponent, IncludeExcludeComponent, TerritoryHierarchyComponent, SetupStmtItemHierAdjustmentItemDetailComponent, SetupStmtItemHierCopyItemCopyAttributesComponent,
        MultiStateProgressBarComponent, SetupStmtDocumentComponent, StmtComponent, ContractProductComponent, SetupContractStmtCopyComponent, SetupContractCopyContractComponent,
        SetupContractOverrideRouteComponent, ItemSnapshotComponent
    ],
    exports: [
        ContractSearchComponent, StmtSearchComponent, IncludeExcludeComponent, TerritoryHierarchyComponent, SetupStmtItemHierAdjustmentItemDetailComponent, SetupStmtItemHierCopyItemCopyAttributesComponent,
        MultiStateProgressBarComponent, SetupStmtDocumentComponent, StmtComponent, ContractProductComponent, SetupContractStmtCopyComponent, SetupContractCopyContractComponent,
        SetupContractOverrideRouteComponent, ItemSnapshotComponent
    ]
})

export class ParticipationCommonModule { }