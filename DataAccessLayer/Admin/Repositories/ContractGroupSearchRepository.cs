using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Admin.Repositories
{
    public class ContractGroupSearchRepository : GenericSPRepository<ContractGroupEntity, npc_sp_par_getset_congrpsrch_Result>, IContractGroupSearchRepository
    {
        public ContractGroupSearchRepository() : base(AdminProcNames.ContractGroupSearchRepository)
        {
        }

        protected override List<ContractGroupEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_congrpsrch_Result> spResult)
        {
            List<ContractGroupEntity> objContractGroupEntity = new List<ContractGroupEntity>();
            objContractGroupEntity = spResult.Select(a => new ContractGroupEntity
            {

                ContractGroupId = String.IsNullOrEmpty(a.contract_group_nbr) ? null : (int?)Convert.ToInt32(a.contract_group_nbr),
                ContractGroupName = a.contract_group_desc

            }).ToList();
            return objContractGroupEntity;
        }
    }
}
