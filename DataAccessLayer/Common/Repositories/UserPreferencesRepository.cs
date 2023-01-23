using BusinessModelEntities.BaseEntities;
using BusinessModelEntities.Common;
using DataAccessLayer.Common.DBEntities;
using DataAccessLayer.Common.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DataAccessLayer.Common.Repositories
{    
    public class UserPreferencesRepository : GenericSPRepository<UserPreferences,npc_sp_com_tc_user_preference_Result>, IUserPreferencesRepository
    {
        public UserPreferencesRepository() : base(CommonProcNames.UserPreference)
    {

        }

        protected override List<UserPreferences> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_tc_user_preference_Result> spResult)
        {
            List<UserPreferences> objResultList = new List<UserPreferences>();
            objResultList = (from a in spResult
                             select new UserPreferences
                             {
                                 preferenceId = a.preferenceId ,
                                 system_userid = a.system_userid ,
                                 controllerName = a.controllerName ,
                                 preferenceKey = a.preferenceKey ,
                                 preferenceValue = a.preferenceValue ,                                 
                                 ApplicationId = a.ApplicationId
                             }).ToList();
            return objResultList;
        }
    }

    public class UserPreferencesAUDRepository : GenericSPRepository<UserPreferences, npc_sp_com_tc_user_preference_Result>, IUserPreferencesAUDRepository
    {
        public UserPreferencesAUDRepository() : base(CommonProcNames.UserPreference)
        {

        }       
    }
}