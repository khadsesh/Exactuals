using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLProductLocation : IBLProductLocation
    {
        private readonly IProductLocationRepository _ProductLocationRepo;
        private readonly IProductLocationDetailRepository _ProductLocationDetailRepo;
        private readonly IProductLocationAUDRepository _ProductLocationAUDRepo;
        public BLProductLocation(IProductLocationRepository ProductLocationRepo, IProductLocationDetailRepository ProductLocationDetailRepo, IProductLocationAUDRepository ProductLocationAUDRepo)
        {
            _ProductLocationRepo = ProductLocationRepo;
            _ProductLocationDetailRepo = ProductLocationDetailRepo;
            _ProductLocationAUDRepo = ProductLocationAUDRepo;
        }
        public List<ProductLocationEntity> GetProductLocation(ProductLocationEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pprdid = searchContext.ProductId,
            };
            MainViewModel<ProductLocationEntity> ModelData = _ProductLocationRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }
        public ProductLocationEntity GetProductLocationDetail(ProductLocationEntity searchContext, ExceptionMessage message)
        {
            object objparams = new { @Pprdid = searchContext.ProductId, @Ptaxcd = searchContext.PayTaxCode};
            //MainViewModel<ProductLocationEntity> ModelData = _ProductLocationDetailRepo.GetSPData(objparams, true);
            MainViewModel<ProductLocationEntity> ModelData = _ProductLocationDetailRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList[0];
        }
        public void AddProductLocation(ProductLocationEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Add);
            MainViewModel<ProductLocationEntity> ModelData = _ProductLocationAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }
        public ProductLocationEntity UpdateProductLocation(ProductLocationEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<ProductLocationEntity> ModelData = _ProductLocationAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
            return ModelData.Entity;
        }
        public void DeleteProductLocationThroughEntity(ProductLocationEntity deleteEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(deleteEntity, BusinessUtilities.Delete);
            MainViewModel<ProductLocationEntity> ModelData = _ProductLocationAUDRepo.SaveUpdateDeleteSPData(objparams, true,message);
        }
        private object SetSaveUpdateParams(ProductLocationEntity newEntity, char v)
        {
            object objparams = new
            {
                @Prdid = newEntity.ProductId,
                @Ptaxcd = Convert.ToInt32(newEntity.PayTaxCode),
                @Pdays = newEntity.DaysAtLocation,
                @PDefaultStInd = Convert.ToInt32(newEntity.DefaultStIndex),
                @PAction =v
            };
            return objparams;
        }
    }
}