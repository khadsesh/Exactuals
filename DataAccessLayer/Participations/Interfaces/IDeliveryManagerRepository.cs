using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{
    public interface IDeliveryManagerListRepository : IGenericSPRepository<DeliveryManagerGridModel, npc_sp_par_getesd_delivery_payee_list_Result> { }
    public interface IDeliveryManagerPymtAutocompleteRepository : IGenericSPRepository<DeliveryManagerEntity, npc_sp_par_get_pymt_status_con_type_Result> { }    
    public interface IDeliveryManagerViewRepository : IGenericSPRepository<DeliveryManagerEntity, npc_sp_par_getesd_delivery_contact_list_Result> { }
    public interface IDeliveryManagerHoldStmtRepository : IGenericSPRepository<DeliveryManagerEntity, npc_sp_par_setesd_pymt_Comments_Result> { }
    public interface IDeliveryManagerReleaseStmtRepository : IGenericSPRepository<DeliveryManagerEntity, npc_sp_par_setesd_pymt_ResetEmailStatus_Result> { }
    public interface IDeliveryManagerCancelStmtRepository : IGenericSPRepository<DeliveryManagerEntity, npc_sp_par_setesd_pymt_CancelEmailStatus_Result> { }
    public interface IDeliveryManagerHoldPymtRepository : IGenericSPRepository<DeliveryManagerEntity, npc_sp_par_pymt_create_ap_Result> { }
    public interface IDeliveryManagerUpdateDateRepository : IGenericSPRepository<DeliveryManagerEntity, npc_sp_par_pymt_UpdateEmailDate_Result> { }
    public interface IPayeeSearchRepository : IGenericSPRepository<PayeeSearchEntity, npc_sp_par_get_contract_payee_Result> { }
}