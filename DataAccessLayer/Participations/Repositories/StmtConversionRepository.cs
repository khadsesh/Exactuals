using BusinessModelEntities.HelperClasses;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class StmtConversionRepository : GenericSPRepository<StmtConversionEntity, npc_sp_par_getstmt_convlist_Result>, IStmtConversionRepository
    {
        public StmtConversionRepository() : base(ParProcNames.StmtConversionList, YesNoFlag.No)
        {
        }

        protected override List<StmtConversionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_convlist_Result> spResult)
        {
            return (from a in spResult
                    select new StmtConversionEntity
                    {
                        StmtId = a.stmt_id,
                        StmtItemCode = a.stmt_item_cd,
                        RowNumber = a.row_nbr,
                        Label = a.label,
                        RowLabel = a.row_label,
                        SourceCode = a.conv_source_cd,
                        SourceAmount = a.source_amt,
                        ItdAmount = a.itd_amt,
                        ControlAmount = a.control_amt,
                        Difference = a.diff,
                        RowSequenceNumber = a.row_seq_nbr,
                        ColumnNumber = a.column_nbr
                    }).ToList();
        }
    }

    public class StmtConversionDetailRepository : GenericSPRepository<StmtConversionEntity, npc_sp_par_getstmt_convdetail_Result>, IStmtConversionDetailRepository
    {
        public StmtConversionDetailRepository() : base(ParProcNames.StmtConversionDetail)
        {
        }

        protected override List<StmtConversionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_convdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtConversionEntity
                    {
                        ItdAmount = a.itd_amt,
                        SourceAmount = a.conv_source_amt,
                        StmtId = a.No_column_name1 ?? a.stmt_id,
                        StmtItemCode = a.No_column_name2 ?? a.item_cd,
                        ControlAmount = a.control_amt,
                        SourceCode = a.conv_source_cd,
                        RowNumber = a.No_column_name3 ?? a.row_nbr,
                    }).ToList();
        }
    }

    public class StmtConversionAUDRepository : GenericSPRepository<StmtConversionEntity, npc_sp_par_updstmt_convsrcdetail_Result>, IStmtConversionAUDRepository
    {
        public StmtConversionAUDRepository() : base(ParProcNames.StmtConversionUpdate)
        {
        }
    }

    public class StmtConversionDateDetailRepository : GenericSPRepository<StmtConversionDateEntity, npc_sp_par_getstmt_convdatedetail_Result>, IStmtConversionDateDetailRepository
    {
        public StmtConversionDateDetailRepository() : base(ParProcNames.StmtConversionDateDetail)
        {
        }

        protected override List<StmtConversionDateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_convdatedetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtConversionDateEntity
                    {
                        ProcessInd = a.process_ind,
                        PeriodEndDate = a.period_ending,
                        ConversionDate = a.conversion_date,
                        BreakevenDate = a.breakeven_date,
                        ConvStmtNbr = a.conv_stmt_nbr,
                    }).ToList();
        }

    }

    public class StmtConversionDateAUDRepository : GenericSPRepository<StmtConversionDateEntity, npc_sp_par_updstmt_convsrcdetail_Result>, IStmtConversionDateAUDRepository
    {
        public StmtConversionDateAUDRepository() : base(ParProcNames.StmtConversionDateUpdate)
        {
        }
    }

    public class StmtConversionNPBEDetailRepository : GenericSPRepository<StmtConversionNPBEEntity, npc_sp_par_getstmt_convNPBEdetail_Result>, IStmtConversionNPBEDetailRepository
    {
        public StmtConversionNPBEDetailRepository() : base(ParProcNames.StmtConversionNPBEDetail)
        {
        }
        protected override List<StmtConversionNPBEEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_convNPBEdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtConversionNPBEEntity
                    {
                        StmtId = a.stmt_id,
                        BreakevenGrspartAmt = a.breakeven_grspart_amt,
                        BrkAcctGrossAmt = a.brk_acct_gross_amt,
                        BreakevenDate = a.breakeven_date
                    }).ToList();
        }

    }

    public class StmtConversionNPBEAUDRepository : GenericSPRepository<StmtConversionNPBEEntity, npc_sp_par_updstmt_convsrcdetail_Result>, IStmtConversionNPBEAUDRepository
    {
        public StmtConversionNPBEAUDRepository() : base(ParProcNames.StmtConversionNPBEUpdate)
        {
        }
    }

    public class StmtConversionInterestDetailRepository : GenericSPRepository<StmtConversionInterestEntity, npc_sp_par_getstmt_convintdetail_Result>, IStmtConversionInterestDetailRepository
    {
        public StmtConversionInterestDetailRepository() : base(ParProcNames.SetupStmtConversionInterestDetail)
        {
        }

        protected override List<StmtConversionInterestEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_convintdetail_Result> spResult)
        {
            return (from a in spResult
                    select new StmtConversionInterestEntity
                    {
                        VersionId = a.version_id,
                        ParticipationsAmount = a.No_column_name1,
                        IncludeGrossPartIndicator = a.include_grosspart_ind,
                        InterestbfPartAdmFee = a.Intbf_Part_adm_fee,
                        IncludeGrossPartFeeIndicator = a.include_grosspartfee_ind,
                        DirectCostAmount = a.No_column_name2,
                        IncludeDircostIndicator = a.include_dircost_ind,
                        InterestBfDirectCostFeeAmount = a.Intbf_Direct_Cost_Fee_amt,
                        IncludeDirectCostFeeIndicator = a.include_dircostfee_ind,
                        IntrestBfTermDealAmount = a.Intbf_termdeal_amt,
                        IncludeTermDealIndicator = a.include_termdeal_ind,
                        InterestBfTermDealFeeAmount = a.Intbf_termdeal_fee_amt,
                        IncludeTermDealFeeIndicator = a.include_termdealfee_ind,
                        InterestBfRecoupedPrincipal = a.Intbf_Recouped_principal,
                        InterestBfUnrecoupedPrincipal = a.Intbf_Unrecouped_principal,
                        InterestBfRecoupedInterest = a.Intbf_Recouped_Interest,
                        InterestBfUnrecoupedInterest = a.Intbf_Unrecouped_Interest,
                        ProducerShareAmount = a.No_column_name3,
                        InterestAsOfDateFormatted = a.interest_asof_dt,
                    }).ToList();
        }
    }

    public class StmtConversionInterestAUDRepository : GenericSPRepository<StmtConversionInterestEntity, npc_sp_par_updstmt_convintdetail_Result>, IStmtConversionInterestAUDRepository
    {
        public StmtConversionInterestAUDRepository() : base(ParProcNames.SetupStmtConversionInterestAUD)
        {
        }
    }

    public class SetupStmtConversionSourceUpdateListRepository : GenericSPRepository<SetupStmtConversionSourceUpdateEntity, npc_sp_par_getstmt_convsrclist_Result>, ISetupStmtConversionSourceUpdateListRepository
    {
        public SetupStmtConversionSourceUpdateListRepository() : base(ParProcNames.SetupStmtConversionSourceUpdateList) { }

        protected override List<SetupStmtConversionSourceUpdateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_convsrclist_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStmtConversionSourceUpdateEntity
                    {
                        ConversionSourceCodeOld = a.conv_source_cd,
                        StatementId = a.stmt_id,
                        ItemCode = a.item_cd
                    }).ToList();
        }
    }

    public class SetupStmtConversionSourceUpdateDetailRepository : GenericSPRepository<SetupStmtConversionSourceUpdateEntity, npc_sp_par_getstmt_convsrcdetail_Result>, ISetupStmtConversionSourceUpdateDetailRepository
    {
        public SetupStmtConversionSourceUpdateDetailRepository() : base(ParProcNames.SetupStmtConversionSourceUpdateDetail) { }

        protected override List<SetupStmtConversionSourceUpdateEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_convsrcdetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupStmtConversionSourceUpdateEntity
                    {
                        ConversionSourceCodeOld = a.conv_source_cd,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt
                    }).ToList();
        }
    }

    public class SetupStmtConversionSourceUpdateAUDRepository : GenericSPRepository<SetupStmtConversionSourceUpdateEntity, npc_sp_par_updstmt_convsrcdetail_Result>, ISetupStmtConversionSourceUpdateAUDRepository
    {
        public SetupStmtConversionSourceUpdateAUDRepository() : base(ParProcNames.SetupStmtConversionSourceUpdateAUD)
        {
        }
    }
}