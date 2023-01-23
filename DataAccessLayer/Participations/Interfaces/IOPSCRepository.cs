using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Interfaces;
using DataAccessLayer.Participations.DBEntities;

namespace DataAccessLayer.Participations.Interfaces
{

    public interface IOPSCStmtQueueRepository : IGenericSPRepository<OPSCStatmentQueueEntity, OPSC_GET_STATEMENT_PROCESSING_QUEUE_RESULT> { }

    public interface IOPSCContractListRepository : IGenericSPRepository<OPSCContractListEntity, OPSC_GET_CONTRACT_LIST_RESULT> { }

    public interface IOPSCStatmentDetailRepository : IGenericSPRepository<OPSCStatmentDetailEntity, OPSC_GET_STMT_DETAIL_RESULT> { }

    public interface IOPSCCheckRepository : IGenericSPRepository<OPSCCheckEntity, OPSC_GET_STMT_CHECKS_RESULT> { }

    public interface IOPSCStatementTransactionRepository : IGenericSPRepository<OPSCStatementTransactionEntity, OPSC_GET_STMT_TRANSACTION_RESULT> { }

    public interface IOPSCContractDetailRepository : IGenericSPRepository<OPSCContractDetailEntity, OPSC_GET_CONTRACT_SPECIFICATION_RESULT> { }

    public interface IOPSCUsersRepository : IGenericSPRepository<OPSCUsers, OPSC_GET_USERS_RESULT> { }
    public interface IOPSCUsersByRoleRepository : IGenericSPRepository<OPSCUsersByRole, OPSC_GET_USERS_RESULT> { }
    //public interface IOPSCUsersACRAnalystRepository : IGenericSPRepository<OPSCAssignmentUsers, OPSC_GET_USERS_RESULT_ROLE> { }
    //public interface IOPSCMgrAssignmentUsersRepository : IGenericSPRepository<OPSCAssignmentUsers, OPSC_GET_USERS_RESULT_ROLE> { }

    public interface IOPSCPaymentTypeRepository : IGenericSPRepository<OPSCPaymentType, OPSC_GET_PAYMENT_TYPE_RESULT> { }

    //public interface IOPSCPriorityRepository : IGenericSPRepository<OPSCPriority, OPSC_GET_PRIORITIES_RESULT> { }

    public interface IOPSCScheduleTypeRepository : IGenericSPRepository<OPSCScheduleType, OPSC_GET_SCHEDULE_TYPE_RESULT> { }

    public interface IOPSCProductDivisionRepository : IGenericSPRepository<OPSCProductDivision, OPSC_GET_PROD_DIVISIONS_RESULT> { }

    //public interface IOPSCProductOwnerRepository : IGenericSPRepository<OPSCProductOwner, OPSC_GET_PROD_OWNER_RESULT> { }
    
    public interface IOPSCStatementCycleRepository : IGenericSPRepository<OPSCStatementCycle, OPSC_GET_STATEMENT_CYCLES_RESULT> { }

    public interface IOPSCLevelsRepository : IGenericSPRepository<OPSCLevels, OPSC_GET_OPSC_LEVELS_RESULT> { }

    public interface IOPSCProductTypeRepository : IGenericSPRepository<OPSCProductTypes, OPSC_GET_OPSC_PRODUCT_TYPES_RESULT> { }

    public interface IOPSCAddCheckRepository : IGenericSPRepository<OPSCCheckEntity, NPC_SP_PAR_OPSC_SAVE_STMT_CHECKS_RESULTS> { }
    
    public interface IOPSCAddContractDetailRepository : IGenericSPRepository<OPSCContractDetailEntity, OPSC_SAVE_CONTRACT_SPECIFICATION_RESULT> { }

    public interface IOPSCAddContractStatementlRepository : IGenericSPRepository<OPSCStatmentQueueEntity, OPSC_SAVE_FREEFORM_STATEMENT_DETAILS_RESULT> { }

    public interface IOPSCForwardStatementRepository : IGenericSPRepository<OPSCForwardStatement, NPC_SP_PAR_OPSC_FORWARD_STATEMENT_RESULT> { }

    public interface IOPSCCycleStatementRepository : IGenericSPRepository<OPSCStatmentDetailEntity, NPC_SP_PAR_OPSC_CYCLE_STATEMENT_RESULT> { }

    public interface IOPSCUpdateStatementRepository : IGenericSPRepository<OPSCUpdateStatement, npc_sp_par_opsc_update_free_form_statement_specification_result> { }

    public interface IOPSCUpdateContractNotesRepository : IGenericSPRepository<OPSCContractDetailEntity, npc_sp_par_opsc_update_contract_notes_result> { }

    public interface IOPSCDeleteContractRepository : IGenericSPRepository<OPSCContractDetailEntity, npc_sp_par_opsc_delete_contract_result> { }

    public interface IGenericExcelGenerationRequest : IGenericSPRepository<GenericExcelGenerationRequest, npc_sp_par_opsc_insert_into_tc_excel_gen_queue_result> { }

    public interface IOPSCDeleteStatementRepository : IGenericSPRepository<OPSCStatmentDetailEntity, npc_sp_par_opsc_delete_statement_result> { }



}
