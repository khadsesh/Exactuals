using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
   public interface IFinancialGLCodesRepository : IGenericSPRepository<FinancialGLCodesEntity, npc_sp_com_flysrc_glacctsrch_Result> { }
    public interface IFinancialGLCodesDetailRepository : IGenericSPRepository<FinancialGLCodesEntity, npc_sp_com_getgl_cddetail_Result> { }
    public interface IFinancialGLCodesAUDRepository : IGenericSPRepository<FinancialGLCodesEntity, npc_sp_com_updgl_cddetail_Result> { }
    public interface IFinancialGLUpdateGLCodesRepository : IGenericSPRepository<FinancialGLUpdateCodesEntity, npc_sp_com_getgl_updatedetail_Result> { }
    public interface IFinancialGLUpdateGLCodesAUDRepository : IGenericSPRepository<FinancialGLCodesEntity, npc_sp_com_updgl_updatedetail_Result> { }
}
