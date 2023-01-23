using BusinessModelEntities.CommonEntity;
using DataAccessLayer.Common.DBEntities;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Common.Repositories
{

    public class MenuSubMenuRepository : GenericSPRepository<MenuEntity, npc_sp_com_gethomeaccess_Result>, IMenuSubMenuRepository
    {
        public MenuSubMenuRepository() : base(CommonProcNames.MenuSubMenuRepository)
        {

        }

        protected override List<MenuEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_gethomeaccess_Result> spResult)
        {
            List<MenuEntity> objResultList = new List<MenuEntity>();
            objResultList = (from a in spResult
                             select new MenuEntity
                             {
                                 ChildId = a.child_id,
                                 ImageFileName = a.image_file_nm,
                                 WindowTag = a.window_tag,
                                 WindowDescription = a.window_desc,
                                 PageName = a.page_nm,
                                 SearchPageName = a.search_page_nm,
                                 DetailPageName = a.detail_page_nm,
                                 NextWindowId = a.next_window_id
                             }).ToList();
            return objResultList;
        }
    }

    public class MenuSubMenuResidualRepository : GenericSPRepository<MenuEntity, npc_sp_com_getwin_access_Result>, IMenuSubMenuResidualRepository
    {
        public MenuSubMenuResidualRepository() : base(CommonProcNames.MenuSubMenuResidualRepository)
        {

        }

        protected override List<MenuEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getwin_access_Result> spResult)
        {
            List<MenuEntity> objResultList = new List<MenuEntity>();
            objResultList = (from a in spResult
                             select new MenuEntity
                             {
                                 WindowTag = a.tab_tag,
                                 WindowDescription = a.tab_desc,
                                 PageName = a.aspx_file_nm,
                                 DetailPageName = a.tab_text,
                                 ImageFileName = a.tab_tag,
                                 Routelink = a.sort
                             }).ToList();
            return objResultList;
        }
    }
}
