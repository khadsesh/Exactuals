using BusinessLayer.Participations.Interfaces;
using BusinessModelEntities.Common.DBEntities;
using BusinessModelEntities.ParticipationsEntities;
using DataAccessLayer.Participations.Interfaces;
using ExceptionHandler;
using System.Collections.Generic;
using System.Linq;

namespace BusinessLayer.Participations.BLClasses
{
    public class BLOPSC : IBLOPSC
    {

        private readonly IOPSCStmtQueueRepository _OPSCStmtQueueRepository;

        private readonly IOPSCContractListRepository _OPSCContractListRepository;

        private readonly IOPSCStatmentDetailRepository _OPSCStatementDetailRepository;

        private readonly IOPSCContractDetailRepository _OPSCContractDetailRepository;

        private readonly IOPSCCheckRepository _OPSCCheckRepository;

        private readonly IOPSCStatementTransactionRepository _OPSCStatementTransactionRepository;

        private readonly IOPSCUsersRepository _OPSCUsersRepository;

        private readonly IOPSCUsersByRoleRepository _OPSCUsersByRoleRepository;

        //private readonly IOPSCMgrAssignmentUsersRepository _OPSCUsersACRManagerRepository;

        private readonly IOPSCPaymentTypeRepository _OPSCPaymentTypeRepository;

        //private readonly IOPSCPriorityRepository _OPSCPriorityRepository;

        private readonly IOPSCScheduleTypeRepository _OPSCScheduleTypeRepository;

        private readonly IOPSCProductDivisionRepository _OPSCProductDivisionRepository;

        //private readonly IOPSCProductOwnerRepository _OPSCProductOwnerRepository;

        private readonly IOPSCStatementCycleRepository _OPSCStatementCycleRepository;

        private readonly IOPSCLevelsRepository _OPSCLevelsRepository;

        private readonly IOPSCProductTypeRepository _OPSCProductTypeRepository;

        private readonly IOPSCAddCheckRepository _OPSCAddCheckRepository;

        private readonly IOPSCAddContractDetailRepository _OPSCAddContractDetailRepository;

        private readonly IOPSCAddContractStatementlRepository _OPSCAddContractStatementlRepository;

        private readonly IOPSCForwardStatementRepository _OPSCForwardStatementRepository;

        private readonly IOPSCCycleStatementRepository _OPSCCycleStatementRepository;

        private readonly IOPSCUpdateStatementRepository _OPSCUpdateStatementRepository;

        private readonly IGenericExcelGenerationRequest _GenericExcelGenerationRequest;

        private readonly IOPSCUpdateContractNotesRepository _OPSCUpdateContractNotesRepository;

        private readonly IOPSCDeleteContractRepository _OPSCDeleteContractRepository;

        private readonly IOPSCDeleteStatementRepository _OPSCDeleteStatementRepository;

        public BLOPSC(IOPSCStmtQueueRepository oPSCStmtQueueRepository, IOPSCContractListRepository oPSCContractListRepository,
            IOPSCStatmentDetailRepository oPSCStatmentDetailRepository
            , IOPSCCheckRepository oPSCCheckRepository
            , IOPSCStatementTransactionRepository oPSCStatementTransactionRepository
            , IOPSCContractDetailRepository oPSCContractDetailRepository
            , IOPSCUsersRepository oPSCOPSCUsersRepository
            , IOPSCUsersByRoleRepository oPSCOPSCUsersByRoleRepository
            , IOPSCPaymentTypeRepository oPSCPaymentTypeRepository
            //, IOPSCPriorityRepository oPSCPriorityRepository
            , IOPSCScheduleTypeRepository oPSCScheduleTypeRepository
            , IOPSCProductDivisionRepository oPSCProductDivisionRepository
            //, IOPSCProductOwnerRepository oPSCProductOwnerRepository
            , IOPSCStatementCycleRepository oOPSCStatementCycleRepository
            , IOPSCLevelsRepository oOPSCLevelsRepository
            , IOPSCProductTypeRepository oOPSCProductTypeRepository
            , IOPSCAddCheckRepository oPSCAddCheckRepository
            , IOPSCAddContractDetailRepository oPSCAddContractDetailRepository
            , IOPSCAddContractStatementlRepository oPSCAddContractStatementlRepository
            , IOPSCForwardStatementRepository oOPSCForwardStatementRepository
            , IOPSCCycleStatementRepository oPSCCycleStatementRepository
            , IOPSCUpdateStatementRepository oOPSCUpdateStatementRepository
            , IGenericExcelGenerationRequest genericExcelGenerationRequest
            , IOPSCUpdateContractNotesRepository oPSCUpdateContractNotesRepository
            , IOPSCDeleteContractRepository oPSCDeleteContractRepository
            , IOPSCDeleteStatementRepository oPSCDeleteStatementRepository
            )
        {

            _OPSCStmtQueueRepository = oPSCStmtQueueRepository;
            _OPSCContractListRepository = oPSCContractListRepository;
            _OPSCStatementDetailRepository = oPSCStatmentDetailRepository;
            _OPSCContractDetailRepository = oPSCContractDetailRepository;
            _OPSCCheckRepository = oPSCCheckRepository;
            _OPSCStatementTransactionRepository = oPSCStatementTransactionRepository;
            _OPSCUsersRepository = oPSCOPSCUsersRepository;
            _OPSCUsersByRoleRepository = oPSCOPSCUsersByRoleRepository;
            _OPSCPaymentTypeRepository = oPSCPaymentTypeRepository;
            //_OPSCPriorityRepository = oPSCPriorityRepository;
            _OPSCScheduleTypeRepository = oPSCScheduleTypeRepository;
            //_OPSCProductOwnerRepository = oPSCProductOwnerRepository;
            _OPSCProductDivisionRepository = oPSCProductDivisionRepository;
            _OPSCStatementCycleRepository = oOPSCStatementCycleRepository;
            _OPSCLevelsRepository = oOPSCLevelsRepository;
            _OPSCProductTypeRepository = oOPSCProductTypeRepository;
            _OPSCAddCheckRepository = oPSCAddCheckRepository;
            _OPSCAddContractDetailRepository = oPSCAddContractDetailRepository;
            _OPSCAddContractStatementlRepository = oPSCAddContractStatementlRepository;
            _OPSCForwardStatementRepository = oOPSCForwardStatementRepository;
            _OPSCCycleStatementRepository = oPSCCycleStatementRepository;
            _OPSCUpdateStatementRepository = oOPSCUpdateStatementRepository;
            _GenericExcelGenerationRequest = genericExcelGenerationRequest;
            _OPSCUpdateContractNotesRepository = oPSCUpdateContractNotesRepository;
            _OPSCDeleteContractRepository = oPSCDeleteContractRepository;
            _OPSCDeleteStatementRepository = oPSCDeleteStatementRepository;

        }


