using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLFinancialTblsTerritoryCodes : IBLFinancialTblsTerritoryCodes
    {
        private IFinancialTblsTerritoryCodesListRepository _FinancialTblsTerritoryCodesListRepo;
        private IFinancialTblsTerritoryCodesDetailRepository _FinancialTblsTerritoryCodesDetailRepo;
        private IFinancialTblsTerritoryCodesDetailAUDRepository _FinancialTblsTerritoryCodesDetailAUDRepo;
        private IFinancialTblsTerritoryCodesCopyMoveRepository _FinancialTblsTerritoryCodesCopyMoveRepo;
        public BLFinancialTblsTerritoryCodes
            (
            IFinancialTblsTerritoryCodesListRepository FinancialTblsTerritoryCodesListRepo,
            IFinancialTblsTerritoryCodesDetailRepository FinancialTblsTerritoryCodesDetailRepo,
            IFinancialTblsTerritoryCodesDetailAUDRepository FinancialTblsTerritoryCodesDetailAUDRepo,
            IFinancialTblsTerritoryCodesCopyMoveRepository FinancialTblsTerritoryCodesCopyMoveRepo
            )
        {
            _FinancialTblsTerritoryCodesListRepo = FinancialTblsTerritoryCodesListRepo;
            _FinancialTblsTerritoryCodesDetailRepo = FinancialTblsTerritoryCodesDetailRepo;
            _FinancialTblsTerritoryCodesDetailAUDRepo = FinancialTblsTerritoryCodesDetailAUDRepo;
            _FinancialTblsTerritoryCodesCopyMoveRepo = FinancialTblsTerritoryCodesCopyMoveRepo;
        }


        public void DeleteTerritoryCodes(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(FinancialTblsTerritoryCodesEntity, BusinessUtilities.Delete);
            MainViewModel<FinancialTblsTerritoryCodesEntity> ModelData = _FinancialTblsTerritoryCodesDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public FinancialTblsTerritoryCodesEntity GetFinancialTblsTerritoryDetail(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pterr_cd = FinancialTblsTerritoryCodesEntity.TerritoryCode,
            };
            MainViewModel<FinancialTblsTerritoryCodesEntity> ModelData = _FinancialTblsTerritoryCodesDetailRepo.GetSPData(objparams, true, message);            
            return ModelData.EntityList != null ? ModelData.EntityList.FirstOrDefault() : null;
        }

        public List<FinancialTblsTerritoryCodesEntity> GetFinancialTblsTerritoryTreeList(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @root_terr_cd = FinancialTblsTerritoryCodesEntity.RootTerritory,
            };
            MainViewModel<FinancialTblsTerritoryCodesEntity> ModelData = _FinancialTblsTerritoryCodesListRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }

        public void SaveFinancialTblsTerritoryDetail(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(FinancialTblsTerritoryCodesEntity, BusinessUtilities.Add);
            MainViewModel<FinancialTblsTerritoryCodesEntity> ModelData = _FinancialTblsTerritoryCodesDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public FinancialTblsTerritoryCodesEntity UpdateFinancialTblsTerritoryDetail(FinancialTblsTerritoryCodesEntity FinancialTblsTerritoryCodesEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(FinancialTblsTerritoryCodesEntity, BusinessUtilities.Edit);
            MainViewModel<FinancialTblsTerritoryCodesEntity> ModelData = _FinancialTblsTerritoryCodesDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(FinancialTblsTerritoryCodesEntity entity, char action)
        {
            object objparams = new
            {
                @Porig_terr_cd = entity.OriginalTerritoryCode,
                @Pterr_cd = entity.TerritoryCode,
                @Pterr_type_cd = entity.TerritoryTypeCode,
                @Pterr_nm = entity.TerritoryName,
                @Pshort_nm = entity.ShortName,
                @Plang_cd = entity.LanguageCode,
                @Pbegin_dt = entity.ValidBeginingDate,
                @Pend_dt = entity.ValidEndDate,
                @PAction = action
            };
            return objparams;
        }

        public void CopyMoveTerritoryCodes(FinancialTblsTerritoryCodesEntity financialTblsTerritoryCodesEntity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pcopymove_ind = financialTblsTerritoryCodesEntity.MoveTerritoryCodes.CopyMoveIndicator,
                @Psrc_terr_root_cd = financialTblsTerritoryCodesEntity.MoveTerritoryCodes.SourceTerritoryRootCode,
                @Psrc_terr_cd = financialTblsTerritoryCodesEntity.MoveTerritoryCodes.SourceTerritoryCode,
                @Psrc_terr_type_cd = financialTblsTerritoryCodesEntity.MoveTerritoryCodes.SourceTerritoryTypeCode,
                @Pdest_terr_root_cd = financialTblsTerritoryCodesEntity.MoveTerritoryCodes.DestinationTerritoryRootcode,
                @Pdest_terr_cd = financialTblsTerritoryCodesEntity.MoveTerritoryCodes.DestinationTerritoryCode,
                @Pdest_terr_type_cd = financialTblsTerritoryCodesEntity.MoveTerritoryCodes.DestinationTerritoryTypeCode,
                @Psuper_terr_cd = financialTblsTerritoryCodesEntity.MoveTerritoryCodes.SuperTerritoryCode,
            };
            MainViewModel<FinancialTblsTerritoryCodesEntity> ModelData = _FinancialTblsTerritoryCodesCopyMoveRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }       
    }
}

