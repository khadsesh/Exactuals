using BusinessModelEntities.CommonEntity;
using DataAccessLayer.Common.DBEntities;

namespace DataAccessLayer.Common.Interfaces
{
    public interface IMenuSubMenuRepository : IGenericSPRepository<MenuEntity, npc_sp_com_gethomeaccess_Result> { }
    public interface IMenuSubMenuResidualRepository : IGenericSPRepository<MenuEntity, npc_sp_com_getwin_access_Result> { }    
}

