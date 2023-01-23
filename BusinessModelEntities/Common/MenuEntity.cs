using BusinessModelEntities.BaseEntities;
using System.Collections.Generic;

namespace BusinessModelEntities.CommonEntity
{
    public class MenuBaseEntiy : BaseEntity
    {
        public int ChildId { get; set; }
        public string ImageFileName { get; set; }
        public string WindowTag { get; set; }
        public string WindowDescription { get; set; }
        public string PageName { get; set; }
        public string SearchPageName { get; set; }
        public string DetailPageName { get; set; }
        public int NextWindowId { get; set; }
        public string NextWindowIdEncrypted { get; set; }
        public string Routelink { get; set; }
        public bool IsFavourite { get; set; }

        public string CustomTitle { get; set; }

    }
    public class MenuEntity : MenuBaseEntiy
    {
        public string UserId { get; set; }
        public int ApplicationId { get; set; }
        public int SearchWindowId { get; set; }
        public bool HasMultiLevelSubMenu { get; set; }
        public int ApplicationRoleId { get; set; }
        public List<MenuEntity> SubMenu;
    }

    public class UserfavouriteMenus
    {
        public string preferenceKey { get; set; }
        public List<MenuEntity> preferenceValue { get; set; }
    }
    public class UserDefaultScreen
    {
        public int parentIndex { get; set; }
        public string routelink { get; set; }
        public string nextWindowIdEncrypted { get; set; }
    }

    public class NavMenu
    {
        public List<MenuEntity> Menus { get; set; }
        public List<MenuEntity> FavoriteMenus;
        public DefaultScreen DefaultRoute { get; set; }
        public CopyWindowAccess lstCopyWindowAccess { get; set; }
    }

    public class DefaultScreen
    {
        public int ParentIndex { get; set; }
        public string Routelink { get; set; }
        public string NextWindowIdEncrypted { get; set; }
    }
    public class CopyWindowAccess
    {
        public int ModuleId { get; set; }
        public List<CopyWindowAccessMapping> MappingDetails { get; set; }
    }
    public class CopyWindowAccessMapping
    {
        public string MainWindowRoute { get; set; }
        public string[] ChildWindowRoutes { get; set; }
    }
}
