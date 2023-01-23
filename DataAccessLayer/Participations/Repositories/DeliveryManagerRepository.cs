using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{
    public class DeliveryManagerListRepository : GenericSPRepository<DeliveryManagerGridModel, npc_sp_par_getesd_delivery_payee_list_Result>, IDeliveryManagerListRepository
    {
        public DeliveryManagerListRepository() : base(ParProcNames.DeliveryManagerList)
        {
        }

        protected override List<DeliveryManagerGridModel> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getesd_delivery_payee_list_Result> spResult)
        {
            return (from a in spResult
                    select new DeliveryManagerGridModel
                    {
                        TranId = a.tran_id,
                        Obligation = a.oblig,
                        ESDDeliveryRequestId = a.esd_delivery_request_id,
                        GroupId = a.group_id,
                        PayeeId = a.payee_id,
                        StmtId = a.stmt_id,
                        ContactName = a.contact_name,
                        ContactType = a.contact_type,
                        PayeeName = a.payee_nm,
                        ContractGroupDescription = a.contract_group_desc,
                        ParticipantName = a.sname,
                        DayId = a.dayid,
                        DayIdDate = a.day_id,
                        DueDate = a.due_dt,
                        EmailDate = a.email_dt,
                        PaymentDate = a.pymt_dt,
                        TotalAmountDue = a.total_amount_due,
                        PaymentStatus = a.pymt_status,
                        EmailStatus = a.email_status,
                        EmailStatusCode = a.email_status_cd,
                        PrTransType = a.pr_trans_type,
                        MultiProductIndicator = a.multi_product_ind,
                        DeliveryMethod = a.Delivery_Method,
                        PayeeStakeholderRoleId = a.payee_stk_role_id
                    }).ToList();
        }
    }

    public class DeliveryManagerPymtAutocompleteRepository : GenericSPRepository<DeliveryManagerEntity, npc_sp_par_get_pymt_status_con_type_Result>, IDeliveryManagerPymtAutocompleteRepository
    {
        public DeliveryManagerPymtAutocompleteRepository() : base(ParProcNames.DeliveryManagerPymtAutocomplete)
        {
        }
    }

    public class PayeeSearchRepository : GenericSPRepository<PayeeSearchEntity, npc_sp_par_get_contract_payee_Result>, IPayeeSearchRepository
    {
        public PayeeSearchRepository() : base(ParProcNames.PayeeSearch)
        {
        }

        protected override List<PayeeSearchEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_get_contract_payee_Result> spResult)
        {
            return (from a in spResult
                    select new PayeeSearchEntity
                    {
                        PayeeId = a.payee_id,
                        PayeeName = a.payee_nm
                    }).ToList();
        }
    }

    public class DeliveryManagerHoldStmtRepository : GenericSPRepository<DeliveryManagerEntity, npc_sp_par_setesd_pymt_Comments_Result>, IDeliveryManagerHoldStmtRepository
    {
        public DeliveryManagerHoldStmtRepository() : base(ParProcNames.DeliveryManagerHoldStmt)
        {
        }
    }

    public class DeliveryManagerReleaseStmtRepository : GenericSPRepository<DeliveryManagerEntity, npc_sp_par_setesd_pymt_ResetEmailStatus_Result>, IDeliveryManagerReleaseStmtRepository
    {
        public DeliveryManagerReleaseStmtRepository() : base(ParProcNames.DeliveryManagerReleaseStmt)
        {
        }
    }

    public class DeliveryManagerCancelStmtRepository : GenericSPRepository<DeliveryManagerEntity, npc_sp_par_setesd_pymt_CancelEmailStatus_Result>, IDeliveryManagerCancelStmtRepository
    {
        public DeliveryManagerCancelStmtRepository() : base(ParProcNames.DeliveryManagerCancelStmt)
        {
        }
    }

    public class DeliveryManagerHoldPymtRepository : GenericSPRepository<DeliveryManagerEntity, npc_sp_par_pymt_create_ap_Result>, IDeliveryManagerHoldPymtRepository
    {
        public DeliveryManagerHoldPymtRepository() : base(ParProcNames.DeliveryManagerHoldPymt)
        {
        }
    }

    public class DeliveryManagerUpdateDateRepository : GenericSPRepository<DeliveryManagerEntity, npc_sp_par_pymt_UpdateEmailDate_Result>, IDeliveryManagerUpdateDateRepository
    {
        public DeliveryManagerUpdateDateRepository() : base(ParProcNames.DeliveryManagerUpdateDate)
        {
        }
    }

    public class DeliveryManagerViewRepository : GenericSPRepository<DeliveryManagerEntity, npc_sp_par_getesd_delivery_contact_list_Result>, IDeliveryManagerViewRepository
    {
        public DeliveryManagerViewRepository() : base(ParProcNames.DeliveryManagerView)
        {
        }

        protected override List<DeliveryManagerEntity> SetEntityResult(ExceptionMessage message, IEnumerable<npc_sp_par_getesd_delivery_contact_list_Result> spResult)
        {
            return (from a in spResult
                    select new DeliveryManagerEntity
                    {
                        ESDDeliveryRequestId = a.esd_delivery_request_id,
                        Obligation = a.oblig,
                        PayeeId = a.payee_id,
                        SystemCodeDescription = a.system_code_desc,
                        ContactName = a.contact_name,
                        EmailToAddress = a.email_to_address,
                        EmailStatus = a.EmailStatusCode,
                        Comments = a.comments,
                        CommonCode = a.common_cd,
                        DistributionSystem = a.Distribution_System,
                        VendorEmployee = a.Vendor_Empl,
                        CheckNumber = a.CheckNumber,
                        ESDCancelComment = a.esd_cancel_comment,
                        CheckDate = a.CheckDate
                    }).ToList();
        }
    }
}