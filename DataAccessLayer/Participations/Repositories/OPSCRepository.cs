using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Common.Repositories;
using DataAccessLayer.Participations.DBEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace DataAccessLayer.Participations.Repositories
{

    public class OPSCProductTypeRepository : GenericSPRepository<OPSCProductTypes, OPSC_GET_OPSC_PRODUCT_TYPES_RESULT>, IOPSCProductTypeRepository
    {

        public OPSCProductTypeRepository() :base(ParProcNames.OPSCProductTypeRepository)
        {

        }

        protected override List<OPSCProductTypes> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_OPSC_PRODUCT_TYPES_RESULT> spResult)
        {
            List<OPSCProductTypes> objProductTypes = new List<OPSCProductTypes>();

            objProductTypes = (from a in spResult select new OPSCProductTypes
            {

                PRODUCTTYPE = a.PRODUCTTYPE

            }).ToList();

            return objProductTypes;
        }

    }


    public class OPSCLevelsRepository : GenericSPRepository<OPSCLevels , OPSC_GET_OPSC_LEVELS_RESULT>, IOPSCLevelsRepository
    {

        public OPSCLevelsRepository() : base(ParProcNames.OPSCLevelsRepository)
        {

        }

        protected override List<OPSCLevels> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_OPSC_LEVELS_RESULT> spResult)
        {

            List<OPSCLevels> objOPSCLevelsRepository = new List<OPSCLevels>();

            objOPSCLevelsRepository = (from a in spResult
                                       select new OPSCLevels
                                       {

                                           STMTLEVEL        = a.STMTLEVEL,
                                           DESCRIPTION      = a.DESCRIPTION

                                       }).ToList();


            return objOPSCLevelsRepository;


        }

    }

    public class OPSCStmtQueueRepository : GenericSPRepository<OPSCStatmentQueueEntity,OPSC_GET_STATEMENT_PROCESSING_QUEUE_RESULT>, IOPSCStmtQueueRepository
    {

        public OPSCStmtQueueRepository() : base(ParProcNames.OPSCStmtQueueRepository)
        { }


        protected override List<OPSCStatmentQueueEntity> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_STATEMENT_PROCESSING_QUEUE_RESULT> spResult)
        {

            List<OPSCStatmentQueueEntity> objOPSStatementQueueList = new List<OPSCStatmentQueueEntity>();
            int rowIndex = 0;
            objOPSStatementQueueList = ( from a in spResult select new OPSCStatmentQueueEntity
                                         {
                                        MyIndex = rowIndex++,
                                        FREEFORMSTATEMENTID = a.FREEFORMSTATEMENTID,
                                        FREE_FORM_CONTRACT_ID = a.FREE_FORM_CONTRACT_ID,
                                        IS_PARIS_ONLY = a.IS_PARIS_ONLY,
                                        PARIS_CONTRACT_ID = a.PARIS_CONTRACT_ID,
                                        PAYEE_ID = a.PAYEE_ID,
                                        STATEMENT_DAY_ID = a.STATEMENT_DAY_ID,
                                        STATEMENTKEY = a.STATEMENTKEY,
                                        CONTRACTID = a.CONTRACTID,
                                        STATUS = a.STATUS,
                                        PERIODEND = a.PERIODEND,
                                        DUEDATE = a.DUEDATE,
                                        CYCLE = a.CYCLE,
                                        PRODUCTNAME = a.PRODUCTNAME,
                                        PRODUCTNO = a.PRODUCTNO,
                                        PARTID = a.PARTID,
                                        GROSSAMOUNT = a.GROSSAMOUNT,
                                        NEGATIVETYPE = a.NEGATIVETYPE,
                                        //PRIORITY = a.PRIORITY,
                                        PARTTYPE = a.PARTTYPE,
                                        STMTTYPE = a.STMTTYPE,
                                        PREP = a.PREP,
                                        MGR = a.MGR,
                                        CURR = a.CURR,
                                        STMTLVL = a.STMTLVL,
                                        OWNER = a.OWNER,
                                        PRODUCTTYPE = a.PRODUCTTYPE,
                                        OFFSCHEDREASON = a.OFFSCHEDREASON,
                                        //FORECAST = a.FORECAST,
                                        PAYEE = a.PAYEE,
                                        PAYTYPEDESC = a.PAYTYPEDESC,
                                        CBSPENDINGDATE = a.CBSPENDINGDATE,
                                        RECEIVABLEDATE = a.RECEIVABLEDATE,
                                        MAILEDDATE = a.MAILEDDATE,
                                        CHECKDATE = a.CHECKDATE,
                                        CHECKNUMBER = a.CHECKNUMBER,
                                        CHECKAMOUNT = a.CHECKAMOUNT,
                                        NOTES = a.NOTES,
                                        CURRLOGIN = a.CURRLOGIN,
                                        //is_international = a.is_international

            }).ToList();

            return objOPSStatementQueueList;

        }


    }

    public class OPSCContractListRepository : GenericSPRepository<OPSCContractListEntity, OPSC_GET_CONTRACT_LIST_RESULT>, IOPSCContractListRepository
    {

        public OPSCContractListRepository() : base(ParProcNames.OPSCContractListRepository)
        {

        }

        protected override List<OPSCContractListEntity> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_CONTRACT_LIST_RESULT> spResult)
        {

            List<OPSCContractListEntity> objOPSStatementQueueList = new List<OPSCContractListEntity>();

            objOPSStatementQueueList = (from a in spResult
                                        select new OPSCContractListEntity
                                        {
                                            FREE_FORM_CONTRACT_ID = a.FREE_FORM_CONTRACT_ID,
                                            IS_PARIS_ONLY = a.IS_PARIS_ONLY,
                                            PAYEE_ID = a.PAYEE_ID,
                                            GROUP_ID = a.GROUP_ID,
                                            PARIS_CONTRACT_ID = a.PARIS_CONTRACT_ID,
                                            CONTRACTID = a.CONTRACTID,
                                            PRODUCTNAME = a.PRODUCTNAME,
                                            PRODUCTNO = a.PRODUCTNO,
                                            PARTID = a.PARTID,
                                            LASTNAME = a.LASTNAME,
                                            FIRSTNAME = a.FIRSTNAME,
                                            PARTTYPE = a.PARTTYPE,
                                            STMTTYPE = a.STMTTYPE,
                                            COMPANY = a.COMPANY,
                                            VENDOR = a.VENDOR,
                                            PAYEE = a.PAYEE,
                                            is_international = a.is_international

                                        }).ToList();

            return objOPSStatementQueueList;

        }


    }


    public class OPSCStatmentDetailRepository : GenericSPRepository<OPSCStatmentDetailEntity, OPSC_GET_STMT_DETAIL_RESULT>, IOPSCStatmentDetailRepository
    {

        public OPSCStatmentDetailRepository() : base(ParProcNames.OPSCStatmentDetailRepository)
        {

        }

        protected override List<OPSCStatmentDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_STMT_DETAIL_RESULT> spResult)
        {

            List<OPSCStatmentDetailEntity> objResultList = new List<OPSCStatmentDetailEntity>();

            objResultList = (from a in spResult
                                        select new OPSCStatmentDetailEntity
                                        {

                                            FREEFORMSTATEMENTID = a.FREEFORMSTATEMENTID,
                                            FREE_FORM_CONTRACT_ID = a.FREE_FORM_CONTRACT_ID,
                                            IS_PARIS_ONLY = a.IS_PARIS_ONLY,
                                            PARIS_CONTRACT_ID = a.PARIS_CONTRACT_ID,
                                            PAYEE_ID = a.PAYEE_ID,
                                            STATEMENT_DAY_ID = a.STATEMENT_DAY_ID,
                                            STATEMENTKEY = a.STATEMENTKEY,
                                            CONTRACTID = a.CONTRACTID,
                                            STATUS = a.STATUS,
                                            PERIODEND = a.PERIODEND,
                                            DUEDATE = a.DUEDATE,
                                            MAILEDDATE = a.MAILEDDATE,
                                            PRODUCTNAME = a.PRODUCTNAME,
                                            PRODUCTNO = a.PRODUCTNO,
                                            PARTID  = a.PARTID,
                                            GROSSAMOUNT = a.GROSSAMOUNT,
                                            NEGATIVETYPE = a.NEGATIVETYPE,
                                            //PRIORITY = a.PRIORITY,
                                            PARTTYPE = a.PARTTYPE,
                                            STMTTYPE = a.STMTTYPE,
                                            PREP = a.PREP,
                                            MGR = a.MGR,
                                            CURR = a.CURR,
                                            STMTLVL = a.STMTLVL,
                                            OWNER = a.OWNER,
                                            PRODUCTTYPE = a.PRODUCTTYPE,
                                            CYCLE = a.CYCLE,
                                            OFFSCHEDREASON = a.OFFSCHEDREASON,
                                            FORECAST = a.FORECAST,
                                            PAYEE = a.PAYEE,
                                            PAYMENTTYPE = a.PAYMENTTYPE,
                                            NOTES = a.NOTES,
                                            CURRLOGIN = a.CURRLOGIN,
                                            CANFORWARD = a.CANFORWARD,
                                            CANCYCLE = a.CANCYCLE,
                                            CANSAVE = a.CANSAVE,
                                            //is_international = a.is_international
                                            PAYTYPEDESC = a.PAYTYPEDESC

                                        }).ToList();

            return objResultList;

        }

    }


    public class SubmitGenericExcelGenerationRequestRepo : GenericSPRepository<GenericExcelGenerationRequest, npc_sp_par_opsc_insert_into_tc_excel_gen_queue_result>, IGenericExcelGenerationRequest
    {

        public SubmitGenericExcelGenerationRequestRepo() : base(ParProcNames.GenericExcelGeneratorRepository)
        {

        }

    }


    public class OPSCUpdateContractNotesRepository : GenericSPRepository<OPSCContractDetailEntity, npc_sp_par_opsc_update_contract_notes_result>, IOPSCUpdateContractNotesRepository
    {

        public OPSCUpdateContractNotesRepository() : base(ParProcNames.OPSCUpdateContractNotesRepository)
        {

        }

    }

    public class OPSCDeleteContractRepository : GenericSPRepository<OPSCContractDetailEntity, npc_sp_par_opsc_delete_contract_result>, IOPSCDeleteContractRepository
    {

        public OPSCDeleteContractRepository() : base(ParProcNames.OPSCDeleteContractRepository)
        {

        }

    }


    



    public class OPSCUpdateStatementRepository : GenericSPRepository<OPSCUpdateStatement, npc_sp_par_opsc_update_free_form_statement_specification_result>, IOPSCUpdateStatementRepository
    {

        public OPSCUpdateStatementRepository():base(ParProcNames.OPSCUpdateStatementRepository)
        {

        }

    }

    public class OPSCCycleStatementRepository : GenericSPRepository<OPSCStatmentDetailEntity, NPC_SP_PAR_OPSC_CYCLE_STATEMENT_RESULT>, IOPSCCycleStatementRepository
    {

        public OPSCCycleStatementRepository() : base(ParProcNames.OPSCCycleStatementRepository)
        {

        }

    }


    public class OPSCForwardStatementRepository : GenericSPRepository<OPSCForwardStatement, NPC_SP_PAR_OPSC_FORWARD_STATEMENT_RESULT>, IOPSCForwardStatementRepository
    {

        public OPSCForwardStatementRepository() : base(ParProcNames.OPSCForwardStatementRepository)
        {

        }

    }




    public class AddOPSCFreeFormStatement : GenericSPRepository<OPSCStatmentQueueEntity, OPSC_SAVE_FREEFORM_STATEMENT_DETAILS_RESULT>, IOPSCAddContractStatementlRepository
    {

        public AddOPSCFreeFormStatement() : base(ParProcNames.OPSCAddFreeformStatementRepository)
        {

        }

    }


    public class OPSCAddContractDetailRepository : GenericSPRepository<OPSCContractDetailEntity, OPSC_SAVE_CONTRACT_SPECIFICATION_RESULT>, IOPSCAddContractDetailRepository
    {

        public OPSCAddContractDetailRepository() : base(ParProcNames.OPSCAddContractDetailRepository)
        {

        }

    }

    public class OPSCAddCheckRepository : GenericSPRepository<OPSCCheckEntity, NPC_SP_PAR_OPSC_SAVE_STMT_CHECKS_RESULTS>, IOPSCAddCheckRepository
    {

        public OPSCAddCheckRepository() : base(ParProcNames.OPSCAddCheckRepository)
        {

        }


    }



    public class OPSCCheckRepository : GenericSPRepository<OPSCCheckEntity, OPSC_GET_STMT_CHECKS_RESULT>, IOPSCCheckRepository
    {

        public OPSCCheckRepository() : base(ParProcNames.OPSCCheckRepository)
        {

        }

        protected override List<OPSCCheckEntity> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_STMT_CHECKS_RESULT> spResult)
        {

            List<OPSCCheckEntity> objResultList = new List<OPSCCheckEntity>();

            objResultList = (from a in spResult
                             select new OPSCCheckEntity
                             {

                                 CHECKKEY = a.CHECKKEY,
                                 STATEMENTKEY = a.STATEMENTKEY,
                                 CHECKDATE = a.CHECKDATE,
                                 CHECKNUMBER = a.CHECKNUMBER,
                                 CHECKAMOUNT = a.CHECKAMOUNT,
                                 SEGCHECKKEY = a.SEGCHECKKEY,
                                 SEGSTMTKEY = a.SEGSTMTKEY,
                                 PARIS_CONTRACT_ID = a.PARIS_CONTRACT_ID,
                                 STATEMENT_DAY_ID = a.STATEMENT_DAY_ID,
                                 PAYEE_ID   = a.PAYEE_ID,
                                 FREEFORMSTATEMENTID = a.FREEFORMSTATEMENTID

                             }).ToList();

            return objResultList;

        }

    }



    public class OPSCStatementTransactionRepository : GenericSPRepository<OPSCStatementTransactionEntity, OPSC_GET_STMT_TRANSACTION_RESULT>, IOPSCStatementTransactionRepository
    {

        public OPSCStatementTransactionRepository() : base(ParProcNames.OPSCStatementTransactionRepository)
        {

        }

        protected override List<OPSCStatementTransactionEntity> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_STMT_TRANSACTION_RESULT> spResult)
        {

            List<OPSCStatementTransactionEntity> objResultList = new List<OPSCStatementTransactionEntity>();

            objResultList = (from a in spResult
                             select new OPSCStatementTransactionEntity
                             {
                                 TRANSACTIONKEY = a.TRANSACTIONKEY,
                                 STATEMENTKEY   = a.STATEMENTKEY,
                                 TRANDATE       = a.TRANDATE,
                                 LEVELFROM      = a.LEVELFROM,
                                 LEVELTO        = a.LEVELTO,
                                 DESCRIPTION    = a.DESCRIPTION,
                                 EID            = a.EID,
                                 system_userid  = a.system_userid,
                                 from_cd        = a.from_cd,
                                 to_cd          = a.to_cd,
                                 freeformstatementid = a.freeformstatementid


                             }).ToList();

            return objResultList;

        }



    }


    public class OPSCContractDetailRepository : GenericSPRepository<OPSCContractDetailEntity, OPSC_GET_CONTRACT_SPECIFICATION_RESULT>, IOPSCContractDetailRepository
    {

        public OPSCContractDetailRepository() : base(ParProcNames.OPSCContractDetailRepository)
        {

        }

        protected override List<OPSCContractDetailEntity> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_CONTRACT_SPECIFICATION_RESULT> spResult)
        {

            List<OPSCContractDetailEntity> objResultList = new List<OPSCContractDetailEntity>();

            objResultList = (from a in spResult
                             select new OPSCContractDetailEntity
                             {
                                 FREE_FORM_CONTRACT_ID = a.FREE_FORM_CONTRACT_ID,
                                 IS_PARIS_ONLY = a.IS_PARIS_ONLY,
                                 PAYEE_ID = a.PAYEE_ID,
                                 GROUP_ID = a.GROUP_ID,
                                 PARIS_CONTRACT_ID = a.PARIS_CONTRACT_ID,
                                 CONTRACTID = a.CONTRACTID,
                                 INITIALPERIODEND = a.INITIALPERIODEND,
                                 RELEASEDATE = a.RELEASEDATE,
                                 PRODUCTNAME = a.PRODUCTNAME,
                                 STMTSCHEDTYPE = a.STMTSCHEDTYPE,
                                 PRODUCTNO = a.PRODUCTNO,
                                 PARTID = a.PARTID,
                                 //PRIORITY = a.PRIORITY,
                                 PARTTYPE = a.PARTTYPE,
                                 STMTTYPE = a.STMTTYPE,
                                 SPECUSERID = a.SPECUSERID,
                                 SPECASSIGNMENT = a.SPECASSIGNMENT,
                                 PREPUSERID = a.PREPUSERID,
                                 PREPASSIGNMENT = a.PREPASSIGNMENT,
                                 MANUSERID = a.MANUSERID,
                                 MANASSIGNMENT = a.MANASSIGNMENT,
                                 MGR = a.MGR,
                                 DIVISION = a.DIVISION,
                                 //PAYMENTTYPE = a.PAYMENTTYPE,
                                 //PAYTYPEDESC = a.PAYTYPEDESC,
                                 owner = a.owner,
                                 PRODUCTTYPE = a.PRODUCTTYPE,
                                 COFIFLAG = a.COFIFLAG,
                                 BRIEFFLAG = a.BRIEFFLAG,
                                 STMTONQUEUEFLAG = a.STMTONQUEUEFLAG,
                                 PLANSELECTION = a.PLANSELECTION,
                                 PAYEE = a.PAYEE,
                                 COMPANY = a.COMPANY,
                                 PARTNAME = a.PARTNAME,
                                 VENDOR = a.VENDOR,
                                 MTHLYTIL = a.MTHLYTIL,
                                 MTHLYDAYS = a.MTHLYDAYS,
                                 QTRLYTIL = a.QTRLYTIL,
                                 QTRLYDAYS = a.QTRLYDAYS,
                                 SEMITIL = a.SEMITIL,
                                 SEMIDAYS = a.SEMIDAYS,
                                 ANNTIL = a.ANNTIL,
                                 ANNDAYS = a.ANNDAYS,
                                 FIRSTSTATEMENTCYCLE = a.FIRSTSTATEMENTCYCLE,
                                 NOTES = a.NOTES,
                                 CANEDIT = a.CANEDIT,
                                 is_international = a.is_international

                             }).ToList();

            return objResultList;

        }



    }



    public class OPSCUsersRepository : GenericSPRepository<OPSCUsers, OPSC_GET_USERS_RESULT>, IOPSCUsersRepository
    {
        public OPSCUsersRepository() : base(ParProcNames.OPSCUsersRepository)
        {

        }

        protected override List<OPSCUsers> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_USERS_RESULT> spResult)
        {

            List<OPSCUsers> objResultList = new List<OPSCUsers>();

            objResultList = (from a in spResult
                             select new OPSCUsers
                             {
                                 EID            = a.EID,
                                 LASTNAME       = a.LASTNAME,
                                 FIRSTNAME      = a.FIRSTNAME,
                                 FULLNAME       = a.FULLNAME,
                                 PARISUSERID    = a.PARISUSERID,
                                 EMAIL          = a.EMAIL

                             }).ToList();

            return objResultList;

        }
    }


    public class OPSCUsersByRoleRepository : GenericSPRepository<OPSCUsersByRole, OPSC_GET_USERS_ROLE_RESULT>, IOPSCUsersByRoleRepository
    {
        public OPSCUsersByRoleRepository() : base(ParProcNames.OPSCUsersByRoleRepository)
        {

        }

        protected override List<OPSCUsersByRole> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_USERS_ROLE_RESULT> spResult)
        {
            List<OPSCUsersByRole> objResultList = new List<OPSCUsersByRole>();

            objResultList = (from a in spResult
                             select new OPSCUsersByRole
                             {
                                 SYSTEM_USERID = a.SYSTEM_USERID,
                                 FULLNAME = a.FULLNAME
                             }).ToList();

            return objResultList;

        }
    }

    public class OPSCPaymentTypeRepository : GenericSPRepository<OPSCPaymentType, OPSC_GET_PAYMENT_TYPE_RESULT>, IOPSCPaymentTypeRepository
    {

        public OPSCPaymentTypeRepository() : base(ParProcNames.OPSCPaymentTypeRepository)
        {

        }

        protected override List<OPSCPaymentType> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_PAYMENT_TYPE_RESULT> spResult)
        {

            List<OPSCPaymentType> objResultList = new List<OPSCPaymentType>();

            objResultList = (from a in spResult
                             select new OPSCPaymentType
                             {
                                 PAYMENTTYPE = a.PAYMENTTYPE,
                                 PAYTYPEDESC = a.PAYTYPEDESC

                             }).ToList();

            return objResultList;

        }



    }


    //public class OPSCPriorityRepository : GenericSPRepository<OPSCPriority, OPSC_GET_PRIORITIES_RESULT>, IOPSCPriorityRepository
    //{

    //    public OPSCPriorityRepository() : base(ParProcNames.OPSCPriorityRepository)
    //    {

    //    }

    //    protected override List<OPSCPriority> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_PRIORITIES_RESULT> spResult)
    //    {

    //        List<OPSCPriority> objResultList = new List<OPSCPriority>();

    //        objResultList = (from a in spResult
    //                         select new OPSCPriority
    //                         {
    //                             PRIORITY = a.PRIORITY

    //                         }).ToList();

    //        return objResultList;

    //    }



    //}

    
    public class OPSCScheduleTypeRepository : GenericSPRepository<OPSCScheduleType, OPSC_GET_SCHEDULE_TYPE_RESULT>, IOPSCScheduleTypeRepository
    {

        public OPSCScheduleTypeRepository() : base(ParProcNames.OPSCScheduleTypeRepository)
        {

        }

        protected override List<OPSCScheduleType> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_SCHEDULE_TYPE_RESULT> spResult)
        {

            List<OPSCScheduleType> objResultList = new List<OPSCScheduleType>();

            objResultList = (from a in spResult
                             select new OPSCScheduleType
                             {
                                 STYPE = a.STYPE,
                                 SDESCRIPTION = a.SDESCRIPTION

                             }).ToList();

            return objResultList;

        }



    }



    public class OPSCProductDivisionRepository : GenericSPRepository<OPSCProductDivision, OPSC_GET_PROD_DIVISIONS_RESULT>, IOPSCProductDivisionRepository
    {

        public OPSCProductDivisionRepository() : base(ParProcNames.OPSCProductDivisionRepository)
        {

        }

        protected override List<OPSCProductDivision> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_PROD_DIVISIONS_RESULT> spResult)
        {

            List<OPSCProductDivision> objResultList = new List<OPSCProductDivision>();

            objResultList = (from a in spResult
                             select new OPSCProductDivision
                             {
                                 DIVISION = a.DIVISION
                             }).ToList();

            return objResultList;

        }



    }

    
    //public class OPSCProductOwnerRepository : GenericSPRepository<OPSCProductOwner, OPSC_GET_PROD_OWNER_RESULT>, IOPSCProductOwnerRepository
    //{

    //    public OPSCProductOwnerRepository() : base(ParProcNames.OPSCProductOwnerRepository)
    //    {

    //    }

    //    protected override List<OPSCProductOwner> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_PROD_OWNER_RESULT> spResult)
    //    {

    //        List<OPSCProductOwner> objResultList = new List<OPSCProductOwner>();

    //        objResultList = (from a in spResult
    //                         select new OPSCProductOwner
    //                         {
    //                             OWNER = a.OWNER
    //                         }).ToList();

    //        return objResultList;

    //    }



    //}



    public class OPSCStatementCycleRepository : GenericSPRepository<OPSCStatementCycle, OPSC_GET_STATEMENT_CYCLES_RESULT>, IOPSCStatementCycleRepository
    {

        public OPSCStatementCycleRepository() : base(ParProcNames.OPSCStatementCycleReporistory)
        {

        }

        protected override List<OPSCStatementCycle> SetEntityResult(ExceptionMessage message, IEnumerable<OPSC_GET_STATEMENT_CYCLES_RESULT> spResult)
        {

            List<OPSCStatementCycle> objResultList = new List<OPSCStatementCycle>();

            objResultList = (from a in spResult
                             select new OPSCStatementCycle
                             {
                                 STYPE = a.STYPE,
                                 SDESCRIPTION = a.SDESCRIPTION
                             }).ToList();

            return objResultList;

        }



    }


    public class OPSCDeleteStatementRepository : GenericSPRepository<OPSCStatmentDetailEntity, npc_sp_par_opsc_delete_statement_result>, IOPSCDeleteStatementRepository
    {

        public OPSCDeleteStatementRepository() : base(ParProcNames.OPSCDeleteStatementRepository)
        {

        }

    }




}
