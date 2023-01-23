using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Participations.Interfaces
{
    public interface IBLItemSnapshot
    {
        List<ItemSnapshotTreeModel> GetRecordList(ItemSnapshotTreeModel searchContext, ExceptionMessage message);
    }
}