        public void OPSCDeleteContract(OPSCContractDetailEntity request, ExceptionMessage message)
        {

            OPSCStatmentDetailEntity stat = new OPSCStatmentDetailEntity();
            if (stat.FREE_FORM_CONTRACT_ID == request.FREE_FORM_CONTRACT_ID)
            {

                MainViewModel<OPSCContractDetailEntity> ContractModelData = _OPSCDeleteContractRepository.SaveUpdateDeleteSPData(
                    new
                    {
                        @free_form_contract_id = request.FREE_FORM_CONTRACT_ID,
                        @paris_contract_id = request.PARIS_CONTRACT_ID,
                        @payee_id = request.PAYEE_ID,
                        @contractid = request.CONTRACTID,
                        @statement_day_id = stat.STATEMENT_DAY_ID

                    }, true, message);
            }
            else
            {

                MainViewModel<OPSCContractDetailEntity> ContractModelData = _OPSCDeleteContractRepository.SaveUpdateDeleteSPData(
                    new
                    {
                        @free_form_contract_id = request.FREE_FORM_CONTRACT_ID,
                        @paris_contract_id = request.PARIS_CONTRACT_ID,
                        @payee_id = request.PAYEE_ID,
                        @contractid = request.CONTRACTID,
                        @statement_day_id = 0

                    }, true, message);

            }


        }

        public void OPSCUpdateContractNotes(OPSCContractDetailEntity request, ExceptionMessage message)
        {
            OPSCStatmentDetailEntity stat = new OPSCStatmentDetailEntity();

            MainViewModel<OPSCContractDetailEntity> ContractModelData = _OPSCUpdateContractNotesRepository.SaveUpdateDeleteSPData(
                new
                {
                    @free_form_contract_id = request.FREE_FORM_CONTRACT_ID,
                    @paris_contract_id = request.PARIS_CONTRACT_ID,
                    @payee_id = request.PAYEE_ID,
                    @contractid = request.CONTRACTID,
                    @notes = request.NOTES,
                    @mthlytil = request.MTHLYTIL,
                    @mthlydays = request.MTHLYDAYS,
                    @qtrtytil = request.QTRLYTIL,
                    @qtrlydays = request.QTRLYDAYS,
                    @semitil = request.SEMITIL,
                    @semidays = request.SEMIDAYS,
                    @anntil = request.ANNTIL,
                    @anndays = request.ANNDAYS,
                    @firststatementcycle = request.FIRSTSTATEMENTCYCLE,
                    @stmtschedtype = request.STMTSCHEDTYPE,
                    //@paymenttype = request.PAYMENTTYPE,
                    @speceid = request.SPECUSERID,
                    @prepeid = request.PREPUSERID,
                    @managereid = request.MANUSERID,
                    @stmttype = request.STMTTYPE,
                    @parttype = request.PARTTYPE,
                    @payee = request.PAYEE,
                    @company = request.COMPANY,
                    @vendor = request.VENDOR,
                    @cofiflag = request.COFIFLAG,
                    @briefflag = request.BRIEFFLAG,
                    @stmtqueueflag = request.STMTONQUEUEFLAG,
                    //@freeformstatementid = stat.FREEFORMSTATEMENTID
                    @owner = request.owner


                }, true, message);

        }

        public void SubmitGenericExcelGenerationRequest(GenericExcelGenerationRequest request, ExceptionMessage message)
        {

            MainViewModel<GenericExcelGenerationRequest> ContractModelData = _GenericExcelGenerationRequest.SaveUpdateDeleteSPData(
                new
                {
                    @sql_command = request.sql_command,
                    @is_email_action = request.is_email_action,
                    @email_address = request.email_address,
                    @is_download_action = request.is_download_action,
                    @download_url = request.download_url,
                    @created_by = request.created_by,
                    @status_cd = request.status_cd,
                    @document_description = request.document_description

                }, true, message);

        }

