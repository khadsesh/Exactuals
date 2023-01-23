using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;
namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSourceTablesLicenseeContract
    {
        List<SourceTablesLicenseeContractEntity> GetRecordList(SourceTablesLicenseeContractEntity entity, ExceptionMessage message);
    }
}
