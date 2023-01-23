using BusinessLayer.Admin.Interfaces;
using BusinessLayer.Common;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Text;

namespace BusinessLayer.BLClassess.Admin
{

    public class BLProductXref : IBLProductXref
    {
        private readonly IProductXrefRepository _ProductXrefRepo;        
        private readonly IProductXrefUpdateRepository _ProductXrefUpdateRepo;

        public BLProductXref(IProductXrefRepository ProductXrefRepo, IProductXrefUpdateRepository ProductXrefUpdateRepo)
        {
            _ProductXrefRepo = ProductXrefRepo;
            _ProductXrefUpdateRepo = ProductXrefUpdateRepo;         
        }

        public List<ProductXrefEntity> SearchProductXref(ProductXrefEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @product_id = searchContext.ProductId                
            };
            MainViewModel<ProductXrefEntity> ModelData = _ProductXrefRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }        
        public ProductXrefEntity UpdateProductXref(ProductXrefEntity updateEntity, ExceptionMessage message)
        {
            object objparams = SetSaveUpdateParams(updateEntity, BusinessUtilities.Edit);
            MainViewModel<ProductXrefEntity> ModelData = _ProductXrefUpdateRepo.SaveUpdateDeleteSPData(objparams, false,message);
            return ModelData.Entity;
        }
        private object SetSaveUpdateParams(ProductXrefEntity newEntity, char v)
        {
            object objparams = new
            {
               @pproduct_id = newEntity.ProductDetail.ProductId ,
               @pprod_eff_dt = newEntity.ProductDetail.ProductEffDate.ToString(BusinessUtilities.DateFormat),
               @pprod_exp_dt = newEntity.ProductDetail.ProductExpDate.HasValue ? Convert.ToDateTime(newEntity.ProductDetail.ProductExpDate).ToString(BusinessUtilities.DateFormat) : null,
               @papply_xref_ind = newEntity.ProductDetail.ApplyXrefIndicator ,
               @pprod_sysgenno = newEntity.ProductDetail.SGenNo,
               @pproduct_rows_str = ConvertXrefProdctsToString(newEntity.ProductXrefDetails)
            };
            return objparams;
        }

        private string ConvertXrefProdctsToString(List<ProductXrefBaseEntity> objXreflist)
        {
            StringBuilder sb = new StringBuilder();
            foreach(ProductXrefBaseEntity objXref in objXreflist )
            {
                string XrefExpDate = objXref.ExpiryDate != null ? Convert.ToDateTime(objXref.ExpiryDate).ToString(BusinessUtilities.DateFormat) : "";
                sb.Append(objXref.SGenNo.ToString() + "~" + objXref.SystemProduct.Trim() + "~" + objXref.EffectiveDate.ToString(BusinessUtilities.DateFormat) + "~" + XrefExpDate + "~"+ objXref.PIT1800Id + "|" );
            }
            return sb.ToString();
        }
    }
}