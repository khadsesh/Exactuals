using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
   public interface IFinancialGLSourceRepository : IGenericSPRepository<FinancialGLSourceEntity, npc_sp_com_getgl_srclst_Result> { }
    public interface IFinancialGLSourceDetailRepository : IGenericSPRepository<FinancialGLSourceEntity, npc_sp_com_getgl_srcdetail_Result> { }
    public interface IFinancialGLSourceAUDRepository : IGenericSPRepository<FinancialGLSourceEntity, npc_sp_com_updgl_srcdetail_Result> { }
}
