using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLContractGroup
    {
        List<ContractGroupEntity> SearchContractGroup(ContractGroupEntity searchContext, ExceptionMessage message);      
    }
}
