using ExceptionHandler;
using System.Collections.Generic;

namespace DataAccessLayer.Common.Repositories
{
    public class AutocompleteGenericRepository : BaseRepository
    {
        public List<T> GetSPData<T>(string spName, object inputparameters, bool IsOutParam, ExceptionMessage message)
        {            
            List<T> results = new List<T>();
            var paramArr = SetParams(inputparameters);
            try
            {
                this._spName = spName;
                results = ExtraSqlQueryWithDataReader<T>( message, paramArr);
            }
            catch
            {
                throw;
            }
            return results;
        }

        public List<T> GetSPDataForQuery<T>(string sqlQuery, ExceptionMessage message, object inputparameters)
        {
            List<T> results = new List<T>();
            var paramArr = SetParams(inputparameters);
            try
            {
                results = ExtraSqlQueryWithDataReader<T>(sqlQuery, message, paramArr);
            }
            catch
            {
                throw;
            }
            return results;
        }
    }
}
