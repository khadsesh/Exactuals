using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.ParticipationsEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.Participations
{
    public class PictureAnalysisFiltersController : PageController<PictureAnalysisFiltersEntity>
    {
        private readonly IBLPictureAnalysisFilters _BLLogicClass;

        public PictureAnalysisFiltersController(IBLPictureAnalysisFilters blPictureAnalysisFilters)
        {
            _BLLogicClass = blPictureAnalysisFilters;
        }

        protected override PictureAnalysisFiltersEntity GetRecordDetail(PictureAnalysisFiltersEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override List<PictureAnalysisFiltersEntity> GridSearch(PictureAnalysisFiltersEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(PictureAnalysisFiltersEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override PictureAnalysisFiltersEntity InternalUpdateExistingDetails(PictureAnalysisFiltersEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(PictureAnalysisFiltersEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }

    public class PictureAnalysisFiltersIncludeExcludeController : PageController<PictureAnalysisFiltersIncludeExcludeEntity>
    {
        private readonly IBLPictureAnalysisFiltersIncludeExclude _BLLogicClass;

        public PictureAnalysisFiltersIncludeExcludeController(IBLPictureAnalysisFiltersIncludeExclude blPictureAnalysisFiltersIncludeExclude)
        {
            _BLLogicClass = blPictureAnalysisFiltersIncludeExclude;
        }

        protected override PictureAnalysisFiltersIncludeExcludeEntity GetRecordDetail(PictureAnalysisFiltersIncludeExcludeEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchContext, message);
        }

        protected override List<PictureAnalysisFiltersIncludeExcludeEntity> GridSearch(PictureAnalysisFiltersIncludeExcludeEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override void InternalUpdateNewDetails(PictureAnalysisFiltersIncludeExcludeEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override PictureAnalysisFiltersIncludeExcludeEntity InternalUpdateExistingDetails(PictureAnalysisFiltersIncludeExcludeEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalDeleteDetailsById(PictureAnalysisFiltersIncludeExcludeEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}
