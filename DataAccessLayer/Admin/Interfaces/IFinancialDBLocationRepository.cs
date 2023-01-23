using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
   public interface IFinancialDBLocationRepository : IGenericSPRepository<FinancialDBLocationEntity, npc_sp_com_getgl_dbloclst_Result>    {   }
   public interface IFinancialDBLocationDetailRepository : IGenericSPRepository<FinancialDBLocationEntity, npc_sp_com_getgl_dblocdetail_Result> { }
   public interface IFinancialDBLocationAUDRepository : IGenericSPRepository<FinancialDBLocationEntity, npc_sp_com_updgl_dblocdetail_Result> { } 

}
