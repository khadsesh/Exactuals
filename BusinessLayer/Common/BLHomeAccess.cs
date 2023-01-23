using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.CommonEntity;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace BusinessLayer.Common
{
    public class BLHomeAccess : IBLHomeAccess
    {
        private readonly IHomeAccessRepository _homeAccess;
        private readonly IHomeAccessChildRepository _homeAccessChild;
        private readonly IUserAppRoleRepository _UserAppRole;
        public BLHomeAccess(IHomeAccessRepository homeAccess, IHomeAccessChildRepository homeAccessChild, IUserAppRoleRepository userAppRole)
        {
            _homeAccess = homeAccess;
            _homeAccessChild = homeAccessChild;
            _UserAppRole = userAppRole;
        }



        public List<HomeAccessEntity> GetHomeAccess(HomeAccessEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @PUserId = searchContext.UserId };
            MainViewModel<HomeAccessEntity> objModelData = _homeAccess.GetSPData(objparams, true, message);
            MainViewModel<HomeAccessChildEntity> objData = null;
            Parallel.ForEach(objModelData.EntityList, (menuItem) =>
             {
                 objparams = new { @PUserId = searchContext.UserId, @PApplId = menuItem.ApplicationId, @PSearchWindowId = System.DBNull.Value };
                 objData = _homeAccessChild.GetSPData(objparams, true, message);
                 menuItem.ChildMenu = objData.EntityList.Where(o => string.IsNullOrEmpty(o.PageName) == false).ToList();
                 if (menuItem.ChildMenu.Count == 0)
                 {
                     menuItem.ChildMenu.Add(new HomeAccessChildEntity { WindowDescription = menuItem.ApplicationDescription, ChildId = menuItem.ApplicationId });
                 }
                 foreach (var item in menuItem.ChildMenu)
                 {
                     item.Routelink = "/home";
                 }
             });
            return objModelData.EntityList;
        }

        public UserAppRoleEntity GetUserAppRole(UserAppRoleEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @PUserId = searchContext.UserId };
            MainViewModel<UserAppRoleEntity> objModelData = _UserAppRole.GetSPData(objparams, true, message);
            return objModelData != null ? objModelData.EntityList.Where(o => o.ApplicationId == searchContext.ApplicationId).FirstOrDefault() : null;
        }
    }


    public class BLWindowAccess : IBLWindowAccess
    {
        private readonly IWindowAccessRepository _windowAccess;
        private readonly IWindowAccessProMgrRepository _windowAccessProMgr;
        private readonly IWindowAccessParisRepository _windowAccessParis;
        private readonly IWindowAccessResidualRepository _windowAccessResiduals;

        public BLWindowAccess(IWindowAccessRepository windowAccess, IWindowAccessProMgrRepository windowAccessProMgr, IWindowAccessParisRepository windowAccessParis, IWindowAccessResidualRepository windowAccessResiduals)
        {
            _windowAccess = windowAccess;
            _windowAccessProMgr = windowAccessProMgr;
            _windowAccessParis = windowAccessParis;
            _windowAccessResiduals = windowAccessResiduals;
        }

        public MainViewModel<WindowAccessEntity> GetWindowAccess(WindowAccessEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.ApplicationId == (int)BusinessUtilities.ApplicationId.RESIDUALS)
            {
                object objparams = new { @system_userid = searchContext.UserId, @action = "windowaccess", @tag = searchContext.WindowTag };
                return _windowAccessResiduals.GetSPData(objparams, message);
            }
            else
            {
                if (searchContext.PageName == null)
                {
                    object objparams = new { @PApplRoleId = searchContext.ApplicationRoleId, @Pwinid = searchContext.WindowId };
                    return _windowAccess.GetSPData(objparams, true, message);
                }
                else if (searchContext.ApplicationId == (int)BusinessUtilities.ApplicationId.ProcessingManager)
                {
                    object objparams = new { @PApplid = searchContext.ApplicationId, @PUserId = searchContext.UserId, @PWinDesc = searchContext.PageName };
                    return _windowAccessProMgr.GetSPData(objparams, message);
                }
                else
                {
                    object objparams = new { @PApplDesc = searchContext.ApplicationId == (int)BusinessUtilities.ApplicationId.Participation ? "PARTICIPATIONS" : null, @PUserId = searchContext.UserId, @PWinDesc = searchContext.PageName };
                    return _windowAccessParis.GetSPData(objparams, message);
                }
            }
        }
    }
}
