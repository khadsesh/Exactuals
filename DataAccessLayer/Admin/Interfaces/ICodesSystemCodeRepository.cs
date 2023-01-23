using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Common.Interfaces;

namespace DataAccessLayer.Admin.Interfaces
{
    public interface ICodesSystemCodeTypeRepository : IGenericSPRepository<CodesSystemCodeEntity, npc_sp_com_getmkt_codetypeall_Result> { }
    public interface ICodesSystemCodeDetailRepository : IGenericSPRepository<CodesSystemCodeEntity, npc_sp_com_getmkt_syscodedetail_Result> { }
    public interface ICodesSystemCodeDetailAUDRepository : IGenericSPRepository<CodesSystemCodeEntity, npc_sp_com_updmkt_sys_codedetail_Result> { }
    public interface ICodesSystemCodeRepository : IGenericSPRepository<CodesSystemCodeEntity, npc_sp_com_getmkt_syscode_Result> { }


}