using BusinessModelEntities.AdminEntities;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Admin.Interfaces
{
    public interface IBLContract
    {
        List<ContractEntity> SearchContract(ContractEntity searchContext, ExceptionMessage message);
    }
}
