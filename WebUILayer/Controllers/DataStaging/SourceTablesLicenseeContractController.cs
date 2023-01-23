using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using WebUILayer.Controllers.Common;

namespace WebUILayer.Controllers.DataStaging
{
    public class SourceTablesLicenseeContractController : PageController<SourceTablesLicenseeContractEntity>
    {
        private readonly IBLSourceTablesLicenseeContract _BLLogicClass;

        public SourceTablesLicenseeContractController(IBLSourceTablesLicenseeContract blSourceTablesLicenseeContract)
        {
            _BLLogicClass = blSourceTablesLicenseeContract;
        }

        protected override List<SourceTablesLicenseeContractEntity> GridSearch(SourceTablesLicenseeContractEntity searchModel, ExceptionMessage message)
        {
            SetUserIdentity(message);
            return _BLLogicClass.GetRecordList(searchModel, message);
        }

        protected override SourceTablesLicenseeContractEntity GetRecordDetail(SourceTablesLicenseeContractEntity searchModel, ExceptionMessage message)
        {
            throw new NotImplementedException();
        }
    }
}
