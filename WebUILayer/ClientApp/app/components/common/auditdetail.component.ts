import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'auditdetail',
    template: require('./auditdetail.component.html'),
    styles: [require('./auditdetail.component.css')]
})
export class AuditDetailComponent  {       
    @Input('CreatedBy') CreatedBy;
    @Input('CreatedOn') CreatedOn;
    @Input('ModifiedBy') ModifiedBy;
    @Input('ModifiedOn') ModifiedOn;
   
}

