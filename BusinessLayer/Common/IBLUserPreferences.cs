using BusinessModelEntities.Common;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.Common
{
    public interface IBLUserPreferences
    {
        void AddPreferences(UserPreferences entity, ExceptionMessage message);
        List<UserPreferences> FindAll(ExceptionMessage message);
        List<UserPreferences> FilterByParam(UserPreferences objuserpref, ExceptionMessage message);
        void DeletePreferences(UserPreferences objuserpref, ExceptionMessage message);
    }
}
