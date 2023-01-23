using BusinessLayer.Common;
using BusinessLayer.DataStaging.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.DataStagingEntities;
using DataAccessLayer.DataStaging.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.DataStaging.BLClassess
{
    public class BLMappingTablesLicensor : IBLMappingTablesLicensor
    {
        private readonly IMappingTablesLicensorRepository _MappingTablesLicensorRepo;
        private readonly IMappingTablesLicensorDetailRepository _MappingTablesLicensorDetailRepo;
        private readonly IMappingTablesLicensorAUDRepository _MappingTablesLicensorAUDRepo;

        public BLMappingTablesLicensor(IMappingTablesLicensorRepository MappingTablesLicensorRepo, IMappingTablesLicensorDetailRepository MappingTablesLicensorDetailRepo, IMappingTablesLicensorAUDRepository MappingTablesLicensorAUDRepo)
        {
            _MappingTablesLicensorRepo = MappingTablesLicensorRepo;
            _MappingTablesLicensorDetailRepo = MappingTablesLicensorDetailRepo;
            _MappingTablesLicensorAUDRepo = MappingTablesLicensorAUDRepo;
        }

        public List<MappingTablesLicensorEntity> GetRecordList(MappingTablesLicensorEntity searchContext, ExceptionMessage message)
        {
            if (searchContext.Indicator == "f")
            {
                return _MappingTablesLicensorRepo.GetSPData(new
                {
                    @ind = "f",
                    @Pinput_date = searchContext.InputDate,
                }, true, message).EntityList;
            }
            else
            {
                return _MappingTablesLicensorRepo.GetSPData(new
                {
                    @ind = "p",
                    @Pinput_date = searchContext.InputDate,
                }, true, message).EntityList;
            }
        }

        public MappingTablesLicensorEntity GetRecordDetail(MappingTablesLicensorEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<MappingTablesLicensorEntity> ModelData = _MappingTablesLicensorDetailRepo.GetSPData(new
            {
                @Pprofit_center_cd = searchContext.ProfitCenterCode,
                @Plicense_source_cd = searchContext.LicenseSourceCode,
                @Plicense_id = searchContext.LicensorId.ToString(),
            }, true, message);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(MappingTablesLicensorEntity updateEntity, ExceptionMessage message)
        {
            _MappingTablesLicensorAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public MappingTablesLicensorEntity Update(MappingTablesLicensorEntity updateEntity, ExceptionMessage message)
        {
            return _MappingTablesLicensorAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetSaveUpdateParams(MappingTablesLicensorEntity newEntity, char action)
        {
            return new
            {
                @Psap_profit_center = newEntity.ProfitCenterCode,
                @Plicensor_id = newEntity.LicensorId.ToString(),
                @Pxref_eff_dt = newEntity.EffectiveDate,
                @Pxref_exp_dt = newEntity.ExpirationDate,
                @PAction = action
            };
        }
    }
}