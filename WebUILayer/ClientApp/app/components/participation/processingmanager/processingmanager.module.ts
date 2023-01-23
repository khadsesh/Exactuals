import { NgModule, CommonModule, RouterModule, Routes, Router, FormsModule, AngularDraggableModule, AngularSplitModule } from '../../angular.component';
import { InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule } from '../../kendo.component';

import { ParisCommonModule } from '../../common/pariscommon.Module';
import { FlyoffSearchModule } from './../../flyoffsearch/flyoffsearch.module'
import { LoaderModule } from '../../common/loader.module';
import { BlackoutWindowsComponent } from "../processingmanager/blackoutWindows/blackoutwindows.component";
import { ContractGroupPriorityComponent } from "../processingmanager/contractgrouppriority/contractgrouppriority.component";
import { ProcessingQueueComponent } from "../processingmanager/processingqueue/processingqueue.component";
import { ProcessingQueueHistoryComponent } from "../processingmanager/processingqueuehistory/processingqueuehistory.component";
import { ProMgrRouteApprovalComponent } from "../processingmanager/routeapproval/routeapproval.component";
import { PrintStatementComponent } from '../processingmanager/printestatements/printestatements.component';
import { DeliveryManagerComponent } from '../processingmanager/deliverymanager/deliverymanager.component';
import { ParisDirectiveModule } from "../../../directives/parisdirective.module";
import { PaymentJobsComponent } from "../processingmanager/paymentjobs/paymentjobs.component";

@NgModule({
    declarations: [
        BlackoutWindowsComponent, ContractGroupPriorityComponent, ProcessingQueueComponent, ProcessingQueueHistoryComponent, DeliveryManagerComponent,
        ProMgrRouteApprovalComponent, PrintStatementComponent, PaymentJobsComponent,
    ],
    imports: [
        FormsModule, CommonModule, AngularSplitModule, AngularDraggableModule,
        InputsModule, ButtonsModule, DatePickerModule, DialogModule, ExcelModule, GridModule, AutoCompleteModule, PDFExportModule,
        ParisCommonModule, ParisDirectiveModule, FlyoffSearchModule, LoaderModule, 
        RouterModule.forChild([            
            { path: 'promgr-processing-queue', component: ProcessingQueueComponent },
            { path: 'promgr-processing-queue-history', component: ProcessingQueueHistoryComponent },
            { path: 'promgr-blackout-windows', component: BlackoutWindowsComponent },
            { path: 'promgr-contract-group-priority', component: ContractGroupPriorityComponent },
            { path: 'promgr-route-approval', component: ProMgrRouteApprovalComponent },
            { path: 'print-e-statements', component: PrintStatementComponent },
            { path: 'delivery-manager', component: DeliveryManagerComponent },
            { path: 'payment-jobs', component: PaymentJobsComponent },
        ])
    ],
    exports: []
})
export class ProcessingManagerModule { }
