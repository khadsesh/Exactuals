using BusinessModelEntities.Common;
using ExceptionHandler;
using System.Collections.Generic;

namespace DataAccessLayer.Common.Interfaces
{
    public interface IErrorMessageRepository
    {
        List<ErrorMessageEntity> GetErrorMessage(object inputparameters,bool IsOutParam, ExceptionMessage message);
    }
}
