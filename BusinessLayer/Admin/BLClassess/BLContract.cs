using BusinessLayer.Admin.Interfaces;
using BusinessModelEntities.AdminEntities;
using BusinessModelEntities.Common.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using ExceptionHandler;
using System;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.BLClassess.Admin
{
    public class BLContract : IBLContract
    {
        private readonly IContractSearchRepository _contractSearchRepository;
        public BLContract(IContractSearchRepository contractSearchRepository
           )
        {
            _contractSearchRepository = contractSearchRepository;
        }

        public List<ContractEntity> SearchContract(ContractEntity searchContext, ExceptionMessage message)
        {
            int[] rolesList;
            if (String.IsNullOrEmpty(searchContext.SelectedRoles))
            {
                if (searchContext.StakeHolderRoleId != null)
                    rolesList = Enumerable.Repeat(1, 8).ToArray();
                else
                    rolesList = Enumerable.Repeat(0, 8).ToArray();
            }
            else
            {
                rolesList = Enumerable.Repeat(0, 8).ToArray();
                foreach (string value in searchContext.SelectedRoles.Split(','))
                {
                    int index = Convert.ToInt32(value);
                    rolesList[index] = 1;
                }
            }
            object objparams = new
            {
                @Ppart_dept_cd = searchContext.ParticipantDeptId?.ToString(),
                @Pcontract_group_desc = searchContext.ContractGroupName,
                @Pstk_role_id = searchContext.StakeHolderRoleId,
                @Ppart_ind = rolesList[0],
                @Pfso_ind = rolesList[1],
                @Ppayee_ind = rolesList[2],
                @Pcc_ind = rolesList[3],
                @Pcompany_ind = rolesList[4],
                @Pdest_ind = rolesList[5],
                @pbenef_ind = rolesList[6],
                @psecpayee_ind = rolesList[7],
                @Pjob_dept_cd = searchContext.JobCategoryId,
                @Ppart_group_type_cd = searchContext.GroupTypeId
            };
            MainViewModel<ContractEntity> ModelData = _contractSearchRepository.GetSPData(objparams, true, message);
            return ModelData.EntityList;
        }
    }
}
