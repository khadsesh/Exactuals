using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class ReportsPictureReconController : PageController<ReportsPictureReconEntity>
    {
        private readonly IBLReportsPictureRecon _BLLogicClass;

        public ReportsPictureReconController(IBLReportsPictureRecon blReportsPictureRecon)
        {
            _BLLogicClass = blReportsPictureRecon;
        }

        protected override List<ReportsPictureReconEntity> GridSearch(ReportsPictureReconEntity SearchContext, ExceptionMessage message)
        {
            throw new NotImplementedException("");
        }

        protected override ReportsPictureReconEntity GetRecordDetail(ReportsPictureReconEntity SearchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(SearchContext, message);
        }

        protected override void InternalUpdateNewDetails(ReportsPictureReconEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

    }
}