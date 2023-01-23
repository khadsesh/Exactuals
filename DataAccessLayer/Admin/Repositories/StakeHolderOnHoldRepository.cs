using BusinessModelEntities.AdminEntities;
using DataAccessLayer.Admin.DBEntities;
using DataAccessLayer.Admin.Interfaces;
using DataAccessLayer.Common.Repositories;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;
using System;

namespace DataAccessLayer.Admin.Repositories
{
    public class StakeHolderOnHoldSearchRepository : GenericSPRepository<StakeHolderOnHoldGridModel, npc_sp_par_getset_con_onholdlst_Result>, IStakeHolderOnHoldSearchRepository
    {
        public StakeHolderOnHoldSearchRepository() : base(AdminProcNames.StakeHolderOnHoldSearchRepository)
        {
        }
        protected override List<StakeHolderOnHoldGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_con_onholdlst_Result> spResult)
        {
            List<StakeHolderOnHoldGridModel> objStakeHolderOnHoldEntity = new List<StakeHolderOnHoldGridModel>();
            objStakeHolderOnHoldEntity = spResult.Select(a => new StakeHolderOnHoldGridModel
            {
                ParentHoldId = a.parent_hold_id,
                ChildHoldId = a.child_hold_id,
                ContractGroupId = a.group_id,
                ContractGroupName = (a.contract_group_desc ?? "").Trim(),
                ContractId = a.contract_id,
                ContractName = (a.contract_nbr ?? "").Trim(),
                ParticipantName = (a.participant ?? "").Trim(),
                PayeeName = (a.Payee_name ?? "").Trim(),
                PeriodEnd = a.period_end,
                HoldType = a.hold_type,
                HoldTypeDescription = (a.hold_type_desc ?? "").Trim(),
                ActiveIndicatorDesc = a.active_ind,
                AmountOnHold = a.amount_on_hold,
                AddressOnHold = a.address_on_hold,
                RoutingStatus = a.route_status,
                StatementType = a.stmt_type,
                ReasonName = (a.hold_reason ?? "").Trim(),
                Comments = (a.hold_comments ?? "").Trim(),
                ReleasedAsOfDate = a.released_dt,
                RevisedBy = a.released_by,
                RevisedDate = a.released_dt
            }).ToList();
            return objStakeHolderOnHoldEntity;
        }
    }

    public class StakeHolderOnHoldActiveDatesRepository : GenericSPRepository<StakeHolderOnHoldActiveDates, npc_sp_par_getset_con_onhold_stkactivedates_Result>, IStakeHolderOnHoldActiveDatesRepository
    {
        public StakeHolderOnHoldActiveDatesRepository() : base(AdminProcNames.StakeHolderOnHoldActiveDatesRepository)
        { }

        protected override List<StakeHolderOnHoldActiveDates> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_con_onhold_stkactivedates_Result> spResult)
        {
            List<StakeHolderOnHoldActiveDates> objStakeHolderOnHoldEntity = new List<StakeHolderOnHoldActiveDates>();
            objStakeHolderOnHoldEntity = spResult.Select(a => new StakeHolderOnHoldActiveDates
            {
                PeriodFrom = a.period_from,
                PeriodTo = a.period_to
            }).ToList();
            return objStakeHolderOnHoldEntity;
        }
    }
    public class StakeHolderOnHoldDetailRepository : GenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_getset_con_onholddetail_Result>, IStakeHolderOnHoldDetailRepository
    {
        public StakeHolderOnHoldDetailRepository() : base(AdminProcNames.StakeHolderOnHoldDetailRepository)
        {
        }

        protected override List<StakeHolderOnHoldEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_con_onholddetail_Result> spResult)
        {
            List<StakeHolderOnHoldEntity> objStakeHolderOnHoldEntity = new List<StakeHolderOnHoldEntity>();

            objStakeHolderOnHoldEntity = spResult.Select(a => new StakeHolderOnHoldEntity
            {
                HoldType = a.hold_type,
                StakeHolderName = (a.stk_name ?? "").Trim(),
                StakeHolderId = a.stk_id,
                StakeHolderRoleId = a.stk_role_id,
                AddressId = a.address_id,
                ContractGroupName = (a.group_desc ?? "").Trim(),
                ContractName = (a.contract_nbr ?? "").Trim(),
                ContractId = a.contract_id,
                PayeeId = a.payee_id,
                AmountOnHold = a.conversion_amt,
                PeriodEnd = a.period_end_dt,
                ReasonId = a.hold_reason_cd,
                Comments = (a.hold_comments ?? "").Trim(),
                Createdby = a.created_by,
                CreatedDate = a.created_dt,
                RevisedBy = a.revised_by,
                RevisedDate = a.revised_dt,
                PayeeName = (a.payee_name ?? "").Trim(),
                ReasonName = (a.hold_reason_desc ?? "").Trim(),
                AddressOnHold = a.address_on_hold,
                ParentHoldId = a.hold_id
            }).ToList();
            return objStakeHolderOnHoldEntity;
        }
    }
    public class StakeHolderOnHoldUpdateRepository : GenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_updset_con_onholddetail_Result>, IStakeHolderOnHoldUpdateRepository
    {
        public StakeHolderOnHoldUpdateRepository() : base(AdminProcNames.StakeHolderOnHoldUpdateRepository)
        {
        }
    }
    public class StakeHolderOnHoldExtendNextPeriodEndRepository : GenericSPRepository<StakeHolderExtendNextPeriodEnd, npc_sp_par_getset_con_onhold_extend_nextperiodend_Result>, IStakeHolderOnHoldExtendNextPeriodEndRepository
    {
        public StakeHolderOnHoldExtendNextPeriodEndRepository() : base(AdminProcNames.StakeHolderOnHoldExtendNextPeriodEndRepository)
        {
        }
        protected override List<StakeHolderExtendNextPeriodEnd> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_con_onhold_extend_nextperiodend_Result> spResult)
        {
            List<StakeHolderExtendNextPeriodEnd> objStakeHolderExtendNextPeriodEnd = new List<StakeHolderExtendNextPeriodEnd>();
            objStakeHolderExtendNextPeriodEnd = spResult.Select(a => new StakeHolderExtendNextPeriodEnd
            {
                PeriodEnd = a.extended_dt,
                ExtendDateIndicator = a.no_more_date_to_extend_ind
            }).ToList();
            return objStakeHolderExtendNextPeriodEnd;

        }
    }
    public class StakeHolderOnHoldExtendDetailsRepository : GenericSPRepository<StakeHolderOnHoldDetails, npc_sp_par_getset_con_onhold_extend_Result>, IStakeHolderOnHoldExtendDetailsRepository
    {
        public StakeHolderOnHoldExtendDetailsRepository() : base(AdminProcNames.StakeHolderOnHoldExtendRepository)
        {
        }
        protected override List<StakeHolderOnHoldDetails> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_con_onhold_extend_Result> spResult)
        {
            List<StakeHolderOnHoldDetails> objStakeHolderOnHoldEntity = new List<StakeHolderOnHoldDetails>();
            objStakeHolderOnHoldEntity = spResult.Select(a => new StakeHolderOnHoldDetails
            {
                HoldType = a.hold_type,
                StakeHolderName = (a.stk_name ?? "").Trim(),
                StakeHolderId = a.stk_id,
                AddressId = a.address_id,
                ContractGroupName = (a.contract_group_desc ?? "").Trim(),
                ContractNumber = (a.contract_nbr ?? "").Trim(),
                ContractId = a.contract_id,
                PayeeId = a.payee_id,
                AmountOnHold = a.conversion_amt,
                PeriodEnd = a.period_end_dt,
                ReasonId = a.hold_reason_cd,
                Comments = (a.hold_comments ?? "").Trim(),
                AddressOnHold = String.IsNullOrEmpty(a.address_on_hold) ? "All" : a.address_on_hold,
                Createdby = a.created_by,
                CreatedDate = a.created_dt,
                RevisedBy = a.revised_by,
                RevisedDate = a.revised_dt,
                PayeeName = (a.payee_name ?? "").Trim(),
                ReasonName = (a.hold_reason_desc ?? "").Trim(),
                ParentHoldId = a.hold_id
            }).ToList();
            return objStakeHolderOnHoldEntity;

        }
    }
    public class StakeHolderOnHoldUpdateExtendDetailsRepository : GenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_updset_con_onhold_extend_Result>, IStakeHolderOnHoldUpdateExtendDetailsRepository
    {
        public StakeHolderOnHoldUpdateExtendDetailsRepository() : base(AdminProcNames.StakeHolderOnHoldUpdateExtendRepository)
        {
        }
    }
    public class StakeHolderOnHoldReleaseDetailsRepository : GenericSPRepository<StakeHolderOnHoldDetails, npc_sp_par_getset_con_onhold_release_hdr_Result>, IStakeHolderOnHoldReleaseDetailsRepository
    {
        public StakeHolderOnHoldReleaseDetailsRepository() : base(AdminProcNames.StakeHolderOnHoldReleaseRepository)
        {
        }
        protected override List<StakeHolderOnHoldDetails> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_con_onhold_release_hdr_Result> spResult)
        {
            List<StakeHolderOnHoldDetails> objStakeHolderOnHoldEntity = new List<StakeHolderOnHoldDetails>();
            objStakeHolderOnHoldEntity = spResult.Select(a => new StakeHolderOnHoldDetails
            {
                HoldType = a.hold_type,
                StakeHolderName = (a.stk_name ?? "").Trim(),
                ContractGroupName = (a.group_desc ?? "").Trim(),
                ContractNumber = a.contract_nbr,
                ParticipantName = (a.participant ?? "").Trim(),
                PayeeName = (a.payee ?? "").Trim(),
                PeriodEnd = a.period_end_date
            }).ToList();
            return objStakeHolderOnHoldEntity;

        }
    }
    public class StakeHolderOnHoldReleaseListRepository : GenericSPRepository<StakeHolderOnHoldDetails, npc_sp_par_getset_con_onhold_release_lst_Result>, IStakeHolderOnHoldReleaseListRepository
    {
        public StakeHolderOnHoldReleaseListRepository() : base(AdminProcNames.StakeHolderOnHoldReleaseListRepository)
        {
        }
        protected override List<StakeHolderOnHoldDetails> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getset_con_onhold_release_lst_Result> spResult)
        {
            List<StakeHolderOnHoldDetails> objStakeHolderOnHoldEntity = new List<StakeHolderOnHoldDetails>();
            objStakeHolderOnHoldEntity = spResult.Select(a => new StakeHolderOnHoldDetails
            {
                ChildHoldId = a.child_hold_id,
                DayId = a.day_id,
                ContractGroupName = (a.contract_group_desc ?? "").Trim(),
                ContractNumber = (a.contract_nbr ?? "").Trim(),
                ParticipantName = (a.participant ?? "").Trim(),
                PayeeName = (a.Payee_name ?? "").Trim(),
                PeriodEnd = a.period_end,
                AmountOnHold = a.amount_on_hold,
                ActiveIndicatorDesc = a.in_FCA_ind
            }).ToList();
            return objStakeHolderOnHoldEntity;
        }
    }
    public class StakeHolderOnHoldUpdateReleaseDetailsRepository : GenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_updset_con_onhold_release_Result>, IStakeHolderOnHoldUpdateReleaseDetailsRepository
    {
        public StakeHolderOnHoldUpdateReleaseDetailsRepository() : base(AdminProcNames.StakeHolderOnHoldUpdateReleaseDetailsRepository)
        {
        }
    }
    public class StakeHolderOnHoldUpdateReinstateDetailsRepository : GenericSPRepository<StakeHolderOnHoldEntity, npc_sp_par_updset_con_onhold_reinstate_Result>, IStakeHolderOnHoldUpdateReinstateDetailsRepository
    {
        public StakeHolderOnHoldUpdateReinstateDetailsRepository() : base(AdminProcNames.StakeHolderOnHoldUpdateReinstateDetailsRepository)
        {
        }
    }
}
