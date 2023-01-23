using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.CommonEntity;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace BusinessLayer.Common
{
    public class BLMenuSubMenu : IBLMenuSubMenu
    {
        private readonly IMenuSubMenuRepository _menuSubMenu;
        private readonly IMenuSubMenuResidualRepository _menuSubMenuResidual;
        public BLMenuSubMenu(IMenuSubMenuRepository menuSubMenu, IMenuSubMenuResidualRepository menuSubMenuResidual)
        {
            _menuSubMenu = menuSubMenu;
            _menuSubMenuResidual = menuSubMenuResidual;
        }

        public List<MenuEntity> GetMenuSubMenu(MenuEntity searchContext, ExceptionMessage message)
        {
            List<MenuEntity> objMainMenu = new List<MenuEntity>();
            int? val = null;
            if (searchContext.ApplicationId == (int)BusinessUtilities.ApplicationId.RESIDUALS)
            {
                objMainMenu = GetMenuDataResidual(searchContext.UserId, "primarytab", "NPRS0000", message);
                Parallel.ForEach(objMainMenu, (menuItem) =>
              {
                  menuItem.SubMenu = GetMenuDataResidual(searchContext.UserId, "secondarytab", menuItem.WindowTag, message);
                  menuItem.HasMultiLevelSubMenu = false;
              });
            }
            else
            {
                objMainMenu = GetMenuData(searchContext.UserId, searchContext.ApplicationRoleId, val, message);
                Parallel.ForEach(objMainMenu, (menuItem) =>
              {
                  menuItem.SubMenu = GetMenuData(searchContext.UserId, searchContext.ApplicationRoleId, menuItem.ChildId, message);
                  menuItem.HasMultiLevelSubMenu = false;
                  if (searchContext.ApplicationId == (int)BusinessUtilities.ApplicationId.DataStaging)
                  {
                      foreach (MenuEntity submenu in menuItem.SubMenu.Where(o => string.IsNullOrEmpty(o.SearchPageName) == true).ToList())
                      {
                          submenu.SubMenu = GetMenuData(searchContext.UserId, searchContext.ApplicationRoleId, submenu.ChildId, message);
                          menuItem.HasMultiLevelSubMenu = submenu.HasMultiLevelSubMenu = (submenu.SubMenu.Count > 0);
                      }
                  }
              });
            }
            return objMainMenu;
        }

        private List<MenuEntity> GetMenuData(string userId, int applicationRoleId, int? searchWindowId, ExceptionMessage message)
        {
            object objparams = new { @PUserId = userId, @PApplId = applicationRoleId, @PSearchWindowId = searchWindowId };
            MainViewModel<MenuEntity> ModelData = _menuSubMenu.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        private List<MenuEntity> GetMenuDataResidual(string userId, string action, string tag, ExceptionMessage message)
        {
            object objparams = new { @system_userid = userId, @action = action, @tag = tag };
            MainViewModel<MenuEntity> ModelData = _menuSubMenuResidual.GetSPData(objparams, message);
            if (tag == "NPRS0008")
                return ModelData.EntityList.Where(d => d.PageName.ToLower() != "resprchvallocation.aspx" && d.PageName.ToLower() != "resprcpaytv.aspx").ToList();
            else
                return ModelData.EntityList;
        }
    }
}
