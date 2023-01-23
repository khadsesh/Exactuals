using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class ItemSnapshotRepository : GenericSPRepository<ItemSnapshotTreeModel, npc_sp_par_getset_stmtdrilldownlst_Result>, IItemSnapshotRepository
    {
        public ItemSnapshotRepository() : base(ParProcNames.ItemSnapshot)
        {
        }
        protected override List<ItemSnapshotTreeModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_stmtdrilldownlst_Result> spResult)
        {
            return (from a in spResult
                    select new ItemSnapshotTreeModel
                    {
                        NodeId = a.item_cd,
                        NodeParentId = a.parent_item_cd,
                        NodeDescription = a.stmt_item_desc,
                        CommonCode = a.common_cd,
                        DollarAmount = a.dollar_amt,
                        SequenceNumber = a.seq_nbr,
                        NodeLevelNumber = a.row_seq_nbr,
                        ChildItemCode = a.child_item_cd,
                        FullPath = a.full_path
                    }).ToList();
        }
    }
}