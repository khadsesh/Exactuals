import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule } from '../kendo.component';

import { ParisCommonModule } from '../common/pariscommon.Module'
import { ParisDirectiveModule } from './../../directives/parisdirective.module';
import { FlyoffSearchModule } from './../flyoffsearch/flyoffsearch.module'
import { LoaderModule } from '../common/loader.module';

import { ProductDetailComponent } from "./ProductDetail/productdetail.component";
import { ProductBudgetComponent } from "./ProductBudget/productbudget.component";
import { ProductXrefComponent } from "./ProductXref/productxref.component";
import { ProductLocationComponent } from "./productlocation/productlocation.component";
import { ProductRelStakeholderComponent } from "./productrelstakeholder/productrelstakeholder.component";
import { SecurityApplicationComponent } from "./securityapplication/securityapplication.component";
import { SecurityUserComponent } from "./securityuser/securityuser.component";
import { StakeHolderComponent } from "./stakeholder/stakeholder.component";
import { StakeHolderAddressComponent } from "./StakeHolderAddress/stakeholderaddress.component";
import { StakeHolderPhoneComponent } from "./StakeHolderPhone/stakeholderphone.component";
import { StakeHolderRoleComponent } from "./stakeholderrole/stakeholderrole.component";
import { StakeHolderRelProductComponent } from "./stakeholderrelproduct/stakeholderrelproduct.component";
import { StakeHolderEmailComponent } from "./stakeholderemail/stakeholderemail.component";
import { StakeHolderOnHoldComponent } from "./stakeholderonhold/stakeholderonhold.component";
import { CodesMarketGroupComponent } from "./codesmarketgroup/codesmarketgroup.component";
import { CodesSystemCodeComponent } from "./codessystemcode/codessystemcode.component";
import { CodesGLItemComponent } from "./codesglitem/codesglitem.component";
import { CodesMarketListComponent } from "./codesmarketlist/codesmarketlist.component";
import { CodesMarketGroupMatrixComponent } from "./codesmarketgroupmatrix/codesmarketgroupmatrix.component";
import { SecurityRoleComponent } from "./securityrole/securityrole.component";
import { SecurityTabBandComponent } from "./securitytabband/securitytabband.component";
import { SecurityWindowComponent } from "./securitywindow/securitywindow.component";
import { CodesOtherItemComponent } from "./codesotheritem/codesotheritem.component";
import { FinancialGLSourceComponent } from "./financialglsource/financialglsource.component";
import { FinanciaTtblsTerritoryCodesComponent } from "./financialtblsterritorycodes/financialtblsterritorycodes.component";
import { FinancialGLCodesComponent } from "./financialglcodes/financialglcodes.component";
import { FinancialTblsTerrTypeCdsComponent } from "./financialtblsterrtypecds/financialtblsterrtypecds.component";
import { FinancialTblsLangCodesComponent } from "./financialtblslangcodes/financialtblslangcodes.component";
import { FinancialInterestRateComponent } from "./financialinterestrate/financialinterestrate.component";
import { FinancialDBLocationComponent } from "./financialdblocation/financialdblocation.component";
import { ApprovalQueueSetuprouteComponent } from "./approvalqueuesetuproute/approvalqueuesetuproute.component";
import { ApprovalQueueSetuprouteActivitiesComponent } from "./approvalqueuesetuprouteactivities/approvalqueuesetuprouteactivities.component";
import { FinancialTblsCurrencyRateComponent } from "./financialtblscurrencyrate/financialtblscurrencyrate.component";
import { NotificationsComponent } from './../notifications/notifications.component';
import { AdminComponent } from "./admin.component";

