using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLCodesMarketList : IBLCodesMarketList
    {
        private readonly ICodesMarketListDetailRepository _CodesMarketListDetailRepo;
        private readonly ICodesMarketListRepository _CodesMarketListRepo;
        private readonly ICodesMarketListDetailAUDRepository _CodesMarketListDetailAUDRepo;
        public BLCodesMarketList(
           ICodesMarketListDetailRepository CodesMarketListDetailRepo, 
           ICodesMarketListRepository CodesMarketListRepo,
           ICodesMarketListDetailAUDRepository CodesMarketListDetailAUDRepo
            )
        {
            _CodesMarketListDetailRepo = CodesMarketListDetailRepo;
            _CodesMarketListRepo = CodesMarketListRepo;
            _CodesMarketListDetailAUDRepo = CodesMarketListDetailAUDRepo;
        }

        public void AddMarketCodeDetail(CodesMarketListEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Add);
            MainViewModel<CodesMarketListEntity> ModelData = _CodesMarketListDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        public void DeleteMarketCodeDetail(CodesMarketListEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Delete);
            MainViewModel<CodesMarketListEntity> ModelData = _CodesMarketListDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }

        public CodesMarketListEntity GetMarketCodeDetail(CodesMarketListEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pmktind = entity.MarketIndicator,
                @cd = entity.Code
            };
            MainViewModel<CodesMarketListEntity> ModelData = _CodesMarketListDetailRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList[0];
        }

        public List<CodesMarketListEntity> GetMarketCodeList(CodesMarketListEntity entity, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pmktind = entity.MarketIndicator,
            };
            MainViewModel<CodesMarketListEntity> ModelData = _CodesMarketListRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }

        public CodesMarketListEntity UpdateMarketCodeDetail(CodesMarketListEntity entity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(entity, BusinessUtilities.Edit);
            MainViewModel<CodesMarketListEntity> ModelData = _CodesMarketListDetailAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }

        private object SetSaveUpdateParams(CodesMarketListEntity newEntity, char action)
        {
            object objparams = new
            {
                @Pmktind = newEntity.MarketIndicator,
                @cd = newEntity.Code,
                @desc = newEntity.Description,
                @Pdefault_mkt_ind = newEntity.MarketDefault,
                @PAction = action
            };

            return objparams;
        }
    }
}