using BusinessModelEntities.CommonEntity;
using DataAccessLayer.Common.DBEntities;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Common.Repositories
{

    public class HomeAccessRepository : GenericSPRepository<HomeAccessEntity, npc_sp_com_getsec_userapplid_processmgr_Result>, IHomeAccessRepository
    {
        public HomeAccessRepository() : base(CommonProcNames.HomeAccessRepository)
        {

        }

        protected override List<HomeAccessEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_userapplid_processmgr_Result> spResult)
        {
            List<HomeAccessEntity> objResultList = new List<HomeAccessEntity>();
            objResultList = (from a in spResult
                             select new HomeAccessEntity
                             {
                                 ApplicationId = a.application_id,
                                 PresentationOrder = a.presentation_order,
                                 ToAmt = a.toamt,
                                 PopupToAmount = a.popup_toamt,
                                 ApplicationDescription = a.application_desc
                             }).ToList();
            return objResultList;
        }
    }

    public class HomeAccessChildRepository : GenericSPRepository<HomeAccessChildEntity, npc_sp_com_gethomeaccess_processmgr_Result>, IHomeAccessChildRepository
    {
        public HomeAccessChildRepository() : base(CommonProcNames.HomeAccessChildRepository)
        {

        }

        protected override List<HomeAccessChildEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_gethomeaccess_processmgr_Result> spResult)
        {
            List<HomeAccessChildEntity> objResultList = new List<HomeAccessChildEntity>();
            objResultList = (from a in spResult
                             select new HomeAccessChildEntity
                             {
                                 ChildId = a.child_id,
                                 ImageFileName = a.image_file_nm,
                                 WindowTag = a.window_tag,
                                 WindowDescription = a.window_desc,
                                 PageName = a.page_nm
                             }).ToList();
            return objResultList;
        }
    }

    public class WindowAccessRepository : GenericSPRepository<WindowAccessEntity, npc_sp_com_get_winaccess_Result>, IWindowAccessRepository
    {
        public WindowAccessRepository() : base(CommonProcNames.WindowAccessRepository)
        {
        }

        protected override List<WindowAccessEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_get_winaccess_Result> spResult)
        {
            List<WindowAccessEntity> objResultList = new List<WindowAccessEntity>();
            objResultList = (from a in spResult
                             select new WindowAccessEntity
                             {
                                 PageName = a.page_nm,
                                 AllowView = a.view_ind,
                                 AllowInsert = a.insert_ind,
                                 AllowUpdate = a.update_ind,
                                 AllowDelete = a.delete_ind,
                                 AllowCopy = a.copy_ind
                             }).ToList();
            return objResultList;
        }
    }

    public class WindowAccessProMgrRepository : GenericSPRepository<WindowAccessEntity, npc_sp_com_getsec_win_processmgr_Result>, IWindowAccessProMgrRepository
    {
        public WindowAccessProMgrRepository() : base(CommonProcNames.WindowAccessProMgrRepository)
        {
        }

        protected override List<WindowAccessEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_win_processmgr_Result> spResult)
        {
            List<WindowAccessEntity> objResultList = new List<WindowAccessEntity>();
            objResultList = (from a in spResult
                             select new WindowAccessEntity
                             {
                                 PageName = a.window_desc,
                                 AllowView = a.view_ind,
                                 AllowInsert = a.insert_ind,
                                 AllowUpdate = a.update_ind,
                                 AllowDelete = a.delete_ind,
                                 AllowCopy = a.copy_ind
                             }).ToList();
            return objResultList;
        }
    }
    
    public class UserAppRoleRepository : GenericSPRepository<UserAppRoleEntity, npc_sp_com_getsec_userapplid_Result>, IUserAppRoleRepository
    {
        public UserAppRoleRepository() : base(CommonProcNames.UserAppRoleRepository)
        {
        }

        protected override List<UserAppRoleEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_userapplid_Result> spResult)
        {
            List<UserAppRoleEntity> objResultList = new List<UserAppRoleEntity>();
            objResultList = (from a in spResult
                             select new UserAppRoleEntity
                             {
                                 ApplicationId = a.application_id,
                                 PresentationOrder = a.presentation_order,
                                 ApplicationRoleId = a.application_role_id,
                                 ToAmt = a.toamt,
                                 PopupToAmt = a.popup_toamt,
                                 RoleDescription = a.role_desc,
                                 DepartmentCode = a.dept_cd,
                                 RoleId = a.role_id,
                                 MaskedId = a.pii_mask_ind
                             }).ToList();
            return objResultList;
        }
    }

    public class WindowAccessParisRepository : GenericSPRepository<WindowAccessEntity, npc_sp_com_getsec_win_paris_Result>, IWindowAccessParisRepository
    {
        public WindowAccessParisRepository() : base(CommonProcNames.WindowAccessParisRepository)
        {
        }

        protected override List<WindowAccessEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getsec_win_paris_Result> spResult)
        {
            List<WindowAccessEntity> objResultList = new List<WindowAccessEntity>();
            objResultList = (from a in spResult
                             select new WindowAccessEntity
                             {
                                 PageName = a.window_desc,
                                 AllowView = a.view_ind,
                                 AllowInsert = a.insert_ind,
                                 AllowUpdate = a.update_ind,
                                 AllowDelete = a.delete_ind,
                                 AllowCopy = a.copy_ind
                             }).ToList();
            return objResultList;
        }
    }

    public class WindowAccessResidualRepository : GenericSPRepository<WindowAccessEntity, npc_sp_com_getwin_access_Result>, IWindowAccessResidualRepository
    {
        public WindowAccessResidualRepository() : base(CommonProcNames.MenuSubMenuResidualRepository)
        {
        }

        protected override List<WindowAccessEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getwin_access_Result> spResult)
        {
            List<WindowAccessEntity> objResultList = new List<WindowAccessEntity>();
            objResultList = (from a in spResult
                             select new WindowAccessEntity
                             {
                                 WindowTag = a.window_tag,
                                 AllowView = a.vew_ind,
                                 AllowInsert = a.add_ind,
                                 AllowUpdate = a.edi_ind,
                                 AllowDelete = a.del_ind
                             }).ToList();
            return objResultList;
        }
    }
}
