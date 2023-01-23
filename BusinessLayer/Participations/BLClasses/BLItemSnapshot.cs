using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLItemSnapshot : IBLItemSnapshot
    {
        private readonly IItemSnapshotRepository _ItemSnapshotRepo;

        public BLItemSnapshot(IItemSnapshotRepository ItemSnapshotRepo)
        {
            _ItemSnapshotRepo = ItemSnapshotRepo;
        }

        public List<ItemSnapshotTreeModel> GetRecordList(ItemSnapshotTreeModel searchContext, ExceptionMessage message)
        {
            List<ItemSnapshotTreeModel> modelData = new List<ItemSnapshotTreeModel>();
            List<ItemSnapshotTreeModel> tempModelData = new List<ItemSnapshotTreeModel>();
            modelData = _ItemSnapshotRepo.GetSPData(new
            {
                @stmt_id = searchContext.StatementId,
                @day_id = searchContext.DayId
            }, message).EntityList;
            modelData.FindAll(o => (o.NodeId == o.NodeParentId)).ForEach(m => m.NodeLevelNumber = 0);
            var maxLevel = ((modelData.Where(x => x.NodeLevelNumber != 9999).ToList().Max(x => x.NodeLevelNumber)));
            (modelData.FindAll(x => x.NodeLevelNumber == 9999)).ForEach(m => { m.NodeLevelNumber = maxLevel + m.FullPath.Split('|').Count(); });

            (modelData.GroupBy(x => x.NodeId).Where(x => x.Count() > 1)).ToList().ForEach(g =>
            {
                int recCount = 1;
                foreach (ItemSnapshotTreeModel parent in g.ToList())
                {
                    modelData.Where(o => o.NodeLevelNumber > parent.NodeLevelNumber && o.NodeParentId == parent.NodeId && o.FullPath.Contains(parent.FullPath)).ToList().ForEach(updateChild =>
                    {
                        updateChild.NodeParentId = updateChild.NodeParentId + "$" + recCount.ToString();
                        updateChild.FullPath = updateChild.FullPath.Replace(parent.FullPath, parent.FullPath + "$" + recCount.ToString());
                        parent.NodeId = parent.NodeId + "$" + recCount.ToString();
                        parent.FullPath = parent.FullPath + "$" + recCount.ToString();
                    });
                    recCount++;
                }
            });

            return modelData;
        }
    }
}
