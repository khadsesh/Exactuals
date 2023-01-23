using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLSourceTablesLicensor
    {
        List<SourceTablesLicensorEntity> GetRecordList(ExceptionMessage message);
        SourceTablesLicensorEntity GetRecordDetail(SourceTablesLicensorEntity sourceTablesLicensorEntity, ExceptionMessage message);
        void Add(SourceTablesLicensorEntity newEntity, ExceptionMessage message);
        SourceTablesLicensorEntity Update(SourceTablesLicensorEntity updateEntity, ExceptionMessage message);
        void Delete(SourceTablesLicensorEntity deleteEntity, ExceptionMessage message);
    }

    public interface IBLSourceTablesLicense
    {
        List<SourceTablesLicenseEntity> GetRecordList(SourceTablesLicenseEntity searchModel, ExceptionMessage message);
        SourceTablesLicenseEntity GetRecordDetail(SourceTablesLicenseEntity searchModel, ExceptionMessage message);
        void Add(SourceTablesLicenseEntity newEntity, ExceptionMessage message);
        SourceTablesLicenseEntity Update(SourceTablesLicenseEntity updateEntity, ExceptionMessage message);
    }
}