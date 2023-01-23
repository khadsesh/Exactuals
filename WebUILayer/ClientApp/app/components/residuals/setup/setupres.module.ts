import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule, ContextMenuModule } from '../../kendo.component';

import { ParisCommonModule } from '../../common/pariscommon.Module'
import { LoaderModule } from '../../common/loader.module';
import { SetupResComponent } from "./setupres.component";
import { ProductDetailResComponent } from "./productdetailres.component";
import { TalentResComponent } from "./talentres.component";
import { StatusResComponent } from "./statusres.component";
import { ResidualsCommonModule } from '../common/residualscommon.module';
import { FlyoffSearchModule } from './../../flyoffsearch/flyoffsearch.module';
import { ProductDetailMenuResComponent } from "./productdetailmenures.component";
import { TalentPymtOverridesResComponent } from './talentpymtoverridesres.component';
import { TalentR2MResComponent } from './talentr2mres.component';
import { TalentPayeesBeneficResComponent } from './talentpayeesbeneficres.component';
import { TalentReportResComponent } from './talentreportres.component';
import { ProductDetailItemHierResComponent } from './productdetailitemhier.component';
import { SetupProductDetailMultiProdListComponent } from './setupproductdetailmultiprodlist.component';
import { SetupProductDetailStreamingDatesComponent } from "./setupproductdetailstreamingdates.component";
import { SetupProductDetailRevAllocationComponent } from "./setupproductdetailrevallocation.component";
import { ProductDetailTalentListResComponent } from './productdetailtalentlistres.component';
import { TalentPayeeResComponent } from './talentpayeeres.component';
import { TalentLookupMenuResComponent } from "./talentlookupmenures.component";
import { SetupTalentLookupPymtHoldsComponent } from "./talentlookuppymtholds.component";
import { SetupTalentLookupProductListComponent } from "./talentlookupproductlist.component";
import { SetupTalentLookupProductListPayeeUpdateComponent } from "./talentlookupproductlistpayeeupdate.component";
import { ProductDetailGuildContractSetupComponent } from './productdetailguildcontractsetup.component';
import { ProductDetailCopySetupComponent } from './productdetailcopysetup.component';
import { ProductDetailUpdateResComponent } from './productdetailupdateres.component';
import { ParisDirectiveModule } from './../../../directives/parisdirective.module';
import { ProductDetailViewEpisodesComponent } from './productdetailviewepisodes.component';
import { ProductDetailAllocationBaseComponent } from './productdetailallocationbase.component';
import { TalentAdvanceResComponent } from './talentadvanceres.component';

@NgModule({
    declarations: [
        SetupResComponent, ProductDetailResComponent, TalentResComponent, StatusResComponent, ProductDetailMenuResComponent,
        TalentPymtOverridesResComponent, TalentR2MResComponent, TalentPayeesBeneficResComponent, TalentReportResComponent, SetupProductDetailMultiProdListComponent,
        SetupProductDetailRevAllocationComponent, SetupProductDetailStreamingDatesComponent, ProductDetailTalentListResComponent
        , ProductDetailItemHierResComponent, TalentPayeeResComponent, TalentLookupMenuResComponent, SetupTalentLookupPymtHoldsComponent,
        SetupTalentLookupProductListComponent, SetupTalentLookupProductListPayeeUpdateComponent, ProductDetailGuildContractSetupComponent,
        ProductDetailCopySetupComponent, ProductDetailUpdateResComponent, ProductDetailViewEpisodesComponent, ProductDetailAllocationBaseComponent, TalentAdvanceResComponent
    ],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule, ParisDirectiveModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule, FlyoffSearchModule,
        ParisCommonModule, LoaderModule, ResidualsCommonModule, ContextMenuModule,
        RouterModule.forChild([{ path: '', component: SetupResComponent },
        { path: 'product-detail', component: ProductDetailResComponent },
        { path: 'talent', component: TalentResComponent },
        { path: 'status', component: StatusResComponent },
        { path: 'talentlookup-product-list', component: SetupTalentLookupProductListComponent },
        { path: 'talent-payees-benefic', component: TalentPayeesBeneficResComponent },
        { path: 'product-detail-itemhier', component: ProductDetailItemHierResComponent },
        { path: 'product-detail-multi-prod-list', component: SetupProductDetailMultiProdListComponent },
        { path: 'talentlookup-pymt-holds', component: SetupTalentLookupPymtHoldsComponent },
        { path: 'product-detail-rev-allocation', component: SetupProductDetailRevAllocationComponent },
        { path: 'product-detail-streaming-dates', component: SetupProductDetailStreamingDatesComponent },
        { path: 'product-detail-talent-list', component: ProductDetailTalentListResComponent },
        { path: 'talentlookup-product-list-payee-update', component: SetupTalentLookupProductListPayeeUpdateComponent },
        { path: 'product-detail-season-view-episodes', component: ProductDetailViewEpisodesComponent },
        { path: 'product-detail-series-allocation-base', component: ProductDetailAllocationBaseComponent },
        { path: 'product-detail-guild-contract-setup', component: ProductDetailGuildContractSetupComponent }
        ])
    ],
    exports: [SetupResComponent, ProductDetailResComponent, TalentResComponent, StatusResComponent,
        ProductDetailMenuResComponent, TalentPayeesBeneficResComponent, TalentLookupMenuResComponent, SetupTalentLookupPymtHoldsComponent,
        SetupTalentLookupProductListComponent, ProductDetailGuildContractSetupComponent, ProductDetailCopySetupComponent, ProductDetailUpdateResComponent
    ]
})

export class SetupResModule { }