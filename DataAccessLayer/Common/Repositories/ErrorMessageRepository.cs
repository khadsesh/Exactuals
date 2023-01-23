using BusinessModelEntities.Common;
using DataAccessLayer.Common.Interfaces;
using System.Collections.Generic;
using System.Linq;
using DataAccessLayer.Common.DBEntities;
using ExceptionHandler;

namespace DataAccessLayer.Common.Repositories
{
    public class ErrorMessageRepository : BaseRepository,IErrorMessageRepository
    {
        public List<ErrorMessageEntity> GetErrorMessage(object inputparameters, bool IsOutParam, ExceptionMessage message)
        {
            List<ErrorMessageEntity> ListItems = new List<ErrorMessageEntity>();
            var paramArr = SetParams(inputparameters, true);
            this._spName = CommonProcNames.ErrorMessageRepository;
            List<npc_sp_com_geterrmsg_Result> spResult =   ExtraSqlQueryWithDataReader<npc_sp_com_geterrmsg_Result>( message, paramArr);
            ListItems = (from a in spResult
                         select new ErrorMessageEntity
                         {
                             ErrorDescription = a.error_desc
                         }).ToList();
            return ListItems;
        }
    }
}
