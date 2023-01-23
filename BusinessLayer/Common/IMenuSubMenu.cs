using BusinessModelEntities.CommonEntity;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Common
{
    public interface IBLMenuSubMenu
    {
        List<MenuEntity> GetMenuSubMenu(MenuEntity SearchContext, ExceptionMessage message);
    }
}
