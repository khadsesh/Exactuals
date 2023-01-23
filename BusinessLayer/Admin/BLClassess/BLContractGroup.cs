using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLContractGroup: IBLContractGroup
    {
        
        private readonly IContractGroupSearchRepository _contractGroupSearchRepository;    
        public BLContractGroup(
            IContractGroupSearchRepository contractGroupSearchRepository
           )
        {
            _contractGroupSearchRepository = contractGroupSearchRepository;           
        }

        public List<ContractGroupEntity> SearchContractGroup(ContractGroupEntity searchContext, ExceptionMessage message)
        {
            object objparams = new
            {
                @Pcontract_grp_desc = searchContext.ContractGroupName
            };
            MainViewModel<ContractGroupEntity> ModelData = _contractGroupSearchRepository.GetSPData(objparams, true,message);
            return ModelData.EntityList;
        }
    }
}
