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
    #region MappingTablesTerritory
    public class BLMappingTablesTerritory : IBLMappingTablesTerritory
    {
        private readonly IMappingTablesTerritoryFeederSystemRepository _MappingTablesTerritoryFeederSystemRepo;
        private readonly IMappingTablesTerritoryRepository _MappingTablesTerritoryRepo;
        private readonly IMappingTablesTerritoryDetailRepository _MappingTablesTerritoryDetailRepo;
        private readonly IMappingTablesTerritoryAUDRepository _MappingTablesTerritoryAUDRepo;

        public BLMappingTablesTerritory(IMappingTablesTerritoryFeederSystemRepository MappingTablesTerritoryFeederSystemRepo, IMappingTablesTerritoryRepository MappingTablesTerritoryRepo, IMappingTablesTerritoryDetailRepository MappingTablesTerritoryDetailRepo,
            IMappingTablesTerritoryAUDRepository MappingTablesTerritoryAUDRepo)
        {
            _MappingTablesTerritoryFeederSystemRepo = MappingTablesTerritoryFeederSystemRepo;
            _MappingTablesTerritoryRepo = MappingTablesTerritoryRepo;
            _MappingTablesTerritoryDetailRepo = MappingTablesTerritoryDetailRepo;
            _MappingTablesTerritoryAUDRepo = MappingTablesTerritoryAUDRepo;
        }

        public List<MappingTablesTerritoryEntity> GetRecordList(MappingTablesTerritoryEntity searchContext, ExceptionMessage message)
        {
            List<MappingTablesTerritoryEntity> modelData = new List<MappingTablesTerritoryEntity>();
            modelData.Add(new MappingTablesTerritoryEntity());
            modelData[0].TerritoryFeederSystemList = _MappingTablesTerritoryFeederSystemRepo.GetSPData(new
            {
                @Ptype_cd = searchContext.TableIndicator,
                @Pinput_date = searchContext.EffectiveDate,
            }, true, message).EntityList;
            modelData[0].TerritoryFeederSystemList.FindAll(o => (o.ChildId.ToLower() == o.ParentId.ToLower())).ForEach(m => m.ParentId = null);

            if (modelData[0].TerritoryFeederSystemList != null && modelData[0].TerritoryFeederSystemList.Count > 0 && modelData[0].TerritoryFeederSystemList[0].ParentId != null)
                modelData[0].TerritoryFeederSystemList[0].ParentId = null;

            GetTerritoryList(searchContext, message, modelData);

            return modelData;
        }

        private void GetTerritoryList(MappingTablesTerritoryEntity searchContext, ExceptionMessage message, List<MappingTablesTerritoryEntity> modelData)
        {
            modelData[0].TerritoryList = _MappingTablesTerritoryRepo.GetSPData(new
            {
                @Ptype_cd = searchContext.TableIndicator,
                @Pbegin_terr = searchContext.EraTerritoryCode,
                @pdate = searchContext.EffectiveDate
            }, true, message).EntityList;
            modelData[0].TerritoryList.FindAll(w => w.ChildId == w.ParentId && w.ChildId == "LTNS&E").ForEach(m => m.ChildId = m.ChildId + "_" + m.LevelNumber);
            

            if (modelData[0].TerritoryList != null && modelData[0].TerritoryList.Count > 0 && modelData[0].TerritoryList[0].ParentId != null)
                modelData[0].TerritoryList[0].ParentId = null;
        }

        public MappingTablesTerritoryEntity GetRecordDetail(MappingTablesTerritoryEntity searchContext, ExceptionMessage message)
        {
            string AlternateTerritoryCode = searchContext.TerritoryDetail.AlternateTerritoryCode;
            string AlternateTerritoryCodeTwo = searchContext.TerritoryDetail.AlternateTerritoryCode2;

            MainViewModel<MappingTablesTerritoryDetailEntity> modelDataDetail = _MappingTablesTerritoryDetailRepo.GetSPData(new
            {
                @Ptable_ind = searchContext.TableIndicator,
                @Palt_terr_cd = searchContext.TerritoryDetail.AlternateTerritoryCode,
                @Palt_terr_cd2 = searchContext.TerritoryDetail.AlternateTerritoryCode2,
                @Pterr_Cd = searchContext.TerritoryCode,
                @PEff_Dt = searchContext.EffectiveDate
            }, message);


            searchContext.TerritoryDetail = modelDataDetail.EntityList.Count > 0 ? modelDataDetail.EntityList[0] : null;
            if (searchContext.TerritoryDetail != null)
            {
                searchContext.TerritoryDetail.AlternateTerritoryCode = AlternateTerritoryCode;
                searchContext.TerritoryDetail.AlternateTerritoryCode2 = AlternateTerritoryCodeTwo;
            }
            return searchContext;
        }

        public void Add(MappingTablesTerritoryEntity updateEntity, ExceptionMessage message)
        {
            MainViewModel<MappingTablesTerritoryEntity> ModelData = _MappingTablesTerritoryAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public MappingTablesTerritoryEntity Update(MappingTablesTerritoryEntity updateEntity, ExceptionMessage message)
        {
            return (_MappingTablesTerritoryAUDRepo.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message)).Entity;
        }

        private object SetSaveUpdateParams(MappingTablesTerritoryEntity newEntity, char action)
        {
            return new
            {
                @Ptable_ind = newEntity.TableIndicator,
                @Palt_terr_cd = newEntity.TerritoryDetail.AlternateTerritoryCode,
                @Palt_terr_cd2 = newEntity.TerritoryDetail.AlternateTerritoryCode2,
                @Pera_terr_cd = newEntity.EraTerritoryCode,
                @Pr2m_cd = newEntity.R2MCode,
                @Pmfm_cd = newEntity.MFMCode,
                @Pterr_xref_eff_dt = newEntity.TerritoryDetail.XrefEffectiveDate,
                @Pterr_xref_exp_dt = newEntity.TerritoryDetail.XrefExpireDate,
                @PAction = action
            };
        }
    }
    #endregion

    #region MappingTablesTerritoryMaintenance 
    public class BLMappingTablesTerritoryMaintenance : IBLMappingTablesTerritoryMaintenance
    {
        private readonly IMappingTablesTerritoryMaintenanceRepository _MappingTablesTerritoryMaintenanceRepository;
        private readonly IMappingTablesTerritoryMaintenanceDetailRepository _MappingTablesTerritoryMaintenanceDetailRepository;
        private readonly IMappingTablesTerritoryMaintenanceAUDRepository _MappingTablesTerritoryMaintenanceAUDRepository;
        private const string DetailMode = "v";

        public BLMappingTablesTerritoryMaintenance(IMappingTablesTerritoryMaintenanceRepository MappingTablesTerritoryMaintenanceRepo, IMappingTablesTerritoryMaintenanceDetailRepository MappingTablesTerritoryMaintenanceDetailRepo,
            IMappingTablesTerritoryMaintenanceAUDRepository MappingTablesTerritoryMaintenanceAUDRepo)
        {
            _MappingTablesTerritoryMaintenanceRepository = MappingTablesTerritoryMaintenanceRepo;
            _MappingTablesTerritoryMaintenanceDetailRepository = MappingTablesTerritoryMaintenanceDetailRepo;
            _MappingTablesTerritoryMaintenanceAUDRepository = MappingTablesTerritoryMaintenanceAUDRepo;
        }

        public List<MappingTablesTerritoryMaintenanceEntity> GetRecordList(MappingTablesTerritoryMaintenanceEntity searchContext, ExceptionMessage message)
        {
            return (_MappingTablesTerritoryMaintenanceRepository.GetSPData(
                new
                {
                    @ind = searchContext.TableIndicator
                }, message)).EntityList;
        }

        public MappingTablesTerritoryMaintenanceEntity GetRecordDetail(MappingTablesTerritoryMaintenanceEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<MappingTablesTerritoryMaintenanceEntity> ModelData = _MappingTablesTerritoryMaintenanceDetailRepository.GetSPData(new
            {
                @mode = DetailMode,
                @ind = searchContext.TableIndicator,
                @Pterr_cd = searchContext.TerritoryCode,
                @Psub_branch = searchContext.SubBranch
            }, true, message, true);
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public void Add(MappingTablesTerritoryMaintenanceEntity updateEntity, ExceptionMessage message)
        {
            MainViewModel<MappingTablesTerritoryMaintenanceEntity> ModelData = _MappingTablesTerritoryMaintenanceAUDRepository.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Add), true, message);
        }

        public MappingTablesTerritoryMaintenanceEntity Update(MappingTablesTerritoryMaintenanceEntity updateEntity, ExceptionMessage message)
        {
            return (_MappingTablesTerritoryMaintenanceAUDRepository.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit), true, message)).Entity;
        }

        public void Delete(MappingTablesTerritoryMaintenanceEntity updateEntity, ExceptionMessage message)
        {
            MainViewModel<MappingTablesTerritoryMaintenanceEntity> ModelData = _MappingTablesTerritoryMaintenanceAUDRepository.SaveUpdateDeleteSPData(SetSaveUpdateParams(updateEntity, BusinessUtilities.Delete), true, message);
        }

        private object SetSaveUpdateParams(MappingTablesTerritoryMaintenanceEntity newEntity, char action)
        {
            return new
            {
                @Pind = newEntity.TableIndicator,
                @PAction = action,
                @Pold_terr_cd = newEntity.OldValues.TerritoryCode,
                @Pold_terr_desc = newEntity.OldValues.TerritoryCodeDescription,
                @Pold_subranch = newEntity.OldValues.SubBranch,
                @Pold_subranch_desc = newEntity.OldValues.SubBranchDescription,
                @Peff_dt = newEntity.EffectiveDate,
                @Pold_bus_Unit = newEntity.OldValues.BusinessUnit,
                @Pold_region = newEntity.OldValues.Region,
                @Pold_country = newEntity.OldValues.Country,
                @Pold_state = newEntity.OldValues.State,
                @Pold_language = newEntity.OldValues.Language,
                @Pterr_cd = newEntity.NewValues.TerritoryCode,
                @Pterr_desc = newEntity.NewValues.TerritoryCodeDescription,
                @Psubranch = newEntity.NewValues.SubBranch,
                @Psubranch_desc = newEntity.NewValues.SubBranchDescription,
                @Pbus_Unit = newEntity.NewValues.BusinessUnit,
                @Pregion = newEntity.NewValues.Region,
                @Pcountry = newEntity.NewValues.Country,
                @Pstate = newEntity.NewValues.State,
                @Planguage = newEntity.NewValues.Language
            };
        }
    }
    #endregion
}