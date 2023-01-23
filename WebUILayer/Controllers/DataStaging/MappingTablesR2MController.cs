using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class MappingTablesR2MController : PageController<MappingTablesR2MEntity>
    {
        private readonly IBLMappingTablesR2M _BLLogicClass;

        public MappingTablesR2MController(IBLMappingTablesR2M blMappingTablesR2M)
        {
            _BLLogicClass = blMappingTablesR2M;
        }

        protected override List<MappingTablesR2MEntity> GridSearch(MappingTablesR2MEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override MappingTablesR2MEntity GetRecordDetail(MappingTablesR2MEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override MappingTablesR2MEntity InternalUpdateExistingDetails(MappingTablesR2MEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(MappingTablesR2MEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }
    }

    public class MappingTablesR2MMaintController : PageController<MappingTablesR2MMaintEntity>
    {
        private readonly IBLMappingTablesR2MMaint _BLLogicClass;

        public MappingTablesR2MMaintController(IBLMappingTablesR2MMaint blMappingTablesR2MMaint)
        {
            _BLLogicClass = blMappingTablesR2MMaint;
        }

        protected override List<MappingTablesR2MMaintEntity> GridSearch(MappingTablesR2MMaintEntity searchContext, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchContext, message);
        }

        protected override MappingTablesR2MMaintEntity GetRecordDetail(MappingTablesR2MMaintEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override MappingTablesR2MMaintEntity InternalUpdateExistingDetails(MappingTablesR2MMaintEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(MappingTablesR2MMaintEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(MappingTablesR2MMaintEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }
}