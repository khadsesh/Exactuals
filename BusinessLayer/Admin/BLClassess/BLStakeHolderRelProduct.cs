using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;


namespace BusinessLayer.BLClassess.Admin
{
    public class BLStakeHolderRelProduct : IBLStakeHolderRelProduct
    {
        private readonly IStakeHolderRelProductRepository _StakeHolderRefProductRepo;
       
        public BLStakeHolderRelProduct(IStakeHolderRelProductRepository StakeHolderRefProductRepo)
        {
            _StakeHolderRefProductRepo = StakeHolderRefProductRepo;            
        }
        public List<StakeHolderRelProductEntity> GetStakeHolderRelProductDetail(StakeHolderRelProductEntity searchContext, ExceptionMessage message)
        {
            string applicationDescription = string.Empty;
            switch(searchContext.ApplicationId)
            {
                case 1002:
                    applicationDescription = "R";
                    break;
                case 1003:
                    applicationDescription = "P";
                    break;              
                default:
                    applicationDescription = "A";
                    break;
            }
            object objparams = new
            {
                @Papp_ind = applicationDescription,
                @Pstk_roleid = searchContext.StakeHolderRoleId,  ///108480,
                @Pstk_id = searchContext.StakeHolderId
            };
            MainViewModel<StakeHolderRelProductEntity> ModelData = _StakeHolderRefProductRepo.GetSPData(objparams, true,message);
            return ModelData.EntityList;
            
       
        }
    }
}
