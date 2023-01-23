using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.HelperClasses;
using ExceptionHandler;
using System.Data;

namespace DataAccessLayer.Common.Interfaces
{
    public interface IGenericSPRepository<S, T> where S : BaseEntity where T : class
    {
        MainViewModel<S> GetSPData(object parameters, ExceptionMessage message);
        MainViewModel<S> GetSPData(object inputparameters, bool IsOutParam, ExceptionMessage message);
        MainViewModel<S> GetSPData(object inputparameters, object outputparameters, ExceptionMessage message);
        MainViewModel<DataSet> GetSPDataSet(object inputparameters, bool IsOutParam, ExceptionMessage message);
        MainViewModel<S> SaveUpdateDeleteSPData(object inputparameters, bool IsOutParam, ExceptionMessage message);
        MainViewModel<S> SaveUpdateDeleteSPData(object inputparameters, ExceptionMessage message);
        MainViewModel<S> GetSPData(object inputparameters, bool IsOutParam, ExceptionMessage message, bool IsNoColumnName);
        MainViewModel<S> GetSPData(object parameters, string sqlString, ExceptionMessage message);
        MainViewModel<S> SaveUpdateDeleteSPData(object inputparameters, bool IsOutParam, SPParamType paramType, ExceptionMessage message);
    }
}
