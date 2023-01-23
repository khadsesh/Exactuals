using BusinessModelEntities.Common;
using DataAccessLayer.Common.DBEntities;

namespace DataAccessLayer.Common.Interfaces
{
    public interface IUserPreferencesRepository : IGenericSPRepository<UserPreferences, npc_sp_com_tc_user_preference_Result> { }
    public interface IUserPreferencesAUDRepository : IGenericSPRepository<UserPreferences, npc_sp_com_tc_user_preference_Result> { }
}