@NgModule({
    declarations: [
        ProductDetailComponent, ProductBudgetComponent, ProductXrefComponent, ProductLocationComponent, ProductRelStakeholderComponent,
        StakeHolderComponent, StakeHolderRoleComponent, StakeHolderAddressComponent, StakeHolderEmailComponent, StakeHolderPhoneComponent, StakeHolderRelProductComponent, StakeHolderOnHoldComponent,
        CodesMarketGroupComponent, CodesSystemCodeComponent, CodesGLItemComponent, CodesMarketListComponent, CodesMarketGroupMatrixComponent,
        SecurityRoleComponent, SecurityTabBandComponent, SecurityWindowComponent, SecurityApplicationComponent, SecurityUserComponent,
        CodesOtherItemComponent,
        FinancialGLSourceComponent, FinanciaTtblsTerritoryCodesComponent, FinancialGLCodesComponent, FinancialTblsTerrTypeCdsComponent, FinancialTblsLangCodesComponent, FinancialInterestRateComponent, FinancialDBLocationComponent,
        ApprovalQueueSetuprouteComponent, ApprovalQueueSetuprouteActivitiesComponent, FinancialTblsCurrencyRateComponent,
        NotificationsComponent, AdminComponent
    ],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule,
        ParisCommonModule, ParisDirectiveModule, FlyoffSearchModule, LoaderModule,
        RouterModule.forChild([
            { path: '', component: AdminComponent },
            { path: 'admin-product-detail', component: ProductDetailComponent },
            { path: 'admin-product-budget', component: ProductBudgetComponent },
            { path: 'admin-product-xref', component: ProductXrefComponent },
            { path: 'admin-product-location', component: ProductLocationComponent },
            { path: 'admin-product-rel-stkhol', component: ProductRelStakeholderComponent },
            { path: 'admin-stk-detail', component: StakeHolderComponent },
            { path: 'admin-stk-role', component: StakeHolderRoleComponent },
            { path: 'admin-stk-address', component: StakeHolderAddressComponent },
            { path: 'admin-stk-phone', component: StakeHolderPhoneComponent },
            { path: 'admin-stk-prod', component: StakeHolderRelProductComponent },
            { path: 'admin-stk-email', component: StakeHolderEmailComponent },
            { path: 'admin-stk-on-hold', component: StakeHolderOnHoldComponent },
            { path: 'admin-stk-email', component: StakeHolderEmailComponent },
            { path: 'admin-codes-mkt-group', component: CodesMarketGroupComponent },
            { path: 'admin-codes-sys-code', component: CodesSystemCodeComponent },
            { path: 'admin-codes-gl-item', component: CodesGLItemComponent },
            { path: 'admin-codes-mkt-list', component: CodesMarketListComponent },
            { path: "admin-codes-mkt-grp-mat", component: CodesMarketGroupMatrixComponent },
            { path: "admin-security-role", component: SecurityRoleComponent },
            { path: "admin-security-tab-band", component: SecurityTabBandComponent },
            { path: "admin-security-window", component: SecurityWindowComponent },
            { path: 'admin-security-appl', component: SecurityApplicationComponent },
            { path: 'admin-security-user', component: SecurityUserComponent },
            { path: 'admin-codes-other-item', component: CodesOtherItemComponent },
            { path: 'admin-fintbl-gl-src', component: FinancialGLSourceComponent },
            { path: 'admin-fintbl-terr-cd', component: FinanciaTtblsTerritoryCodesComponent },
            { path: 'admin-fintbl-gl-cd', component: FinancialGLCodesComponent },
            { path: 'admin-fintbl-terr-type', component: FinancialTblsTerrTypeCdsComponent },
            { path: 'admin-fintbl-lang-cd', component: FinancialTblsLangCodesComponent },
            { path: 'admin-fintbl-int-rate', component: FinancialInterestRateComponent },
            { path: 'admin-fintbl-db-loc', component: FinancialDBLocationComponent },
            { path: 'admin-appq-route', component: ApprovalQueueSetuprouteComponent },
            { path: 'admin-appq-route-activities', component: ApprovalQueueSetuprouteActivitiesComponent },
            { path: 'admin-fintbl-curr-rate', component: FinancialTblsCurrencyRateComponent },
            { path: 'notifications', component: NotificationsComponent }
        ])
    ],
    exports: [
        ProductDetailComponent, ProductBudgetComponent, ProductXrefComponent, ProductLocationComponent, ProductRelStakeholderComponent,
        StakeHolderComponent, StakeHolderRoleComponent, StakeHolderAddressComponent, StakeHolderEmailComponent, StakeHolderPhoneComponent, StakeHolderRelProductComponent, StakeHolderOnHoldComponent,
        CodesMarketGroupComponent, CodesSystemCodeComponent, CodesGLItemComponent, CodesMarketListComponent, CodesMarketGroupMatrixComponent,
        SecurityRoleComponent, SecurityTabBandComponent, SecurityWindowComponent, SecurityApplicationComponent, SecurityUserComponent,
        CodesOtherItemComponent,
        FinancialGLSourceComponent, FinanciaTtblsTerritoryCodesComponent, FinancialGLCodesComponent, FinancialTblsTerrTypeCdsComponent, FinancialTblsLangCodesComponent, FinancialInterestRateComponent, FinancialDBLocationComponent,
        ApprovalQueueSetuprouteComponent, ApprovalQueueSetuprouteActivitiesComponent, FinancialTblsCurrencyRateComponent,
        NotificationsComponent, AdminComponent
    ]
})
export class AdminModule { }
