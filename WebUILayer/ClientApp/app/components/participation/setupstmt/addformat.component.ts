import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
@Component({
    selector: 'addformat',
    templateUrl: './addformat.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class AddFormatComponent extends BaseComponent {
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input("windoFlag") windoFlag: any;
    @Input("searchModel") searchModel: any;
    @Input("rowNumber") rowNumber: any;
    @Input("columnSeqNbr") columnSeqNbr: any;
    @Input("rowSeqNbr") rowSeqNbr: any;
    @Input("toRowNumber") toRowNumber: any;
    @Input("toColumnSeqNbr") toColumnSeqNbr: any;
    private autoDataSource: AutoDataSource;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "Format";
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocompletes();
    }

    private setEntity() {
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.searchModel = JSON.parse(localStorage.getItem("selectedSetupStmtNode"));
            this.entity.windoFlag = this.windoFlag;
            this.entity.StmtId = this.searchModel.rootId;
            this.entity.flag = this.ActionFlags.Add;
            this.entity.rowNumber = this.columnSeqNbr == null ? this.rowNumber : this.rowSeqNbr;
            this.entity.columnSeqNbr = this.columnSeqNbr;
            this.entity.limitInd = (this.entity.rowNumber != null) ? this.entity.columnSeqNbr == null ? 1 : 0 : 2;
            this.entity.toRowNumber = this.toRowNumber;
            this.entity.toColumnSeqNbr = this.toColumnSeqNbr;
            if (this.entity.limitInd == 1 || this.entity.limitInd == 2)
                this.entity.toRowNumber = this.entity.toColumnSeqNbr = null;
        }
    }

    private fillAutocompletes() {
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'FONT', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'HORIZ_ALIGN', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'UNDERLINE_TYPE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'FONT_STYLE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'VERT_ALIGN', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'POINT_SIZE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'FONT COLOR', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'NUMBER_MASK', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.service.GetData({ LimitInd: this.entity.limitInd, StmtId: this.entity.StmtId, RowNumber: this.rowNumber, ColumnSeqNbr: this.columnSeqNbr, "windoFlag": this.windoFlag }, this.controllerName, ApiActionName.SearchDataForDetail)
        ]).subscribe(results => {
            this.autoDataSource.fontList = results[0].json();
            this.autoDataSource.horizontalList = results[1].json();
            this.autoDataSource.underlineList = results[2].json();
            this.autoDataSource.fontStyleList = results[3].json();
            this.autoDataSource.verticalList = results[4].json();
            this.autoDataSource.pointSizeList = results[5].json();
            this.autoDataSource.fontColorList = results[6].json();
            this.autoDataSource.numberMaskList = results[7].json();
            this.entity.addFormatEntity = results[8].json().entity.addFormatEntity;
            this.setAutocompleteDefaultValue();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onFontChange(value) {
        this.entity.addFormatEntity.FontCd = value ? value : null;
        this.entity.addFormatEntity.selectedFontData = this.getItemData(this.autoDataSource.fontList, value, null);
    }

    private onHorizontalChange(value) {
        this.entity.addFormatEntity.horizontalAlignmentCd = value ? value : null;
        this.entity.addFormatEntity.selectedHorizontalData = this.getItemData(this.autoDataSource.horizontalList, value, null);
    }

    private onUnderlineChange(value) {
        this.entity.addFormatEntity.underlineTypeCd = value ? value : null;
        this.entity.addFormatEntity.selectedUnderlineData = this.getItemData(this.autoDataSource.underlineList, value, null);
    }

    private onFontStyleChange(value) {
        this.entity.addFormatEntity.fontStyleCd = value ? value : null;
        this.entity.addFormatEntity.selectedFontStyleData = this.getItemData(this.autoDataSource.fontStyleList, value, null);
    }

    private onVerticalChange(value) {
        this.entity.addFormatEntity.verticalAlignmentCd = value ? value : null;
        this.entity.addFormatEntity.selectedVerticalData = this.getItemData(this.autoDataSource.verticalList, value, null);
    }

    private onPointSizeListChange(value) {
        this.entity.addFormatEntity.fontSizeCd = value ? value : null;
        this.entity.addFormatEntity.selectedPointSizeData = this.getItemData(this.autoDataSource.pointSizeList, value, null);
    }

    private onFontColorChange(value) {
        this.entity.addFormatEntity.fontColorCd = value ? value : null;
        this.entity.addFormatEntity.selectedFontColorData = this.getItemData(this.autoDataSource.fontColorList, value, null);
    }

    private onNumberMaskChange(value) {
        this.entity.addFormatEntity.maskCd = value ? value : null;
        this.entity.addFormatEntity.selectedNumberMaskData = this.getItemData(this.autoDataSource.numberMaskList, value, null);
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.entity.addFormatEntity = null;
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    setAutocompleteDefaultValue() {
        this.entity.addFormatEntity.selectedFontData = this.getItemData(this.autoDataSource.fontList, this.entity.addFormatEntity.fontCd, null);
        this.entity.addFormatEntity.selectedHorizontalData = this.getItemData(this.autoDataSource.horizontalList, this.entity.addFormatEntity.horizontalAlignmentCd, null);
        this.entity.addFormatEntity.selectedUnderlineData = this.getItemData(this.autoDataSource.underlineList, this.entity.addFormatEntity.underlineTypeCd, null);
        this.entity.addFormatEntity.selectedFontStyleData = this.getItemData(this.autoDataSource.fontStyleList, this.entity.addFormatEntity.fontStyleCd, null);
        this.entity.addFormatEntity.selectedVerticalData = this.getItemData(this.autoDataSource.verticalList, this.entity.addFormatEntity.verticalAlignmentCd, null);
        this.entity.addFormatEntity.selectedPointSizeData = this.getItemData(this.autoDataSource.pointSizeList, this.entity.addFormatEntity.fontSizeCd, null);
        this.entity.addFormatEntity.selectedFontColorData = this.getItemData(this.autoDataSource.fontColorList, this.entity.addFormatEntity.fontColorCd, null);
        this.entity.addFormatEntity.selectedNumberMaskData = this.getItemData(this.autoDataSource.numberMaskList, this.entity.addFormatEntity.maskCd, null);
        this.entity.addFormatEntity.wrapTextInd = "0";
    }

}

class Entity {
    windoFlag: string;
    stmtId: string;
    flag: any;
    rowNumber: any;
    columnSeqNbr: any;
    addFormatEntity: AddFormatEntity = new AddFormatEntity();
}

class AddFormatEntity {
    selectedFontData: string;
    selectedHorizontalData: string;
    selectedUnderlineData: string;
    selectedFontStyleData: string;
    selectedVerticalData: string;
    selectedPointSizeData: string;
    selectedFontColorData: string;
    selectedNumberMaskData: string;
    limitInd: string = "0";
    fontCd: any;
    horizontalAlignmentCd: any;
    underlineTypeCd: any;
    fontStyleCd: any;
    verticalAlignmentCd: any;
    fontSizeCd: any;
    fontColorCd: any;
    maskCd: any;
    wrapTextInd: string = "0";
}

class AutoDataSource {
    fontList: Array<ItemData>;
    horizontalList: Array<ItemData>;
    underlineList: Array<ItemData>;
    fontStyleList: Array<ItemData>;
    verticalList: Array<ItemData>;
    pointSizeList: Array<ItemData>;
    fontColorList: Array<ItemData>;
    numberMaskList: Array<ItemData>;
}