        public void AddOPSCContractDetailEntity(OPSCContractDetailEntity mOPSCContractDetailEntity, ExceptionMessage message)
        {

            //add freeform contract
            if (mOPSCContractDetailEntity.SAVEUPDATEFLAG == "afc")
            {
                MainViewModel<OPSCContractDetailEntity> ContractModelData = _OPSCAddContractDetailRepository.SaveUpdateDeleteSPData(
                                new
                                {
                                    @ONLY_IN_PARIS = mOPSCContractDetailEntity.IS_PARIS_ONLY,
                                    @PAYEE_ID = mOPSCContractDetailEntity.PAYEE_ID,
                                    @GROUP_ID = mOPSCContractDetailEntity.GROUP_ID,
                                    @PARIS_CONTRACT_ID = mOPSCContractDetailEntity.PARIS_CONTRACT_ID,
                                    @CONTRACTID = mOPSCContractDetailEntity.CONTRACTID,
                                    @INITIALPERIODEND = mOPSCContractDetailEntity.INITIALPERIODEND,
                                    @RELEASEDATE = mOPSCContractDetailEntity.RELEASEDATE,
                                    @PRODUCTNAME = mOPSCContractDetailEntity.PRODUCTNAME,
                                    @STMTSCHEDTYPE = mOPSCContractDetailEntity.STMTSCHEDTYPE,
                                    @PRODUCTNO = mOPSCContractDetailEntity.PRODUCTNO,
                                    @PARTID = mOPSCContractDetailEntity.PARTID,
                                    //@PRIORITY = mOPSCContractDetailEntity.PRIORITY,
                                    @PARTTYPE = mOPSCContractDetailEntity.PARTTYPE,
                                    @STMTTYPE = mOPSCContractDetailEntity.STMTTYPE,
                                    @PREP = mOPSCContractDetailEntity.SPECUSERID,
                                    @SPECASSIGNMENT = mOPSCContractDetailEntity.SPECASSIGNMENT,
                                    @PREPUSERID = mOPSCContractDetailEntity.PREPUSERID,
                                    @PREPASSIGNMENT = mOPSCContractDetailEntity.PREPASSIGNMENT,
                                    @MANUSERID = mOPSCContractDetailEntity.MANUSERID,
                                    @MANASSIGNMENT = mOPSCContractDetailEntity.MANASSIGNMENT,
                                    @MGR = mOPSCContractDetailEntity.MGR,
                                    @DIVISION = mOPSCContractDetailEntity.DIVISION,
                                    //@PAYMENTTYPE = mOPSCContractDetailEntity.PAYMENTTYPE,
                                    //@PAYTYPEDESC = mOPSCContractDetailEntity.PAYTYPEDESC,
                                    @OWNER = mOPSCContractDetailEntity.owner,
                                    @PRODUCTTYPE = mOPSCContractDetailEntity.PRODUCTTYPE,
                                    @COFIFLAG = mOPSCContractDetailEntity.COFIFLAG,
                                    @BRIEFFLAG = mOPSCContractDetailEntity.BRIEFFLAG,
                                    @STMTQUEUEFLAG = mOPSCContractDetailEntity.STMTONQUEUEFLAG,
                                    @PLANSELECTION = mOPSCContractDetailEntity.PLANSELECTION,
                                    @PAYEE = mOPSCContractDetailEntity.PAYEE,
                                    @COMPANY = mOPSCContractDetailEntity.COMPANY,
                                    @PARTNAME = mOPSCContractDetailEntity.PARTNAME,
                                    @VENDOR = mOPSCContractDetailEntity.VENDOR,
                                    @MTHLYTIL = mOPSCContractDetailEntity.MTHLYTIL,
                                    @MTHLYDAYS = mOPSCContractDetailEntity.MTHLYDAYS,
                                    @QTRLYTIL = mOPSCContractDetailEntity.QTRLYTIL,
                                    @QTRLYDAYS = mOPSCContractDetailEntity.QTRLYDAYS,
                                    @SEMITIL = mOPSCContractDetailEntity.SEMITIL,
                                    @SEMIDAYS = mOPSCContractDetailEntity.SEMIDAYS,
                                    @ANNTILL = mOPSCContractDetailEntity.ANNTIL,
                                    @ANNDAYS = mOPSCContractDetailEntity.ANNDAYS,
                                    @FIRSTSTATEMENTCYCLE = mOPSCContractDetailEntity.FIRSTSTATEMENTCYCLE,
                                    @NOTES = mOPSCContractDetailEntity.NOTES,
                                    @FIRSTNAME = mOPSCContractDetailEntity.FIRSTNAME,
                                    @LASTNAME = mOPSCContractDetailEntity.LASTNAME


                                }, true, message);
            }

            //add add freeform statement
            if (mOPSCContractDetailEntity.SAVEUPDATEFLAG == "afs")
            {
                this.AddOPSCFreeFormStatementEntity(mOPSCContractDetailEntity.OPSCStatementQueueAddUpdateRecord, message);
            }


            //update contract notes
            if (mOPSCContractDetailEntity.SAVEUPDATEFLAG == "ucn")
            {
                this.OPSCUpdateContractNotes(mOPSCContractDetailEntity, message);
            }

            if (mOPSCContractDetailEntity.SAVEUPDATEFLAG == "dlt")
            {
                this.OPSCDeleteContract(mOPSCContractDetailEntity, message);
            }





        }

        public void OPSCCycleStatement(OPSCStatmentDetailEntity entity, ExceptionMessage message)
        {

            MainViewModel<OPSCStatmentDetailEntity> entity1 = _OPSCCycleStatementRepository.SaveUpdateDeleteSPData(
                new
                {

                    @statementkey = entity.STATEMENTKEY,
                    @freeformstatementid = entity.FREEFORMSTATEMENTID

                }, true, message);


        }

        public void UpdateOPSCFreeFormStatementEntity(OPSCStatmentDetailEntity entity, ExceptionMessage message)
        {


            foreach (string UPDATEFLAG in entity.UPDATEFLAG.Split(",".ToCharArray()))
            {

                if (UPDATEFLAG == "ac")
                {
                    this.AddOPSCCheckEntity(entity, message);
                }

                if (UPDATEFLAG == "uc")
                {
                    this.UpdateOPSCCheckEntity(entity, message);
                }

                if (UPDATEFLAG == "dc")
                {
                    this.DeleteOPSCCheckEntity(entity, message);
                }


                if (UPDATEFLAG == "fs")
                {
                    this.OPSCForwardStatement(entity, message);
                }

                if (UPDATEFLAG == "cs")
                {
                    this.OPSCCycleStatement(entity, message);
                }

                if (UPDATEFLAG == "us")
                {
                    this.OPSCUpdateStatement(entity, message);
                }

                if (UPDATEFLAG == "dl")
                {
                    this.OPSCDeleteStatement(entity, message);
                }

            }

        }

