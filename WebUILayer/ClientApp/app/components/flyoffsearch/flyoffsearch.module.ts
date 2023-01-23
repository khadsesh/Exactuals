import { NgModule, CommonModule, FormsModule, AngularDraggableModule, AngularSplitModule } from '../angular.component';
import { ParisCommonModule } from '../common/pariscommon.Module'
import { ParisDirectiveModule } from './../../directives/parisdirective.module';
import { LoaderModule } from '../common/loader.module';
import { DialogModule, ExcelModule } from '../kendo.component';

import { CalendarSearchComponent } from './calendarsearch.component'
import { ContractGroupSearchComponent } from "./contractgroupsearch.component";
import { ContractSearchComponent } from "./contractsearch.component";
import { DataSourceOriginSearchComponent } from './datasourceoriginsearch.component';

import { GLItemCodeSearchComponent } from './glitemcodesearch.component';
import { GLSearchComponent } from "./glsearch.component";
import { ProductSearchFlyoffComponent } from "./productsearchflyoff.component";
import { RevenueExpenseLicenseSearchComponent } from './revenueexpenselicensesearch.component';
import { RevenueExpenseTitleSearchComponent } from './revenueexpensetitlesearch.component'

import { SecurityWindowSearchComponent } from "./securitywindowsearch.component";
import { SourceStatusDetailSearchComponent } from "./sourcestatusdetailsearch.component";
import { StakeholderSearchComponent } from "./stakeholdersearch.component";
import { SupervisorSearchComponent } from './supervisorsearch.component';
import { TerritoryCodeSearchComponent } from "./territorycodesearch.component";
import { StakeholderAddressListComponent } from './stakeholderaddresslist.component';
import { StatementSearchComponent } from './statementsearch.component';
import { TerritorySearchComponent } from './territorysearch.component';
import { EventCodeSearchComponent } from './eventcodesearch.component';
import { TemplateTerritorySearchComponent } from "./templateterritorysearch.component";
import { LayoutItemSearchComponent } from "./layoutitemsearch.component";
import { PayeeSearchComponent } from './payeesearch.component';
import { SelectionNumbersSearchComponent } from './selectionnumberssearch.component';
import { MarketSelectionSearchComponent } from "./marketselectionsearch.component";

@NgModule({
    imports: [
        CommonModule, FormsModule, AngularDraggableModule, AngularSplitModule,
        DialogModule, ExcelModule,
        ParisCommonModule, ParisDirectiveModule,
        LoaderModule,
    ],
    declarations: [
        CalendarSearchComponent, ContractGroupSearchComponent, ContractSearchComponent, StakeholderSearchComponent, SecurityWindowSearchComponent, GLItemCodeSearchComponent, SupervisorSearchComponent,
        SourceStatusDetailSearchComponent, GLSearchComponent, ProductSearchFlyoffComponent, RevenueExpenseTitleSearchComponent, TerritoryCodeSearchComponent,
        DataSourceOriginSearchComponent, RevenueExpenseLicenseSearchComponent, StakeholderAddressListComponent, StatementSearchComponent, TerritorySearchComponent, EventCodeSearchComponent,
        TemplateTerritorySearchComponent, LayoutItemSearchComponent, PayeeSearchComponent, SelectionNumbersSearchComponent, MarketSelectionSearchComponent
    ],
    exports: [
        CalendarSearchComponent, ContractGroupSearchComponent, ContractSearchComponent, StakeholderSearchComponent, SecurityWindowSearchComponent, GLItemCodeSearchComponent, SupervisorSearchComponent,
        SourceStatusDetailSearchComponent, GLSearchComponent, ProductSearchFlyoffComponent,
        RevenueExpenseTitleSearchComponent, TerritoryCodeSearchComponent, DataSourceOriginSearchComponent, RevenueExpenseLicenseSearchComponent, StakeholderAddressListComponent, StatementSearchComponent, TerritorySearchComponent, EventCodeSearchComponent,
        TemplateTerritorySearchComponent, LayoutItemSearchComponent, PayeeSearchComponent, SelectionNumbersSearchComponent, MarketSelectionSearchComponent
    ]
})

export class FlyoffSearchModule { }