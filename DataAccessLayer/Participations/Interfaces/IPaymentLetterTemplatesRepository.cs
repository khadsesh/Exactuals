using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IPaymentLetterTemplatesRepository : IGenericSPRepository<PaymentLetterTemplatesEntity, npc_sp_par_getcov_templlst_Result> { }
    public interface IPymtDetailRepository : IGenericSPRepository<PaymentLetterTemplatesEntity, npc_sp_par_getcov_templDetail_Result> { }
    public interface IPymtAUDRepository : IGenericSPRepository<PaymentLetterTemplatesEntity, npc_sp_par_updcov_templDetail_Result> { }

    public interface IPymtListClausesRepository : IGenericSPRepository<PymtListClausesEntity, npc_sp_par_getcov_templclauselst_Result> { }
    public interface IPymtListClausesDetailRepository : IGenericSPRepository<PymtListClausesEntity, npc_sp_par_getcov_templClauses_Result> { }
    public interface IPymtListClausesAUDRepository : IGenericSPRepository<PymtListClausesEntity, npc_sp_par_UpdCov_templClauses_Result> { }
    public interface IPymtListClausesResequenceRepository : IGenericSPRepository<PymtListClausesEntity, npc_sp_par_updcov_TemplClauseSeq_Result> { }

    public interface IPymtMaintainClausesRepository : IGenericSPRepository<PymtMaintainClausesEntity, npc_sp_par_getcov_clauselst_Result> { }
    public interface IPymtMaintainClausesDetailRepository : IGenericSPRepository<PymtMaintainClausesEntity, npc_sp_par_getcov_clauseDetail_Result> { }
    public interface IPymtMaintainClausesAUDRepository : IGenericSPRepository<PymtMaintainClausesEntity, npc_sp_par_updcov_clauseDetail_Result> { }

    public interface IPymtPreviewRepository : IGenericSPRepository<PymtPreviewEntity, npc_sp_par_getcov_LetterPreview_Result> { }
}