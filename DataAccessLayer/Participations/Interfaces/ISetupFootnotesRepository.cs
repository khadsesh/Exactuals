using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface ISetupFootnotesRepository : IGenericSPRepository<SetupFootnotesEntity, npc_sp_par_getset_stmtfootnotelst_Result> { }
    public interface ISetupFootnotesDetailRepository : IGenericSPRepository<SetupFootnotesEntity, npc_sp_par_getset_stmtfootnotedetail_Result> { }
    public interface ISetupFootnotesIndListRepository : IGenericSPRepository<SetupFootnotesEntity, npc_sp_par_getset_stmtfootnoteindlst_Result> { }
    public interface ISetupFootnotesReseqRepository : IGenericSPRepository<SetupFootnotesEntity, npc_sp_par_updset_stmtfootnoteseq_Result> { }
    public interface ISetupFootnotesAUDRepository : IGenericSPRepository<SetupFootnotesEntity, npc_sp_par_updset_stmtfootnotedetail_Result> { }
}