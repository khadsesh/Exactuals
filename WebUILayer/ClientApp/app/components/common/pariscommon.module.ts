import { NgModule, CommonModule, FormsModule, AngularDraggableModule, AngularSplitModule, HttpModule, TreeModule, AngularDualListBoxModule } from '../angular.component';
import { NgGridService } from '../../../providers/providers.component';
import { Subject } from 'rxjs/Subject';

import {
    InputsModule, ButtonsModule, DatePickerModule, TimePickerModule, DropDownsModule, GridModule, PDFModule, ExcelModule, LayoutModule,
    PopupModule, SortableModule, TreeViewModule, UploadModule, FileRestrictions,
    PDFExportModule, AutoCompleteModule, DialogModule
} from '../kendo.component';

import { LoaderModule } from '../common/loader.module';

import { AutocompleteListComponent } from './autocomplete.component';
import { SearchResetButtonPanelComponent } from "./searchresetbuttonpanel.component";
import { MultiselectComponent } from './multiselect.component';
import { DatepickerComponent } from './datepicker.component';
import { TimePickerComponent } from './timepicker.component';
import { GridViewComponent } from './gridview.component';
import { GridViewComplexComponent } from './gridviewcomplex.component';
import { SubGridComponent } from './subgrid.component';
import { ButtonPanelComponent } from './buttonpanel.component';
import { ButtonComponent } from './button.component';
import { CheckboxComponent } from './checkbox.component';
import { SaveCancelButtonPanelComponent } from "./savecancelbuttonpanel.component";
import { ItemTemplateComponent } from './itemTemplate.component';
import { TreeViewComponent } from './treeview.component';
import { MasktextboxComponent } from './masktextbox.component';
import { DualListViewComponent } from './duallistview.component';
import { AuditDetailComponent } from './auditdetail.component';
import { ProductNameComponent } from './productname.component';
import { StackholderNameComponent } from './stackholdername.component';
import { CodesGLSearchComponent } from './codesglsearch.component';
import { ComboboxComponent } from './Combobox.Component';
import { TerritoryCodesComponent } from './territorycodes.component';

import { ProductSearchDetailComponent } from "./productsearchdetail.component";
import { TreeViewKendoComponent } from "./treeviewkendo.component";
import { FileUploadComponent } from './fileupload.component';
import { MinusSignToParens, wordInitials } from './custompipe';
import { ReportTemplateComponent } from './reporttemplate.component';
import { NgSortColumnComponent } from './ngsortcolumn.component';
import { NgFilterComponent } from './ngfilter.component';
import { ContextMenuComponent } from "./contextmenu.component";
import { DeleteCancelButtonPanelComponent } from "./deletecancelbuttonpanel.component";
import { ShortCutKeysPanel } from "./shortcutkeyspanel.component";
import { WalkthroughComponent } from "./walkthrough.component";
import { GridViewDraggableComponent } from "./gridviewdraggable.component";
import { GridViewComplexDraggableComponent } from "./gridviewcomplexdraggable.component";
import { DropdownListComponent } from './dropdown.component';

@NgModule({
    providers: [NgGridService],
    declarations: [
        AutocompleteListComponent, SearchResetButtonPanelComponent, MultiselectComponent, DatepickerComponent, TimePickerComponent, GridViewComponent, GridViewComplexComponent, SubGridComponent, ButtonPanelComponent, ButtonComponent,
        CheckboxComponent, SaveCancelButtonPanelComponent, ItemTemplateComponent, TreeViewComponent, MasktextboxComponent, DualListViewComponent, AuditDetailComponent,
        ProductNameComponent, StackholderNameComponent, CodesGLSearchComponent, ComboboxComponent,
        TerritoryCodesComponent,
        ProductSearchDetailComponent, TreeViewKendoComponent, FileUploadComponent,
        ReportTemplateComponent, NgSortColumnComponent, NgFilterComponent,
        MinusSignToParens, wordInitials, ContextMenuComponent, DeleteCancelButtonPanelComponent,
        ShortCutKeysPanel, WalkthroughComponent, GridViewDraggableComponent, GridViewComplexDraggableComponent ,DropdownListComponent
    ],
    entryComponents: [DatepickerComponent, TimePickerComponent],
    imports: [
        InputsModule, HttpModule, FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, TimePickerModule, DropDownsModule, GridModule, PDFModule, ExcelModule, LayoutModule, UploadModule,
        AngularDualListBoxModule, PopupModule, SortableModule, TreeViewModule,
        PDFExportModule, AutoCompleteModule, DialogModule, TreeModule,
        LoaderModule
    ],
    exports: [
        AutocompleteListComponent, SearchResetButtonPanelComponent, MultiselectComponent, DatepickerComponent, TimePickerComponent, GridViewComponent, GridViewComplexComponent, SubGridComponent, ButtonPanelComponent, ButtonComponent,
        CheckboxComponent, SaveCancelButtonPanelComponent, ItemTemplateComponent, TreeViewComponent, MasktextboxComponent, DualListViewComponent, AuditDetailComponent,
        ProductNameComponent, StackholderNameComponent, CodesGLSearchComponent, ComboboxComponent,
        TerritoryCodesComponent,
        ProductSearchDetailComponent, TreeViewKendoComponent, FileUploadComponent,
        ReportTemplateComponent, NgSortColumnComponent, NgFilterComponent,
        MinusSignToParens, wordInitials, ContextMenuComponent, DeleteCancelButtonPanelComponent, ShortCutKeysPanel, WalkthroughComponent
        , GridViewDraggableComponent, GridViewComplexDraggableComponent,DropdownListComponent
    ]
})

export class ParisCommonModule { }