        public void OPSCDeleteStatement(OPSCStatmentDetailEntity entity, ExceptionMessage message)
        {

            MainViewModel<OPSCStatmentDetailEntity> StatementModelData = _OPSCDeleteStatementRepository.SaveUpdateDeleteSPData(
                            new
                            {

                                @freeformstatementid = entity.FREEFORMSTATEMENTID,
                                @paris_contract_id = entity.PARIS_CONTRACT_ID,
                                @payee_id = entity.PAYEE_ID,
                                @statement_day_id = entity.STATEMENT_DAY_ID,
                                @statementkey = entity.STATEMENTKEY,
                                @contractid = entity.CONTRACTID


                            }, true, message);

        }

        public void OPSCUpdateStatement(OPSCStatmentDetailEntity entity, ExceptionMessage message)
        {

            MainViewModel<OPSCUpdateStatement> StatementModelData = _OPSCUpdateStatementRepository.SaveUpdateDeleteSPData(
                            new
                            {

                                @freeformstatementid = entity.FREEFORMSTATEMENTID,
                                @paris_contract_id = entity.PARIS_CONTRACT_ID,
                                @payee_id = entity.PAYEE_ID,
                                @statement_day_id = entity.STATEMENT_DAY_ID,
                                @statementkey = entity.STATEMENTKEY,
                                @contractid = entity.CONTRACTID,
                                @status = entity.STATUS,
                                @periodend = entity.PERIODEND,
                                @duedate = entity.DUEDATE,
                                @maileddate = entity.MAILEDDATE,
                                @grossamount = entity.GROSSAMOUNT,
                                @notes = entity.NOTES,
                                @negativetype = entity.NEGATIVETYPE,
                                @cycle = entity.CYCLE,
                                @paris_status_cd = entity.paris_status_cd,
                                @paymenttype = entity.PAYMENTTYPE


                            }, true, message);

        }

        public void OPSCForwardStatement(OPSCStatmentDetailEntity entity, ExceptionMessage message)
        {

            OPSCForwardStatement oPSCForwardStatement = entity.ForwardStatementEntity;

            MainViewModel<OPSCForwardStatement> CheckModelData = _OPSCForwardStatementRepository.SaveUpdateDeleteSPData(
                new
                {

                    @statementkey = oPSCForwardStatement.statementkey,
                    @freeformstatementid = oPSCForwardStatement.freeformstatementid,
                    @levelassignedto = oPSCForwardStatement.levelassignedto,
                    @assignedtouserid = oPSCForwardStatement.assignedtouserid

                }, true, message);


        }

        public void AddOPSCFreeFormStatementEntity(OPSCStatmentQueueEntity entity, ExceptionMessage message)
        {


            MainViewModel<OPSCStatmentQueueEntity> StatementModelData = _OPSCAddContractStatementlRepository.SaveUpdateDeleteSPData(
                            new
                            {
                                @FREE_FORM_CONTRACT_ID = entity.FREE_FORM_CONTRACT_ID,
                                @IS_PARIS_ONLY = entity.IS_PARIS_ONLY,
                                @PARIS_CONTRACT_ID = entity.PARIS_CONTRACT_ID,
                                @PAYEE_ID = entity.PAYEE_ID,
                                @STATEMENT_DAY_ID = entity.STATEMENT_DAY_ID,
                                @STATEMENTKEY = entity.STATEMENTKEY,
                                @CONTRACTID = entity.CONTRACTID,
                                @STATUS = entity.STATUS,
                                @PERIODEND = entity.PERIODEND,
                                @DUEDATE = entity.DUEDATE,
                                @PRODUCTNAME = entity.PRODUCTNAME,
                                @PRODUCTNO = entity.PRODUCTNO,
                                @PARTID = entity.PARTID,
                                @GROSSAMOUNT = entity.GROSSAMOUNT,
                                @NEGATIVETYPE = entity.NEGATIVETYPE,
                                //@PRIORITY = entity.PRIORITY,
                                @PARTTYPE = entity.PARTTYPE,
                                @STMTTYPE = entity.STMTTYPE,
                                @PREP = entity.PREP,
                                @MGR = entity.MGR,
                                @CURR = entity.CURR,
                                @STMTLVL = entity.STMTLVL,
                                @OWNER = entity.OWNER,
                                @PRODUCTTYPE = entity.PRODUCTTYPE,
                                @CYCLE = entity.CYCLE,
                                @OFFSCHEDREASON = entity.OFFSCHEDREASON,
                                //@FORECAST = entity.FORECAST,
                                @PAYEE = entity.PAYEE,
                                @PAYTYPEDESC = entity.PAYTYPEDESC,
                                @CBSPENDINGDATE = entity.CBSPENDINGDATE,
                                @RECEIVABLEDATE = entity.RECEIVABLEDATE,
                                @MAILEDDATE = entity.MAILEDDATE,
                                @CHECKDATE = entity.CHECKDATE,
                                @CHECKNUMBER = entity.CHECKNUMBER,
                                @CHECKAMOUNT = entity.CHECKAMOUNT,
                                @NOTES = entity.NOTES,
                                @PARIS_STATUS_CD = entity.PARIS_STATUS_CD,
                                @PERIODEND_DT = entity.PERIODEND_DT,
                                @PAYMENTTYPE = entity.PAYMENTTYPE
                                //@is_international = entity.is_international
                            }, true, message);


        }


        public void AddOPSCCheckEntity(OPSCStatmentDetailEntity mOPSCStatmentDetailEntity, ExceptionMessage message)
        {

            OPSCCheckEntity oPSCCheck = mOPSCStatmentDetailEntity.OPSCUpdateCheck;

            MainViewModel<OPSCCheckEntity> CheckModelData = _OPSCAddCheckRepository.SaveUpdateDeleteSPData(
                            new
                            {
                                @PARIS_CONTRACT_ID = oPSCCheck.PARIS_CONTRACT_ID,
                                @STATEMENTKEY = oPSCCheck.STATEMENTKEY,
                                @CHECKDATE = oPSCCheck.CHECKDATE,
                                @CHECKNUMBER = oPSCCheck.CHECKNUMBER,
                                @CHECKAMOUNT = oPSCCheck.CHECKAMOUNT,
                                @SEGCHECKKEY = oPSCCheck.SEGSTMTKEY,
                                @SEGSTMTKEY = oPSCCheck.SEGSTMTKEY,
                                @PAYEE_ID = oPSCCheck.PAYEE_ID,
                                @STATEMENT_DAY_ID = oPSCCheck.STATEMENT_DAY_ID,
                                @FREEFORMSTATEMENTID = oPSCCheck.FREEFORMSTATEMENTID

                            }, true, message);

        }



