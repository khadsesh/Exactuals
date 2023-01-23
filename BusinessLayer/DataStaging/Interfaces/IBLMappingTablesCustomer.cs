using BusinessModelEntities.DataStagingEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.DataStaging.Interfaces
{
    public interface IBLMappingTablesCustomer
    {
        List<MappingTablesCustomerEntity> GetRecordList(MappingTablesCustomerEntity entity, ExceptionMessage message);
        MappingTablesCustomerEntity GetRecordDetail(MappingTablesCustomerEntity entity, ExceptionMessage message);
        void Add(MappingTablesCustomerEntity addEntity, ExceptionMessage message);
        MappingTablesCustomerEntity Update(MappingTablesCustomerEntity updateEntity, ExceptionMessage message);
    }
}