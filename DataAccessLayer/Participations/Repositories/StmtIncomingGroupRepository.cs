using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class StmtIncomingGroupRepository : GenericSPRepository<StmtIncomingGroupGridModel, npc_sp_par_getstmt_incoming_contlist_Result>, IStmtIncomingGroupRepository
    {
        public StmtIncomingGroupRepository() : base(ParProcNames.StmtIncomingGroupList)
        {
        }

        protected override List<StmtIncomingGroupGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_incoming_contlist_Result> spResult)
        {
            return (from a in spResult
                    select new StmtIncomingGroupGridModel
                    {
                        ContractId = a.contract_id,
                        GroupType = a.group_type,
                        ContractNbr = a.contract_nbr,
                        ContractGroupDesc = a.contract_group_desc,
                        ContractDesc = a.contract_desc,
                        Issuer = a.issuer,
                        Participant = a.participant,
                        FinancialStatusCd = a.financial_status_cd,
                        ProductTitle = a.product_title
                    }).ToList();
        }
    }

    public class StmtIncomingGroupDetailRepository : GenericSPRepository<StmtIncomingGroupDetailEntity, npc_sp_par_getstmt_incoming_contdetail_Result>, IStmtIncomingGroupDetailRepository
    {
        public StmtIncomingGroupDetailRepository() : base(ParProcNames.StmtIncomingGroupListDetail)
        {
        }

        protected override List<StmtIncomingGroupDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_incoming_contdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtIncomingGroupDetailEntity
                    {
                        ContractGroupDesc = a.contract_group_desc,
                        ContractDesc = a.contract_desc,
                        GroupTypeCd = a.part_group_type_cd,
                        Issuer = a.issuer,
                        IssuerStkRoleId = a.issuer_stk_role_id,
                        ProductTitle = a.product_title,
                        ProductId = a.product_id,
                        PartDeptCd = a.part_dept_cd,
                        GroupId = a.group_id,
                        AbstractUrl = a.abstract_url,
                        SharePct = a.share_pct,
                        AnalystUserid = a.analyst_userid,
                        ReviewerUserid = a.reviewer_userid,
                        EffectiveDate = a.eff_dt,
                        ExpirationDate = a.exp_dt,
                        FinancialStatusCd = a.financial_status_cd,
                        FirstPymtDate = a.first_pymt_dt,
                        StmtFreqCd = a.stmt_freq_cd,
                        DaysBeforePenalty = a.days_before_penalty,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt,
                        ContractNbr = a.contract_nbr,
                        FinancialStatusDesc = a.financial_status_desc,
                        Participant = a.participant,
                        ParticipantStkRoleId = a.participant_stk_role_id,
                        FullContractDesc = a.full_contract_desc,

                    }).ToList();
        }
    }

    public class StmtIncomingGroupAUDRepository : GenericSPRepository<StmtIncomingGroupDetailEntity, npc_sp_par_updstmt_incoming_contdetail_Result>, IStmtIncomingGroupAUDRepository
    {
        public StmtIncomingGroupAUDRepository() : base(ParProcNames.StmtIncomingGroupAUDDetail)
        {
        }
    }

    public class StmtIncomingGroupPymtListRepository : GenericSPRepository<StmtIncomingGroupPymtGridModel, npc_sp_par_getstmt_incoming_pymtlist_Result>, IStmtIncomingGroupPymtListRepository
    {
        public StmtIncomingGroupPymtListRepository() : base(ParProcNames.StmtIncomingGroupPymtList)
        {
        }

        protected override List<StmtIncomingGroupPymtGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_incoming_pymtlist_Result> spResult)
        {
            return (from a in spResult
                    select new StmtIncomingGroupPymtGridModel
                    {
                        ContractId = a.contract_id,
                        DayId = a.day_id,
                        GroupType = a.group_type,
                        ContractNumber = a.contract_nbr,
                        GroupDesc = a.contract_group_desc,
                        ContractDesc = a.contract_desc,
                        Issuer = a.issuer,
                        Participant = a.participant,
                        PeriodEndDate = a.period_end,
                        ReceivedDate = a.received_dt,
                        PymtAmt = a.pymt_amt,
                        PymtDelivery = a.pymt_delivery,
                        CheckNbr = a.check_nbr,
                        CreditInd = a.credit_ind,
                        ProcessedBy = a.processed_by,
                        ProcessedDate = a.processed_dt,
                        ApprovedBy = a.approved_by,
                        ApprovedDate = a.approved_dt,
                        GroupTypeDesc = a.group_type_desc,
                    }).ToList();
        }
    }

    public class StmtIncomingGroupPymtDetailRepository : GenericSPRepository<StmtIncomingGroupPymtDetailEntity, npc_sp_par_getstmt_incoming_pymtdetail_Result>, IStmtIncomingGroupPymtDetailRepository
    {
        public StmtIncomingGroupPymtDetailRepository() : base(ParProcNames.StmtIncomingGroupPymtDetail)
        {
        }

        protected override List<StmtIncomingGroupPymtDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_incoming_pymtdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtIncomingGroupPymtDetailEntity
                    {
                        PymtExistsInd = a.No_column_name1,
                        PymtAmount = a.No_column_name2,
                        DeliveryMethodCode = a.No_column_name3,
                        ReceivedDate = a.No_column_name4,
                        CheckNumber = a.No_column_name5,
                        CreditInd = a.No_column_name6,
                        Createdby = a.No_column_name7,
                        CreatedDate = a.No_column_name8,
                        RevisedBy = a.No_column_name9,
                        RevisedDate = a.No_column_name10,
                        PeriodEndDate = a.No_column_name11,
                        Frequency = a.No_column_name12,
                    }).ToList();
        }
    }

    public class StmtIncomingGroupPymtAUDRepository : GenericSPRepository<StmtIncomingGroupPymtDetailEntity, npc_sp_par_updstmt_incoming_pymtdetail_Result>, IStmtIncomingGroupPymtAUDRepository
    {
        public StmtIncomingGroupPymtAUDRepository() : base(ParProcNames.StmtIncomingGroupPymtAUD)
        {
        }
    }

    public class StmtIncomingGroupFreqListRepository : GenericSPRepository<StmtIncomingGroupFreqGridModel, npc_sp_par_getstmt_incoming_freqlist_Result>, IStmtIncomingGroupFreqListRepository
    {
        public StmtIncomingGroupFreqListRepository() : base(ParProcNames.StmtIncomingGroupFreqList)
        {
        }

        protected override List<StmtIncomingGroupFreqGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_incoming_freqlist_Result> spResult)
        {
            return (from a in spResult
                    select new StmtIncomingGroupFreqGridModel
                    {
                        DayId = a.day_id,
                        StmtFrequency = a.stmt_freq_cd,
                        FrequencyDesc = a.freq_desc,
                        PeriodEndDate = a.period_end
                    }).ToList();
        }
    }

    public class StmtIncomingGroupFreqDetailRepository : GenericSPRepository<StmtIncomingGroupFreqDetailEntity, npc_sp_par_getstmt_incoming_freqdetail_Result>, IStmtIncomingGroupFreqDetailRepository
    {
        public StmtIncomingGroupFreqDetailRepository() : base(ParProcNames.StmtIncomingGroupFreqDetail)
        {
        }

        protected override List<StmtIncomingGroupFreqDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_incoming_freqdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtIncomingGroupFreqDetailEntity
                    {
                        StmtFrequencyCode = a.stmt_freq_cd,
                        PeriodEndDate = a.period_end,
                        BeginIndicator = a.begin_ind,
                        Createdby = a.created_by,
                        CreatedDate = a.No_column_name1
                    }).ToList();
        }
    }

    public class StmtIncomingGroupFreqAUDRepository : GenericSPRepository<StmtIncomingGroupFreqDetailEntity, npc_sp_par_updstmt_incoming_contdetail_Result>, IStmtIncomingGroupFreqAUDRepository
    {
        public StmtIncomingGroupFreqAUDRepository() : base(ParProcNames.StmtIncomingGroupFreqAUD)
        {
        }
    }
}
