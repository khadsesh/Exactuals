import { NgModule, CommonModule, FormsModule, AngularDraggableModule, AngularSplitModule, HttpModule } from '../../angular.component';
import { ParisCommonModule } from '../../common/pariscommon.Module';
import { FlyoffSearchModule } from '../../flyoffsearch/flyoffsearch.module';
import { DialogModule, ButtonsModule, InputsModule } from '../../kendo.component';
import { LoaderModule } from '../../common/loader.module';
import { ProductSearchResComponent } from './productsearchres/productsearchres.component';
import { ContractHierResComponent } from "./contracthierarchy/contracthierarchy.component";
import { ItemHierResCommonComponent } from './../setup/itemhierarchy/setupproductdetailitemhierarchy.component';
import { SetupProductDetailItemHierIncExcComponent } from './../setup//itemhierarchy/includeexcluderes.component';
import { SetupProductDetailItemHierAdjustmentDetailComponent } from "./../setup//itemhierarchy/itemhieradjustmentdetail.component";
import { SetupProductDetailItemHierItemDetailComponent } from "./../setup//itemhierarchy/itemhieritemdetail.component";
import { SetupProductDetailItemHierDefinitionComponent } from '../setup/itemhierarchy/definition.component';
import { ParisDirectiveModule } from './../../../directives/parisdirective.module';

@NgModule({
    imports: [
        HttpModule, FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule, ParisCommonModule, FlyoffSearchModule, DialogModule, ButtonsModule, LoaderModule, InputsModule, ParisDirectiveModule
    ],
    declarations: [ProductSearchResComponent, ContractHierResComponent,
        ItemHierResCommonComponent, SetupProductDetailItemHierIncExcComponent, SetupProductDetailItemHierAdjustmentDetailComponent, SetupProductDetailItemHierItemDetailComponent, SetupProductDetailItemHierDefinitionComponent],
    exports: [ProductSearchResComponent, ContractHierResComponent,
        ItemHierResCommonComponent, SetupProductDetailItemHierIncExcComponent, SetupProductDetailItemHierAdjustmentDetailComponent, SetupProductDetailItemHierItemDetailComponent, SetupProductDetailItemHierDefinitionComponent]
})

export class ResidualsCommonModule { }