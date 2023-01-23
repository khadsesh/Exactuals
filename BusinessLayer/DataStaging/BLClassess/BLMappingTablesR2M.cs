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
    #region MappingTables R2M
    public class BLMappingTablesR2M : IBLMappingTablesR2M
    {
        private readonly IMappingTablesR2MRepository _MappingTablesR2MRepo;
        private readonly IMappingTablesR2MDetailRepository _MappingTablesR2MDetailRepo;
        private readonly IMappingTablesR2MAUDRepository _MappingTablesR2MAUDRepo;

        public BLMappingTablesR2M(IMappingTablesR2MRepository MappingTablesR2MRepo, IMappingTablesR2MDetailRepository MappingTablesR2MDetailRepo, IMappingTablesR2MAUDRepository MappingTablesR2MAUDRepo)
        {
            _MappingTablesR2MRepo = MappingTablesR2MRepo;
            _MappingTablesR2MDetailRepo = MappingTablesR2MDetailRepo;
            _MappingTablesR2MAUDRepo = MappingTablesR2MAUDRepo;
        }

        public List<MappingTablesR2MEntity> GetRecordList(MappingTablesR2MEntity searchContext, ExceptionMessage message)
        {
            return _MappingTablesR2MRepo.GetSPData(new
            {
                @Ptable_ind = searchContext.Indicator,
                @Pinput_date = searchContext.EffectiveDate,
            }, true, message).EntityList;           
        }

        public MappingTablesR2MEntity GetRecordDetail(MappingTablesR2MEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<MappingTablesR2MEntity> ModelData = _MappingTablesR2MDetailRepo.GetSPData(new
            {
                @Ptable_ind = searchContext.Indicator,
                @Pmrkt_cd = searchContext.R2MCode,
                @Pr2m_cd = searchContext.ParisR2MCode,
                @Peff_dt = searchContext.FeederEffectiveDate,
                @PAction = "v"
            }, true, message);            
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(MappingTablesR2MEntity updateEntity, ExceptionMessage message)
        {
            _MappingTablesR2MAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public MappingTablesR2MEntity Update(MappingTablesR2MEntity updateEntity, ExceptionMessage message)
        {
            return _MappingTablesR2MAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        private object SetSaveUpdateParams(MappingTablesR2MEntity newEntity, char action)
        {
            return new
            {
                @Ptable_ind = newEntity.Indicator,
                @Pmrkt_cd = newEntity.R2MCode,
                @Pr2m_cd = newEntity.ParisR2MCode,
                @Pr2m_xref_eff_dt = newEntity.XrefEffectiveDate,
                @Pr2m_xref_exp_dt = newEntity.XrefExpiryDate,
                @PAction = action
            };
        }
    }
    #endregion

    #region MappingTables R2M
    public class BLMappingTablesR2MMaint : IBLMappingTablesR2MMaint
    {
        private readonly IMappingTablesR2MMaintRepository _MappingTablesR2MMaintRepo;
        private readonly IMappingTablesR2MMaintDetailRepository _MappingTablesR2MMaintDetailRepo;
        private readonly IMappingTablesR2MMaintAUDRepository _MappingTablesR2MMaintAUDRepo;

        public BLMappingTablesR2MMaint
            (IMappingTablesR2MMaintRepository MappingTablesR2MMaintRepo, IMappingTablesR2MMaintDetailRepository MappingTablesR2MMaintDetailRepo, IMappingTablesR2MMaintAUDRepository MappingTablesR2MMaintAUDRepo)
        {
            _MappingTablesR2MMaintRepo = MappingTablesR2MMaintRepo;
            _MappingTablesR2MMaintDetailRepo = MappingTablesR2MMaintDetailRepo;
            _MappingTablesR2MMaintAUDRepo = MappingTablesR2MMaintAUDRepo;
        }

        public List<MappingTablesR2MMaintEntity> GetRecordList(MappingTablesR2MMaintEntity searchContext, ExceptionMessage message)
        {
            return _MappingTablesR2MMaintRepo.GetSPData(new { @ind = searchContext.Indicator }, true, message).EntityList;
        }

        public MappingTablesR2MMaintEntity GetRecordDetail(MappingTablesR2MMaintEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<MappingTablesR2MMaintEntity> ModelData = _MappingTablesR2MMaintDetailRepo.GetSPData(new
            {
                @ind = searchContext.Indicator,
                @Pr2m_cd = searchContext.R2MCode,
                @Pr2m_desc = searchContext.R2MDescription,
            }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(MappingTablesR2MMaintEntity updateEntity, ExceptionMessage message)
        {
            _MappingTablesR2MMaintAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public MappingTablesR2MMaintEntity Update(MappingTablesR2MMaintEntity updateEntity, ExceptionMessage message)
        {
            return _MappingTablesR2MMaintAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message).Entity;
        }

        public MappingTablesR2MMaintEntity Delete(MappingTablesR2MMaintEntity updateEntity, ExceptionMessage message)
        {
            return _MappingTablesR2MMaintAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message).Entity;
        }

        private object SetSaveUpdateParams(MappingTablesR2MMaintEntity newEntity, char action)
        {
            return new
            {
                @Pind = newEntity.Indicator,
                @Poldr2m_cd = newEntity.POldR2MCode,
                @Poldr2m_desc = newEntity.PoldR2MDesc,
                @Pr2m_cd = newEntity.R2MCode,
                @Pr2m_desc = newEntity.R2MDescription,
                @Peff_dt = newEntity.EffectiveDate,
                @PAction = action
            };
        }
    }
    #endregion
}