        public void DeleteOPSCCheckEntity(OPSCStatmentDetailEntity mOPSCStatmentDetailEntity, ExceptionMessage message)
        {

            OPSCCheckEntity oPSCCheck = mOPSCStatmentDetailEntity.OPSCUpdateCheck;

            MainViewModel<OPSCCheckEntity> CheckModelData = _OPSCAddCheckRepository.SaveUpdateDeleteSPData(
                            new
                            {
                                @PARIS_CONTRACT_ID = oPSCCheck.PARIS_CONTRACT_ID,
                                @STATEMENTKEY = oPSCCheck.STATEMENTKEY,
                                @CHECKDATE = oPSCCheck.CHECKDATE,
                                @CHECKNUMBER = oPSCCheck.CHECKNUMBER,
                                @CHECKAMOUNT = oPSCCheck.CHECKAMOUNT,
                                @SEGCHECKKEY = oPSCCheck.SEGSTMTKEY,
                                @SEGSTMTKEY = oPSCCheck.SEGSTMTKEY,
                                @PAYEE_ID = oPSCCheck.PAYEE_ID,
                                @STATEMENT_DAY_ID = oPSCCheck.STATEMENT_DAY_ID,
                                @FREEFORMSTATEMENTID = oPSCCheck.FREEFORMSTATEMENTID,
                                @CHECKKEY = oPSCCheck.CHECKKEY,
                                @DELETEFLAG = "D"

                            }, true, message);

        }




        public void UpdateOPSCCheckEntity(OPSCStatmentDetailEntity mOPSCStatmentDetailEntity, ExceptionMessage message)
        {

            OPSCCheckEntity oPSCCheck = mOPSCStatmentDetailEntity.OPSCUpdateCheck;

            MainViewModel<OPSCCheckEntity> CheckModelData = _OPSCAddCheckRepository.SaveUpdateDeleteSPData(
                            new
                            {
                                @PARIS_CONTRACT_ID = oPSCCheck.PARIS_CONTRACT_ID,
                                @STATEMENTKEY = oPSCCheck.STATEMENTKEY,
                                @CHECKDATE = oPSCCheck.CHECKDATE,
                                @CHECKNUMBER = oPSCCheck.CHECKNUMBER,
                                @CHECKAMOUNT = oPSCCheck.CHECKAMOUNT,
                                @SEGCHECKKEY = oPSCCheck.SEGSTMTKEY,
                                @SEGSTMTKEY = oPSCCheck.SEGSTMTKEY,
                                @PAYEE_ID = oPSCCheck.PAYEE_ID,
                                @STATEMENT_DAY_ID = oPSCCheck.STATEMENT_DAY_ID,
                                @FREEFORMSTATEMENTID = oPSCCheck.FREEFORMSTATEMENTID,
                                @CHECKKEY = oPSCCheck.CHECKKEY

                            }, true, message);

        }



        public List<OPSCLevels> GetOPSCLevels(OPSCLevels searchContext, ExceptionMessage message)
        {

            object objparams = new object();

            MainViewModel<OPSCLevels> ModelData = _OPSCLevelsRepository.GetSPData(objparams, message);

            return ModelData.EntityList;

        }

        public List<OPSCProductTypes> GetOPSCProductTypes(OPSCProductTypes searchContext, ExceptionMessage message)
        {

            object objparams = new object();

            MainViewModel<OPSCProductTypes> ModelData = _OPSCProductTypeRepository.GetSPData(objparams, message);

            return ModelData.EntityList;


        }



        public List<OPSCStatmentQueueEntity> GetStatementRecordList(OPSCStatmentDetailEntity searchContext, ExceptionMessage message)
        {

            try
            {

                MainViewModel<OPSCStatmentQueueEntity> ModelData = _OPSCStmtQueueRepository.GetSPData(
                    new
                    {
                        @FREE_FORM_CONTRACT_ID = searchContext.FREE_FORM_CONTRACT_ID
                        ,
                        @CONTRACTID = searchContext.CONTRACTID
                        ,
                        @PRODUCTTYPE = searchContext.PRODUCTTYPE
                        ,
                        @OWNER = searchContext.ownerListString
                        ,
                        @MGR = searchContext.MGR
                        ,
                        @PREP = searchContext.PREP
                        ,
                        @CURR = searchContext.CURR
                        ,
                        @STMTLVL = searchContext.STMTLVL
                        ,
                        @STARTDATE = searchContext.STARTDATE
                        ,
                        @ENDDATE = searchContext.ENDDATE
                        ,
                        @PARIS_CONTRACT_ID = searchContext.PARIS_CONTRACT_ID
                        ,
                        @PAYEE_ID = searchContext.PAYEE_ID
                        ,
                        @PRODUCTNAME = searchContext.PRODUCTNAME
                        ,
                        @PRODUCTNO = searchContext.PRODUCTNO
                        ,
                        @PARTID = searchContext.PARTID
                        ,
                        @LASTNAME = searchContext.LASTNAME
                        ,
                        @FIRSTNAME = searchContext.FIRSTNAME
                        ,
                        @STMTTYPE = searchContext.STMTTYPE
                        ,
                        @COMPANY = searchContext.COMPANY
                        ,
                        @PAYEE = searchContext.PAYEE
                        //,
                        //@is_international = searchContext.is_international

                    }
                    , message);


                return ModelData.EntityList;

            }
            catch (System.Exception ex)
            {

                var mbozo = ex.ToString();

                return new List<OPSCStatmentQueueEntity>();

            }



        }

