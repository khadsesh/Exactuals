using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class StmtChangeCalculateReasonRepository : GenericSPRepository<StmtChangeCalculateReasonEntity, npc_sp_par_getstmt_changecalcrsn_stmtlst_Result>, IStmtChangeCalculateReasonListRepository
    {
        public StmtChangeCalculateReasonRepository() : base(ParProcNames.StmtChangeCalculateReasonList)
        {
        }

        protected override List<StmtChangeCalculateReasonEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_changecalcrsn_stmtlst_Result> spResult)
        {
            return (from a in spResult
                    select new StmtChangeCalculateReasonEntity
                    {
                        StmtId = a.stmt_id,
                        PeriodEndDateFormatted = a.period_end,
                        SequenceNumber = a.seq_nbr,
                        UpdateIndicator = a.update_ind,
                        Statement = a.statement,
                        NetGrossIndicatorString = a.net_Gross_ind,
                        PartDescription = a.part_desc,
                        PreviouslyCalculated = a.prev_calc,
                        CalculateReason = a.calc_rsn,
                        StmtFrequency = a.stmt_freq
                    }).ToList();
        }
    }

    public class StmtChangeCalculateReasonAUDRepository : GenericSPRepository<StmtChangeCalculateReasonEntity, npc_sp_par_updstmt_changecalcrsn_Result>, IStmtChangeCalculateReasonAUDRepository
    {
        public StmtChangeCalculateReasonAUDRepository() : base(ParProcNames.StmtChangeCalculateReasonAUD) { }
    }

    public class StmtChangeCalculateReasonValidateContractGroupRepository : GenericSPRepository<StmtChangeCalculateReasonValidateContractGroupEntity, npc_sp_par_validate_group_for_roll_back_Result>, IStmtChangeCalculateReasonValidateContractGroupRepository
    {
        public StmtChangeCalculateReasonValidateContractGroupRepository() : base(ParProcNames.StmtChangeCalculateReasonValidateContractGroupForRollback)
        {
        }

        protected override List<StmtChangeCalculateReasonValidateContractGroupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_validate_group_for_roll_back_Result> spResult)
        {
            return (
                from a in spResult
                select new StmtChangeCalculateReasonValidateContractGroupEntity
                {
                    ValidationStatus = a.status,
                    ValidationMessage = a.message
                }
                   ).ToList();
        }
    }

    public class StmtChangeCalculateReasonRollbackContractGroupRepository : GenericSPRepository<StmtChangeCalculateReasonValidateContractGroupEntity, npc_sp_par_roll_back_contract_group_Result>, IStmtChangeCalculateReasonRollbackContractGroupRepository
    {
        public StmtChangeCalculateReasonRollbackContractGroupRepository() : base(ParProcNames.StmtChangeCalculateReasonRollbackContractGroup)
        {
        }

    }
}
