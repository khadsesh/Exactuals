using BusinessModelEntities.Common;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.Common
{
    public class BLUserPreferences : IBLUserPreferences
    {
        private IUserPreferencesRepository _userPreferencesRepo;
        private IUserPreferencesAUDRepository _userPreferencesAUDRepo;

        public BLUserPreferences()
        {
            _userPreferencesRepo = new UserPreferencesRepository();
            _userPreferencesAUDRepo = new UserPreferencesAUDRepository();
        }     
        public void AddPreferences(UserPreferences newentity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Mode = 2,
                @preferenceId = newentity.preferenceId,
                @system_userid = newentity.system_userid,
                @controllerName = newentity.controllerName,
                @preferenceKey = newentity.preferenceKey,
                @created_by = newentity.system_userid,
                @ApplicationId = newentity.ApplicationId,
                @preferenceValue = newentity.preferenceValue
            };
            MainViewModel<UserPreferences> objModelData = _userPreferencesRepo.SaveUpdateDeleteSPData(objparams, true,message);         
        }

        public List<UserPreferences> FindAll(ExceptionMessage message)
        {
            throw new NotImplementedException();
        }

        public List<UserPreferences> FilterByParam(UserPreferences entity ,ExceptionMessage message)
        {
            List<UserPreferences> objlist = new List<UserPreferences>();
            object objparams = new
            {
                @Mode = 1,
                @preferenceId = entity.preferenceId,
                @system_userid = entity.system_userid,
                @controllerName = entity.controllerName,
                @preferenceKey = entity.preferenceKey,
                @created_by = DBNull.Value,
                @ApplicationId = entity.ApplicationId,
                @preferenceValue = entity.preferenceValue
            };
            MainViewModel<UserPreferences> objModelData = _userPreferencesRepo.GetSPData(objparams,true, message);
            return objModelData.EntityList;
        }

        public void DeletePreferences(UserPreferences objuserpref, ExceptionMessage message)
        {
            object objparams = new
            {
                @Mode = 3,
                @preferenceId = objuserpref.preferenceId,
                @system_userid = objuserpref.system_userid,
                @controllerName = objuserpref.controllerName,
                @preferenceKey = objuserpref.preferenceKey,
                @created_by = objuserpref.system_userid,
                @ApplicationId = objuserpref.ApplicationId,
                @preferenceValue = objuserpref.preferenceValue
            };
            MainViewModel<UserPreferences> objModelData = _userPreferencesRepo.SaveUpdateDeleteSPData(objparams, true,message);            
        }
    }
}
