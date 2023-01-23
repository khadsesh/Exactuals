using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.CommonEntity;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Common
{
    public interface IBLHomeAccess
    {
        List<HomeAccessEntity> GetHomeAccess(HomeAccessEntity SearchContext, ExceptionMessage message);
        UserAppRoleEntity GetUserAppRole(UserAppRoleEntity SearchContext, ExceptionMessage message);
    }

    public interface IBLWindowAccess
    {
        MainViewModel<WindowAccessEntity> GetWindowAccess(WindowAccessEntity SearchContext, ExceptionMessage message);
    }
}
