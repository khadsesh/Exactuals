using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{

    public class SetupFootnotesRepository : GenericSPRepository<SetupFootnotesEntity, npc_sp_par_getset_stmtfootnotelst_Result>, ISetupFootnotesRepository
    {
        public SetupFootnotesRepository() : base(ParProcNames.SetupFootnotesList)
        {
        }

        protected override List<SetupFootnotesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtfootnotelst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupFootnotesEntity
                    {
                        FootnoteId = a.footnote_id,
                        StatementId = a.stmt_id,
                        SequenceNumber = a.seq_nbr,
                        CombinedOrder = a.combined_order,
                        PeriodFrom = a.period_from,
                        PeriodTo = a.period_to,
                        PlacementType = a.placement_type,
                        NotePlacement = a.note_placement,
                        FootnoteDesc = a.footnote_desc
                    }).ToList();
        }
    }

    public class SetupFootnotesDetailRepository : GenericSPRepository<SetupFootnotesEntity, npc_sp_par_getset_stmtfootnotedetail_Result>, ISetupFootnotesDetailRepository
    {
        public SetupFootnotesDetailRepository() : base(ParProcNames.SetupFootnotesDetail)
        {
        }

        protected override List<SetupFootnotesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtfootnotedetail_Result> spResult)
        {
            return (from a in spResult
                    select new SetupFootnotesEntity
                    {
                        FromDayDate = a.from_day_dt,
                        ToDayDate = a.to_day_dt,
                        RowNumber = a.row_nbr,
                        ColumnNumber = a.column_nbr,
                        ProductId = a.product_id,
                        FootnoteDesc = a.footnote_desc,
                        ObligationExists = a.no_column_name1,
                        Createdby = a.created_by,
                        CreatedDate = a.created_dt,
                        RevisedBy = a.revised_by,
                        RevisedDate = a.revised_dt
                    }).ToList();
        }
    }

    public class SetupFootnotesIndListRepository : GenericSPRepository<SetupFootnotesEntity, npc_sp_par_getset_stmtfootnoteindlst_Result>, ISetupFootnotesIndListRepository
    {
        public SetupFootnotesIndListRepository() : base(ParProcNames.SetupFootnotesIndicatorList)
        {
        }

        protected override List<SetupFootnotesEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtfootnoteindlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupFootnotesEntity
                    {
                        SelectedIndicator = a.selected_ind ? a.selected_ind : a.no_column_name1,
                        RowNumber = a.row_nbr,
                        RowLabel = a.row_label,
                        ColumnNumber = a.column_nbr,
                        ColumnLabel = a.column_label,
                        ProductId = a.product_id,
                        ProductTitle = a.product_title
                    }).ToList();
        }
    }

    public class SetupFootnotesReseqRepository : GenericSPRepository<SetupFootnotesEntity, npc_sp_par_updset_stmtfootnoteseq_Result>, ISetupFootnotesReseqRepository
    {
        public SetupFootnotesReseqRepository() : base(ParProcNames.SetupFootnotesReseq)
        {
        }
    }

    public class SetupFootnotesAUDRepository : GenericSPRepository<SetupFootnotesEntity, npc_sp_par_updset_stmtfootnotedetail_Result>, ISetupFootnotesAUDRepository
    {
        public SetupFootnotesAUDRepository() : base(ParProcNames.SetupFootnotesAUD)
        {
        }
    }
}