        public OPSCStatementQueueCompoundEntity GetOPSCStatementQueueCompoundEntity(OPSCStatmentDetailEntity searchContext, ExceptionMessage message)
        {

            OPSCStatementQueueCompoundEntity oPSCStatementQueueCompoundEntity = new OPSCStatementQueueCompoundEntity();


            OPSCStatmentDetailEntity msearchContext = new OPSCStatmentDetailEntity
            {
                CONTRACTID = searchContext.CONTRACTID
                    ,
                PRODUCTTYPE = searchContext.PRODUCTTYPE
                    ,
                OWNER = searchContext.OWNER
                    ,
                MGR = searchContext.MGR
                    ,
                PREP = searchContext.PREP
                    ,
                CURR = searchContext.CURR
                    ,
                STMTLVL = searchContext.STMTLVL
                    ,
                DUEDATE = searchContext.DUEDATE
                    ,
                PERIODEND = searchContext.PERIODEND
                    ,
                PAYEE_ID = searchContext.PAYEE_ID
                    ,
                PARIS_CONTRACT_ID = searchContext.PARIS_CONTRACT_ID
                    ,
                FREE_FORM_CONTRACT_ID = searchContext.FREE_FORM_CONTRACT_ID
            };

            oPSCStatementQueueCompoundEntity.OPSCSTATEMENTS = this.GetStatementRecordList(msearchContext, message);

            OPSCProductTypes msearchContext1 = new OPSCProductTypes
            {

            };

            oPSCStatementQueueCompoundEntity.PRODUCTTYPES = this.GetOPSCProductTypes(msearchContext1, message);

            OPSCUsers msearchContext2 = new OPSCUsers
            {

            };

            oPSCStatementQueueCompoundEntity.OPSCUSERS = this.GetOPSCUsers(msearchContext2, message);

            OPSCLevels msearchcontext3 = new OPSCLevels
            {

            };

            oPSCStatementQueueCompoundEntity.OPSCLEVELS = this.GetOPSCLevels(msearchcontext3, message);


            return oPSCStatementQueueCompoundEntity;

        }



        public List<OPSCContractListEntity> GetContractRecordList(OPSCContractDetailEntity searchContext, ExceptionMessage message)
        {
            string prodname = "";
            if (searchContext.PRODUCTNAME != null && searchContext.PRODUCTNAME.Contains("'"))
            {
                prodname = searchContext.PRODUCTNAME.Replace("'", "''");
            }
            else
                prodname = searchContext.PRODUCTNAME;


            object objparams = new object();
            MainViewModel<OPSCContractListEntity> ModelData = _OPSCContractListRepository.GetSPData(
                new
                {                    
                    @PRODUCTNAME = prodname,
                    @PRODUCTNO = searchContext.PRODUCTNO,
                    @PARTID = searchContext.PARTID,
                    @LASTNAME = searchContext.LASTNAME,
                    @FIRSTNAME = searchContext.FIRSTNAME,
                    @PARTTYPE = searchContext.PARTTYPE,
                    @STMTTYPE = searchContext.STMTTYPE,
                    @COMPANY = searchContext.COMPANY,
                    @VENDOR = searchContext.VENDOR,
                    @PAYEE = searchContext.PAYEE,
                    @is_international = searchContext.is_international

                }
                    , message);

            return ModelData.EntityList;

        }


        public List<OPSCStatmentDetailEntity> GetStatementDetailList(OPSCStatmentDetailEntity searchContext, ExceptionMessage message)
        {

            object objparams = new object();
            MainViewModel<OPSCStatmentDetailEntity> ModelData = _OPSCStatementDetailRepository.GetSPData(
                new
                {
                    @STATEMENTKEY = searchContext.STATEMENTKEY
                }
                , message);

            return ModelData.EntityList;

        }

        public OPSCCheckEntity GetOPSCCheck(OPSCCheckEntity searchContext, ExceptionMessage message)
        {

            OPSCCheckEntity mPSCCheckEntity = new OPSCCheckEntity();

            try
            {
                mPSCCheckEntity = _OPSCCheckRepository.GetSPData(
                new
                {

                    @STATEMENTKEY = searchContext.STATEMENTKEY
                    ,
                    @PARIS_CONTRACT_ID = searchContext.PARIS_CONTRACT_ID
                    ,
                    @PAYEE_ID = searchContext.PAYEE_ID
                    ,
                    @STATEMENT_DAY_ID = searchContext.STATEMENT_DAY_ID
                    ,
                    @CHECKKEY = searchContext.CHECKKEY
                    ,
                    @FREEFORMSTATEMENTID = searchContext.FREEFORMSTATEMENTID

                }
                , message).EntityList[0];
            }
            catch (System.Exception ex)
            {
                string mybozo = ex.ToString();
            }

            return mPSCCheckEntity;


        }

