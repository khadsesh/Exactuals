using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLFinancialTblsTerrTypeCds : IBLFinancialTblsTerrTypeCds
    {
        private readonly IFinancialTblsTerrTypeCdsRepository _FinancialTerrTypeCdsRepo;
        private readonly IFinancialTblsTerrTypeCdsAUDRepository _FinancialTerrTypeCdsAUDRepo;
        private readonly IFinancialTblsTerrTypeCdsDetailRepository _FinancialTerrTypeCdsDetailsRepo;

        public BLFinancialTblsTerrTypeCds(IFinancialTblsTerrTypeCdsRepository FinancialTerrTypeCdsRepo,
           IFinancialTblsTerrTypeCdsAUDRepository FinancialTerrTypeCdsAUDRepo,
           IFinancialTblsTerrTypeCdsDetailRepository FinancialTerrTypeCdsDetailRepo)
        {
            _FinancialTerrTypeCdsRepo = FinancialTerrTypeCdsRepo;
            _FinancialTerrTypeCdsAUDRepo = FinancialTerrTypeCdsAUDRepo;
            _FinancialTerrTypeCdsDetailsRepo = FinancialTerrTypeCdsDetailRepo;
        }

        public List<FinancialTblsTerrTypeCdsEntity> GetFinancialTerrTypeCdsItem(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message)
        {
            //object objparams = new
            //{
            //    @Terr_Type_Cd = entity.TerrTypeCd
           
            //};
            MainViewModel<FinancialTblsTerrTypeCdsEntity> ModelData = _FinancialTerrTypeCdsRepo.GetSPData(new object { }, message);
            return ModelData.EntityList;
        }

        public void AddTerrTypeCd(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Add);
            MainViewModel<FinancialTblsTerrTypeCdsEntity> ModelData = _FinancialTerrTypeCdsAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        public FinancialTblsTerrTypeCdsEntity UpdateTerrTypeCd(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Edit);
            MainViewModel<FinancialTblsTerrTypeCdsEntity> ModelData = _FinancialTerrTypeCdsAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
            return ModelData.Entity;
        }

        public void DeleteTerrTypeCd(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Delete);
            MainViewModel<FinancialTblsTerrTypeCdsEntity> ModelData = _FinancialTerrTypeCdsAUDRepo.SaveUpdateDeleteSPData(objparams, true, message);
        }

        private object SetSaveUpdateParams(FinancialTblsTerrTypeCdsEntity newEntity, char action)
        {
            object objparams = new
            {
                @Pterr_type_cd = newEntity.TerrTypeCd,
                @Pdesc = newEntity.TerrTypeDesc,
                @PAction = action
                

            };
            return objparams;
        }

        public FinancialTblsTerrTypeCdsEntity GetFinancialTerrTypeCdsDetail(FinancialTblsTerrTypeCdsEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pterr_type_code = entity.TerrTypeCd

            };
            MainViewModel<FinancialTblsTerrTypeCdsEntity> ModelData = _FinancialTerrTypeCdsDetailsRepo.GetSPData(objparams, true, message);
            return ModelData.EntityList[0];
        }
    }
}
