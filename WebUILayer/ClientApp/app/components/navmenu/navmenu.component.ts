import { Component, AfterViewInit, NgZone, ViewContainerRef, EventEmitter, Output, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { GlobalSettings } from '../../config/global-settings';
import { BaseComponent } from '../common/base.component';
import { ToasterType, ApplicationId } from '../common/constants';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import *  as $ from 'jquery';

@Component({
    selector: 'nav-menu',
    templateUrl: './navmenu.component.html',
    styleUrls: ['./navmenu.component.css'],
    encapsulation: ViewEncapsulation.None
})
export class NavMenuComponent extends BaseComponent {
    public menus: any[];
    public copyWindowAccess: any[];
    private defaultroute: string;
    favouriteList: Array<any>;
    @Output() handleSideBarToggle = new EventEmitter<boolean>();
    private helpContent: any = {
        title: "Set Favorites",
        content: ["Provision to add favorite screens in the 'My favorite' list w.r.t user for the selected module.", "Convenient, to set frequently visited screens as 'My favorites' there by avoiding traversal through multiple menu items. E.g. FCA director can set a maximum of 10 screens as favorites for individual business module."],
        videoUrl: "/dist/Favourites.mp4"
    }

    constructor(public globalSettings: GlobalSettings, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.aservice.GetMenuSubMenu().subscribe(result => {
            if (result.json().message.status) {
                this.menus = result.json().entity.menus;
                if (this.menus) {
                    this.favouriteList = result.json().entity.favoriteMenus;
                    this.copyWindowAccess = result.json().entity.lstCopyWindowAccess != null ? result.json().entity.lstCopyWindowAccess.mappingDetails : null;
                    this.globalSettings.routeWinIdMapping = [];
                    this.menus.forEach((lmenu) => {
                        this.GetSubmenuDetails(lmenu);
                    });
                    if (this.globalSettings.selectedModuleAppIdFromLandingPage == ApplicationId.RESIDUALS)
                        this.appendChildRouteMappingsResiduals(this.globalSettings);
                    if (result.json().entity.defaultRoute != null) {
                        this.globalSettings.currentScreen.parentIndex = result.json().entity.defaultRoute.parentIndex;
                        this.globalSettings.currentScreen.routelink = result.json().entity.defaultRoute.routelink;
                        this.globalSettings.currentScreen.nextWindowIdEncrypted = result.json().entity.defaultRoute.nextWindowIdEncrypted;
                        this.globalSettings.savedDefaultScreen.parentIndex = result.json().entity.defaultRoute.parentIndex;
                        this.globalSettings.savedDefaultScreen.routelink = result.json().entity.defaultRoute.routelink;
                        this.globalSettings.savedDefaultScreen.nextWindowIdEncrypted = result.json().entity.defaultRoute.nextWindowIdEncrypted;
                    }
                    else {
                        this.globalSettings.currentScreen.parentIndex = 0;
                        this.globalSettings.currentScreen.routelink = "/home";
                        this.globalSettings.currentScreen.nextWindowIdEncrypted = null;
                    }

                    this.globalSettings.winTagId = this.controllerurlMapper.find(i => i.itemURL === this.globalSettings.currentScreen.routelink).winTagId;
                    this.globalSettings.winTagDesc = this.controllerurlMapper.find(i => i.itemURL === this.globalSettings.currentScreen.routelink).winTagDesc;
                    this.globalSettings.screenNotInUse = this.controllerurlMapper.find(i => i.itemURL === this.globalSettings.currentScreen.routelink).screenNotInUse;

                    this.defaultroute = '/' + this.globalSettings.currentScreen.routelink;
                    this.isLoading = false;
                    this.globalSettings.showMenu = true;
                    this.zone.run(() =>
                        this._router.navigate([this.defaultroute]));

                    setTimeout(() => {
                        this.findMenuItem();
                    }, 50);
                }
            } else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        }, errData => { });
    }

    ngAfterViewInit() {
        this.handleSideBarToggle.emit(false);
        $(document).off("click", "#accordian a").on("click", "#accordian a", function () {
            var link = $(this);
            var closest_ul = link.closest("ul");
            var parallel_active_links = closest_ul.find(".active")
            var closest_li = link.closest("li");
            var link_status = closest_li.hasClass("active");
            var count = 0;

            closest_ul.find("ul").slideUp(function () {
                if (++count == closest_ul.find("ul").length)
                    parallel_active_links.removeClass("active");
            });

            if (!link_status) {
                closest_li.children("ul").slideDown();
                closest_li.addClass("active");
            }
        });

        $(document).off("click", ".cls-favourite h3 + ul li a").on("click", ".cls-favourite h3 + ul li a", function () {
            var favCurrentUrl = $(this).attr('href');
            $(this).addClass("active").closest("li").find("a").removeClass("active");
            $('#accordian  ul:eq(0) > li > ul li').each(function () {
                if ($(this).find("a").attr('href') == favCurrentUrl) {
                    $(this).addClass("link-active").closest("ul").css("display", "block").closest("li").addClass("active").siblings("li").removeClass("active link-active");
                    $(this).closest("ul").closest("li").siblings("li").find("ul").css("display", "none");
                    return false;
                }
            });
            $("[class*='sub-sub-group']").each(function () {
                if ($(this).hasClass("link-active")) {
                    $(this).addClass("active").closest("ul").css("display", "block").closest("li").addClass("active").closest("ul").css("display", "block").closest("li").addClass("active");
                    $(this).closest("ul").closest("li").closest("ul").closest("li").siblings("li").removeClass("active link-active").find("ul").css("display", "none");
                }
            });
        });
    }

    public findMenuItem() {
        $("[class*='sub-sub-group']").each(function () {
            if ($(this).hasClass("link-active")) {
                $(this).addClass("active").closest("ul").css("display", "block").closest("li").addClass("active").closest("ul").css("display", "block").closest("li").addClass("active");
            }
        });
    }

    addToFavourite(e, menuitem: any, idx) {
        if (menuitem.isFavourite) {
            menuitem.isFavourite = false;
            var indexOfStevie = this.favouriteList.findIndex(i => i.customTitle === menuitem.customTitle);
            this.favouriteList.splice(indexOfStevie, 1);
        }
        else {
            menuitem.isFavourite = true;
            if (this.favouriteList != null)
                this.favouriteList.push(menuitem);
            else {
                this.favouriteList = new Array();
                this.favouriteList.push(menuitem);
            }
        }
        if (this.favouriteList.length <= 10) {
            this.aservice.SetFavourites({ "preferenceKey": this.UserPreferences.FavouritesDefinition, "preferenceValue": this.favouriteList }).subscribe(result => {
            });
        }
        else {
            this.showToastrMessage("You cannot add more than ten screens in your Favorites box", "Warning", ToasterType.Warning);
            this.isLoading = false;
            menuitem.isFavourite = false;
            var indexOfStevie = this.favouriteList.findIndex(i => i.customTitle === menuitem.customTitle);
            this.favouriteList.splice(indexOfStevie, 1);
        }
    }

    setDefaultScreenParam(index, routelink, nextWindowIdEncrypted) {
        this.globalSettings.currentScreen.parentIndex = index;
        this.globalSettings.currentScreen.routelink = routelink;
        this.globalSettings.currentScreen.nextWindowIdEncrypted = nextWindowIdEncrypted;
        this.globalSettings.winTagId = this.controllerurlMapper.find(i => i.itemURL === routelink).winTagId;
        this.globalSettings.winTagDesc = this.controllerurlMapper.find(i => i.itemURL === routelink).winTagDesc;
        this.globalSettings.screenNotInUse = this.controllerurlMapper.find(i => i.itemURL === routelink).screenNotInUse;
        
        if (this.globalSettings.selectedModuleAppIdFromLandingPage == ApplicationId.Participation) {
            let clearTemplateLocalStorageForRoute = ['/participation/setup-contract', '/participation/setup-stmt', '/participation/setup-adjustments', '/participation/setup-footnotes', '/participation/statements-process-statements', '/participation/stmt-view-print', '/participation/stmt-chng-calc-reason','/participation/route-history']
            if (clearTemplateLocalStorageForRoute.find(d => d == routelink) != null) {
                let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
                if (selectedContractGroup && selectedContractGroup.groupId == 0) {
                    localStorage.removeItem("selectedContractGroup");
                    localStorage.removeItem("selectedNode");
                    localStorage.removeItem("selectedSetupStmtNode");
                    localStorage.removeItem("selectedSetupStmtItemHierarchy");     
                    localStorage.removeItem("adjustmentReportMetadata");
                }
            }
        }
    }

    gotoHome() {
        this.globalSettings.winTagId = '';
        this.globalSettings.winTagDesc = '';
        this.globalSettings.screenNotInUse = false;
        this.zone.run(() =>
            this._router.navigate(['/home']));
    }

    private GetSubmenuDetails(lmenu: any) {
        if (lmenu.subMenu)
            lmenu.subMenu.forEach((subtab) => {
                this.globalSettings.routeWinIdMapping.push({ routeLink: subtab.routelink, winid: subtab.nextWindowId, winidencrypted: subtab.nextWindowIdEncrypted, buttonpanelaccess: null, pageName: null });
                if (this.copyWindowAccess) {
                    let dtl = this.copyWindowAccess.find(i => i.mainWindowRoute == subtab.routelink);
                    if (dtl) {
                        dtl.childWindowRoutes.forEach((childRouteLink) => {
                            this.globalSettings.routeWinIdMapping.push({ routeLink: childRouteLink, winid: subtab.nextWindowId, winidencrypted: subtab.nextWindowIdEncrypted, buttonpanelaccess: null, pageName: null });
                        })
                    }
                }
                if (subtab.subMenu)
                    this.GetSubmenuDetails(subtab);
            });
    }

    toggleMenuOverLay() {
        this.handleSideBarToggle.emit(true);
    }

    selectedMenu() {
        this.handleSideBarToggle.emit(true);
    }
}