        public OPSCStatmentDetailEntity GetStatementDetail(OPSCStatmentDetailEntity searchContext, ExceptionMessage message)
        {


            OPSCStatmentDetailEntity mOPSCStatmentDetailEntity = new OPSCStatmentDetailEntity();

            int mPARIS_CONTRACT_ID = searchContext.PARIS_CONTRACT_ID;
            int mPAYEE_ID = searchContext.PAYEE_ID;
            int mSTATEMENT_DAY_ID = searchContext.STATEMENT_DAY_ID;
            int mFREE_FORM_CONTRACT_ID = searchContext.FREE_FORM_CONTRACT_ID;
            int mFREEFORMSTATEMENTID = searchContext.FREEFORMSTATEMENTID;

            try
            {


                mOPSCStatmentDetailEntity = _OPSCStatementDetailRepository.GetSPData(
                new
                {
                    @STATEMENTKEY = searchContext.STATEMENTKEY
                    ,
                    @PARIS_CONTRACT_ID = searchContext.PARIS_CONTRACT_ID
                    ,
                    @PAYEE_ID = searchContext.PAYEE_ID
                    ,
                    @STATEMENT_DAY_ID = searchContext.STATEMENT_DAY_ID
                    ,
                    @FREE_FORM_CONTRACT_ID = searchContext.FREE_FORM_CONTRACT_ID
                    ,
                    @CONTRACTID = searchContext.CONTRACTID
                    ,
                    @FREEFORMSTATEMENTID = searchContext.FREEFORMSTATEMENTID

                }
                , message).EntityList[0];


            }
            catch (System.Exception ex)
            {

                string mbozo = ex.ToString();

            }

            //Get all the checks.
            OPSCCheckEntity msearchContext = new OPSCCheckEntity
            {
                STATEMENTKEY = searchContext.STATEMENTKEY
                ,
                PARIS_CONTRACT_ID = mPARIS_CONTRACT_ID
                ,
                PAYEE_ID = mPAYEE_ID
                ,
                STATEMENT_DAY_ID = mSTATEMENT_DAY_ID
                ,
                FREEFORMSTATEMENTID = mFREEFORMSTATEMENTID
            };

            mOPSCStatmentDetailEntity.OPSCChecks = this.GetStatementChecks(msearchContext, message);


            //Get all the transactions.

            OPSCStatementTransactionEntity msearchContextTran = new OPSCStatementTransactionEntity
            {
                STATEMENTKEY = searchContext.STATEMENTKEY
                ,
                PARIS_CONTRACT_ID = mPARIS_CONTRACT_ID
                ,
                PAYEE_ID = mPAYEE_ID
                ,
                STATEMENT_DAY_ID = mSTATEMENT_DAY_ID
                ,
                freeformstatementid = mOPSCStatmentDetailEntity.FREEFORMSTATEMENTID
            };

            mOPSCStatmentDetailEntity.OPSCStatementTransactions = this.GetStatementTransactions(msearchContextTran, message);


            OPSCProductTypes msearchContext1 = new OPSCProductTypes
            {

            };

            mOPSCStatmentDetailEntity.PRODUCTTYPES = this.GetOPSCProductTypes(msearchContext1, message);

            OPSCUsers msearchContext2 = new OPSCUsers
            {

            };

            mOPSCStatmentDetailEntity.OPSCUSERS = this.GetOPSCUsers(msearchContext2, message);

            OPSCLevels msearchcontext3 = new OPSCLevels
            {

            };

            mOPSCStatmentDetailEntity.OPSCLEVELS = this.GetOPSCLevels(msearchcontext3, message);

            OPSCPaymentType msearchContext4 = new OPSCPaymentType
            {

            };
            mOPSCStatmentDetailEntity.OPSCPAYMENTTYPES = this.GetOPSCPaymentTypes(msearchContext4, message);

            //OPSCProductOwner msearchcontext4 = new OPSCProductOwner
            //{

            //};

            //mOPSCStatmentDetailEntity.PRODUCTOWNERS = this.GetOPSCProductOwners(msearchcontext4, message);


            return mOPSCStatmentDetailEntity;


        }

        public List<OPSCCheckEntity> GetStatementChecks(OPSCCheckEntity searchContext, ExceptionMessage message)
        {
            MainViewModel<OPSCCheckEntity> ModelData = _OPSCCheckRepository.GetSPData(
                new
                {
                    @STATEMENTKEY = searchContext.STATEMENTKEY,
                    @PARIS_CONTRACT_ID = searchContext.PARIS_CONTRACT_ID,
                    @STATEMENT_DAY_ID = searchContext.STATEMENT_DAY_ID,
                    @PAYEE_ID = searchContext.PAYEE_ID,
                    @FREEFORMSTATEMENTID = searchContext.FREEFORMSTATEMENTID

                }
                , message);

            return ModelData.EntityList;
        }

        public List<OPSCStatementTransactionEntity> GetStatementTransactions(OPSCStatementTransactionEntity searchContext, ExceptionMessage message)
        {

            MainViewModel<OPSCStatementTransactionEntity> ModelData = _OPSCStatementTransactionRepository.GetSPData(
                new
                {
                    @STATEMENTKEY = searchContext.STATEMENTKEY
                    ,
                    @STATEMENT_DAY_ID = searchContext.STATEMENT_DAY_ID
                    ,
                    @PARIS_CONTRACT_ID = searchContext.PARIS_CONTRACT_ID
                    ,
                    @PAYEE_ID = searchContext.PAYEE_ID
                    ,
                    @FREEFORMSTATEMENTID = searchContext.freeformstatementid
                }
                , message);

            return ModelData.EntityList;


        }

        public List<OPSCUsers> GetOPSCUsers(OPSCUsers searchContext, ExceptionMessage message)
        {
            object objparams = new object();
            MainViewModel<OPSCUsers> ModelData = _OPSCUsersRepository.GetSPData(objparams, message);

            return ModelData.EntityList;
        }
        public List<OPSCUsersByRole> GetOPSCPrepUsers(OPSCUsersByRole searchContext, ExceptionMessage message)
        {
            //this comprises of ACR Analyst Users
            object objparams = new
            {
                @Pdept_cd = "1231",
                @Pjob_title_cd = "1652"
            }; 
            MainViewModel<OPSCUsersByRole> ModelData = _OPSCUsersByRoleRepository.GetSPData(objparams, message);

            return ModelData.EntityList.OrderBy(x => x.FULLNAME).ToList();
        }
        public List<OPSCUsersByRole> GetOPSCMgrUsers(OPSCUsersByRole searchContext, ExceptionMessage message)
        {
            // this comprises of ACR Manager Users and ACR Director Users
            object objparams = new
            {
                @Pdept_cd = "1231",
                @Pjob_title_cd = "1213"
            }; 
            MainViewModel<OPSCUsersByRole> ModelData1 = _OPSCUsersByRoleRepository.GetSPData(objparams, message);//Director

            objparams = new
            {
                @Pdept_cd = "1231",
                @Pjob_title_cd = "1215"
            };
            MainViewModel<OPSCUsersByRole> ModelData2 = _OPSCUsersByRoleRepository.GetSPData(objparams, message);//Manager

            return ModelData1.EntityList.Union(ModelData2.EntityList).OrderBy(x => x.FULLNAME).ToList();
        }


