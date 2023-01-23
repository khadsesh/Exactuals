using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class SourceTablesLicensorController : PageController<SourceTablesLicensorEntity>
    {
        private readonly IBLSourceTablesLicensor _BLLogicClass;

        public SourceTablesLicensorController(IBLSourceTablesLicensor blSourceTablesLicensor)
        {
            _BLLogicClass = blSourceTablesLicensor;
        }

        protected override SourceTablesLicensorEntity GetRecordDetail(SourceTablesLicensorEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<SourceTablesLicensorEntity> GridSearch(SourceTablesLicensorEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(message);
        }

        protected override SourceTablesLicensorEntity InternalUpdateExistingDetails(SourceTablesLicensorEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(SourceTablesLicensorEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }

        protected override void InternalDeleteDetailsById(SourceTablesLicensorEntity deleteEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Delete(deleteEntity, message);
        }
    }

    public class SourceTablesLicenseController : PageController<SourceTablesLicenseEntity>
    {
        private readonly IBLSourceTablesLicense _BLLogicClass;

        public SourceTablesLicenseController(IBLSourceTablesLicense blSourceTablesLicense)
        {
            _BLLogicClass = blSourceTablesLicense;
        }

        protected override SourceTablesLicenseEntity GetRecordDetail(SourceTablesLicenseEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordDetail(searchModel, message);
        }

        protected override List<SourceTablesLicenseEntity> GridSearch(SourceTablesLicenseEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override SourceTablesLicenseEntity InternalUpdateExistingDetails(SourceTablesLicenseEntity updatedEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.Update(updatedEntity, message);
        }

        protected override void InternalUpdateNewDetails(SourceTablesLicenseEntity newEntity, ExceptionMessage message)
        {
            SetUserIdentity(message);
            _BLLogicClass.Add(newEntity, message);
        }
    }
}