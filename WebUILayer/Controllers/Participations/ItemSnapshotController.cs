using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class ItemSnapshotController : TreePageController<ItemSnapshotTreeModel, ItemSnapshotEntity>
    {
        private readonly IBLItemSnapshot _BLLogicClass;

        public ItemSnapshotController(IBLItemSnapshot blItemSnapshot)
        {
            _BLLogicClass = blItemSnapshot;
        }

        protected override List<ItemSnapshotEntity> GridSearch(ItemSnapshotEntity searchContext, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override ItemSnapshotEntity GetRecordDetail(ItemSnapshotEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        protected override List<ItemSnapshotTreeModel> TreeSearch(ItemSnapshotTreeModel searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override void CopyNodeAttribute(ItemSnapshotTreeModel sourceObj, ItemSnapshotTreeModel destinationObj)
        {
            destinationObj.CommonCode = sourceObj.CommonCode;
            destinationObj.DollarAmount = sourceObj.DollarAmount;
            destinationObj.SequenceNumber = sourceObj.SequenceNumber;
            destinationObj.RowSequenceNumber = sourceObj.RowSequenceNumber;
            destinationObj.ChildItemCode = sourceObj.ChildItemCode;
            destinationObj.FullPath = sourceObj.FullPath;
        }
    }
}