        public List<OPSCPaymentType> GetOPSCPaymentTypes(OPSCPaymentType searchContext, ExceptionMessage message)
        {

            object objparams = new object();

            MainViewModel<OPSCPaymentType> ModeData = _OPSCPaymentTypeRepository.GetSPData(objparams, message);

            return ModeData.EntityList;

        }


        //public List<OPSCPriority> GetOPSCPriorites(OPSCPriority searchContext, ExceptionMessage message)
        //{

        //    object objparams = new object();

        //    MainViewModel<OPSCPriority> ModeData = _OPSCPriorityRepository.GetSPData(objparams, message);

        //    return ModeData.EntityList;

        //}

        public List<OPSCScheduleType> GetOPSCScheduletypes(OPSCScheduleType searchContext, ExceptionMessage message)
        {

            object objparams = new object();

            MainViewModel<OPSCScheduleType> ModeData = _OPSCScheduleTypeRepository.GetSPData(objparams, message);

            return ModeData.EntityList;

        }

        public List<OPSCContractDetailEntity> GetContractDetailList(OPSCContractDetailEntity searchContext, ExceptionMessage message)
        {

            MainViewModel<OPSCContractDetailEntity> ModelData = _OPSCContractDetailRepository.GetSPData(
                new
                {
                    @CONTRACTID = searchContext.CONTRACTID
                }
                , message);

            return ModelData.EntityList;



        }

        public List<OPSCProductDivision> GetOPSCProductDivisions(OPSCProductDivision searchContext, ExceptionMessage message)
        {

            object objparams = new object();

            MainViewModel<OPSCProductDivision> ModelData = _OPSCProductDivisionRepository.GetSPData(objparams, message);

            return ModelData.EntityList;



        }


        //public List<OPSCProductOwner> GetOPSCProductOwners(OPSCProductOwner searchContext, ExceptionMessage message)
        //{
        //    object objparams = new object();

        //    MainViewModel<OPSCProductOwner> ModelData = _OPSCProductOwnerRepository.GetSPData(objparams, message);

        //    return ModelData.EntityList;
        //}


        //am here
        public List<OPSCStatementCycle> GetOPSCStatementCycles(OPSCStatementCycle searchContext, ExceptionMessage message)
        {
            object objparams = new object();

            MainViewModel<OPSCStatementCycle> ModelData = _OPSCStatementCycleRepository.GetSPData(objparams, message);

            return ModelData.EntityList;
        }


        public OPSCContractDetailEntity GetContractDetail(OPSCContractDetailEntity searchContext, ExceptionMessage message)
        {

            OPSCContractDetailEntity oPSCContractDetailEntity = new OPSCContractDetailEntity();

            try
            {
                oPSCContractDetailEntity = _OPSCContractDetailRepository.GetSPData(
                    new
                    {
                        @FREE_FORM_CONTRACT_ID = searchContext.FREE_FORM_CONTRACT_ID
                        ,
                        @PARIS_CONTRACT_ID = searchContext.PARIS_CONTRACT_ID
                        ,
                        @PAYEE_ID = searchContext.PAYEE_ID
                        ,
                        @GROUP_ID = searchContext.GROUP_ID
                        ,
                        @CONTRACTID = searchContext.CONTRACTID

                    }
                    , message).EntityList[0];
            }
            catch (System.Exception ex)
            {
                var mybozo = ex.ToString();
            }


            OPSCStatmentDetailEntity oPSCStatmentDetail = new OPSCStatmentDetailEntity
            {

                FREE_FORM_CONTRACT_ID = searchContext.FREE_FORM_CONTRACT_ID
                ,
                CONTRACTID = searchContext.CONTRACTID
                ,
                PARIS_CONTRACT_ID = searchContext.PARIS_CONTRACT_ID
                ,
                PAYEE_ID = searchContext.PAYEE_ID

            };

            oPSCContractDetailEntity.OPSCStatementQueueRecords = new List<OPSCStatmentQueueEntity>();

            if (oPSCStatmentDetail.FREE_FORM_CONTRACT_ID != 0 || oPSCStatmentDetail.CONTRACTID != 0 || oPSCStatmentDetail.PARIS_CONTRACT_ID != 0)
            {
                try
                {
                    oPSCContractDetailEntity.OPSCStatementQueueRecords = this.GetStatementRecordList(oPSCStatmentDetail, message);
                }
                catch (System.Exception ex)
                {
                    var mybozo = ex.ToString();
                }
            }


            oPSCContractDetailEntity.OPSCPaymentTypes = this.GetOPSCPaymentTypes(new OPSCPaymentType(), message);

            //oPSCContractDetailEntity.OPSCPriorities = this.GetOPSCPriorites(new OPSCPriority(), message);

            //oPSCContractDetailEntity.OPSCUsers = this.GetOPSCUsers(new OPSCUsers(), message);

            oPSCContractDetailEntity.OPSCPrepUsers = this.GetOPSCPrepUsers(new OPSCUsersByRole(), message);

            oPSCContractDetailEntity.OPSCMgrUsers = this.GetOPSCMgrUsers(new OPSCUsersByRole(), message);

            oPSCContractDetailEntity.OPSCScheduleTypes = this.GetOPSCScheduletypes(new OPSCScheduleType(), message);

            //oPSCContractDetailEntity.OPSCProductOwners = this.GetOPSCProductOwners(new OPSCProductOwner(), message);

            oPSCContractDetailEntity.OPSCProductDivisions = this.GetOPSCProductDivisions(new OPSCProductDivision(), message);

            oPSCContractDetailEntity.OPSCStatementCycles = this.GetOPSCStatementCycles(new OPSCStatementCycle(), message);


            return oPSCContractDetailEntity;


        }



    }
}
