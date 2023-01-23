using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class SetupAdjustmentsRepository : GenericSPRepository<SetupAdjustmentsEntity, npc_sp_par_getstmt_adjlst_Result>, ISetupAdjustmentsRepository
    {
        public SetupAdjustmentsRepository() : base(ParProcNames.SetupAdjustments)
        {
        }
        protected override List<SetupAdjustmentsEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_adjlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentsEntity
                    {
                        RowLabel = a.row_label,
                        RowNumber = a.row_nbr,
                        ColumnSequenceNumber = a.column_seq_nbr,
                        StatementId = a.stmt_id,
                        ColorIndicator = a.color_ind,
                        ColumnLabel = a.column_label,
                        StatementItemCode = a.stmt_item_cd
                    }).ToList();
        }
    }

    public class SetupAdjustmentItemListRepository : GenericSPRepository<SetupAdjustmentItemListEntity, npc_sp_par_getstmt_adjitmlst_Result>, ISetupAdjustmentItemListRepository
    {
        public SetupAdjustmentItemListRepository() : base(ParProcNames.SetupAdjustmentItemList)
        {
        }

        protected override List<SetupAdjustmentItemListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getstmt_adjitmlst_Result> spResult)
        {
            return (from a in spResult
                    select new SetupAdjustmentItemListEntity
                    {
                        StmtId = a.stmt_id,
                        ItemCode = a.item_cd,
                        StmtItemDescription = a.stmt_item_desc,
                        AcceptedAmount = a.accepted_amount,
                        TotalAmount = a.total_amount,
                        AcceptedUnits = a.accepted_units,
                        TotalUnits = a.total_units,
                        AdjustmentItemCode = a.adjust_item_cd,
                        Indicator = a.indicator
                    }).ToList();
        }
    }
}
