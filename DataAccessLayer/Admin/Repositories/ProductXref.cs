using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;


namespace DataAccessLayer.Admin.Repositories
{
    public class ProductXrefRepository : GenericSPRepository<ProductXrefEntity, npc_sp_com_getprd_keyxref_Result>, IProductXrefRepository
    {
        public ProductXrefRepository() : base(AdminProcNames.ProductXrefRepository)
        {
        }

        protected override List<ProductXrefEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_com_getprd_keyxref_Result> spResult)
        {
            List<ProductXrefBaseEntity> objListDataXref = new List<ProductXrefBaseEntity>();
            List<ProductXrefEntity> objListData = new List<ProductXrefEntity>();

            objListDataXref = (from a in spResult
                                    select new ProductXrefBaseEntity
                                    {
                                        SGenNo = a.sgenno,
                                        SystemNumberId = a.sysnumid,
                                        SystemProduct = a.sysprod,
                                        UPDNumber = a.updnbr,
                                        PICNumber = a.picnbr,
                                        ProductId = a.product_id,
                                        VersionId = a.version_id,
                                        ProductEffDate = a.eff_Dt ,
                                        ProductExpDate = a.exp_dt ,
                                        Column1 = a.No_column_name1,
                                        EffectiveDate = a.prod_eff_dt,
                                        ExpiryDate = a.prod_exp_dt,                                        
                                        SelectionFormatCode = a.selection_format_cd,
                                        SelectionLabelCode = a.selection_label_cd,
                                        CrossRefrenceNumber = a.cross_ref_num,
                                        PIT1800Id = a.pit1800_id,
                                    }).ToList();
            objListData.Add( new ProductXrefEntity { ProductXrefDetails = objListDataXref } );
            return objListData;
        }
    }
       
    public class ProductXrefUpdateRepository : GenericSPRepository<ProductXrefEntity, npc_sp_com_updprd_keyxrefdtl_Result>, IProductXrefUpdateRepository
    {
        public ProductXrefUpdateRepository() : base(AdminProcNames.ProductXrefUpdateRepository)
        {
        }
    }

}