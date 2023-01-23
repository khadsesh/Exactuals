using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Admin.Repositories;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;


namespace DataAccessLayer.Admin.Repositories
{
    public class ContractSearchRepository : GenericSPRepository<ContractEntity, npc_sp_par_getset_consrch_Result>, IContractSearchRepository
    {
        public ContractSearchRepository() : base(AdminProcNames.ContractSearchRepository)
        {
        }
        protected override List<ContractEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_consrch_Result> spResult)
        {
            List<ContractEntity> objContractEntity = new List<ContractEntity>();
            objContractEntity = spResult.Select(a => new ContractEntity
            {
                ContractNumber = a.oblig == null ? null :  a.oblig.Trim(),
                ContractGroupName = a.contract_group_desc == null ? null: a.contract_group_desc.Trim(),
                StakeHolderName = a.part_desc == null ? null : a.part_desc.Trim(),
                ContractGroupId = a.group_id,
                ContractId = a.contract_id,
                ParticipantDeptId = a.part_dept_cd,
                RoleType = a.stk_role_type == null ? null :  a.stk_role_type.Trim()
            }).ToList();
            return objContractEntity;
        }
    }
}
