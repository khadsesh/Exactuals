using BusinessModelEntities.BaseEntities;
using System;
using System.Collections.Generic;

namespace BusinessModelEntities.ParticipationsEntities
{

    public class OPSCProductTypes : BaseEntity
    {
        public string PRODUCTTYPE { get; set; }
    }

    public class OPSCLevels : BaseEntity
    {

        public int STMTLEVEL { get; set; }

        public string DESCRIPTION { get; set; }

    }
    

    public class OPSCStatementQueueCompoundEntity : BaseEntity
    {

        public List<OPSCUsers> OPSCUSERS { get; set; }

        public List<OPSCLevels> OPSCLEVELS { get; set; }

        public List<OPSCProductTypes> PRODUCTTYPES { get; set; }

        public List<OPSCStatmentQueueEntity>  OPSCSTATEMENTS { get; set; }

        public OPSCStatementQueueCompoundEntity()
            {

                OPSCUSERS = new List<OPSCUsers>();

                OPSCLEVELS = new List<OPSCLevels>();

                OPSCSTATEMENTS = new List<OPSCStatmentQueueEntity>();

                PRODUCTTYPES = new List<OPSCProductTypes>();

            }


    }

    public class OPSCUpdateStatement:BaseEntity
    {
        public int pstatus { get; set; }

        public string message { get; set; }
    }


    public class GenericExcelGenerationRequest : BaseEntity
    {

        public string sql_command { get; set; }
        public int is_email_action { get; set; }
        public string email_address { get; set; }
        public int is_download_action { get; set; }
        public string download_url { get; set; }
        public string document_description { get; set; }
        public string created_by { get; set; }
        public DateTime created_dt { get; set; }
        public int status_cd { get; set; }
        public int pstatus { get; set; }
        public string pmsg { get; set; }

    }




public class OPSCForwardStatement :BaseEntity
    {

        public int statementkey { get; set; }
	    public int freeformstatementid { get; set; }
	    public int levelassignedto { get; set; }
	    public string  assignedtouserid { get; set; }
        public string  pmsg { get; set; }


    }



    public class OPSCStatmentQueueEntity : BaseEntity
    {

        public int FREEFORMSTATEMENTID { get; set; }
        public int FREE_FORM_CONTRACT_ID { get; set; }
        public int IS_PARIS_ONLY { get; set; }
        public int PARIS_CONTRACT_ID { get; set; }
        public int PAYEE_ID { get; set; }
        public int STATEMENT_DAY_ID { get; set; }
        public int STATEMENTKEY { get; set; }
        public int CONTRACTID { get; set; }
        public string STATUS { get; set; }
        public string PERIODEND { get ; set; }
        public string DUEDATE { get; set; }
        public string MAILEDDATE { get; set; }
        public string CYCLE { get; set; }
        public string PRODUCTNAME { get; set; }
        public string PRODUCTNO { get; set; }
        public string PARTID { get; set; }
        public decimal? GROSSAMOUNT { get; set; }
        public string NEGATIVETYPE { get; set; }
        //public string PRIORITY { get; set; }
        public string PARTTYPE { get; set; }
        public string STMTTYPE { get; set; }
        public string OWNER { get; set; }
        public string PREP { get; set; }
        public string MGR { get; set; }
        public string CURR { get; set; }
        public string STMTLVL { get; set; }
        public string PRODUCTTYPE { get; set; }
        public string OFFSCHEDREASON { get; set; }
        //public decimal? FORECAST { get; set; }
        public string PAYEE { get; set; }
        public string PAYTYPEDESC { get; set; }
        public string CBSPENDINGDATE { get; set; }
        public string RECEIVABLEDATE { get; set; }
        public string CHECKDATE { get; set; }
        public string CHECKNUMBER { get; set; }
        public decimal? CHECKAMOUNT { get; set; }
        public string NOTES { get; set; }
        public string STARTDATE { get; set; }
        public string ENDDATE { get; set; }
        public string LASTNAME { get; set; }
        public string FIRSTNAME { get; set; }
        public string COMPANY { get; set; }
        public int PARIS_STATUS_CD { get; set; }
        public DateTime PERIODEND_DT { get; set; }
        public string CURRLOGIN { get; set; }
        public int PAYMENTTYPE { get; set; }
        //public int is_international { get; set; }
        public string PMSG { get; set; }

        
    }





    public class OPSCStatmentDetailEntity : BaseEntity
    {
        
        public OPSCStatmentDetailEntity()
        {

            OPSCStatementTransactions = new List<OPSCStatementTransactionEntity>();

            OPSCChecks = new List<OPSCCheckEntity>();

            OPSCUSERS = new List<OPSCUsers>();

            OPSCLEVELS = new List<OPSCLevels>();

            OPSCSTATEMENTS = new List<OPSCStatmentQueueEntity>();

            PRODUCTTYPES = new List<OPSCProductTypes>();

            //PRODUCTOWNERS = new List<OPSCProductOwner>();

            OPSCUpdateCheck = new OPSCCheckEntity();

            ForwardStatementEntity = new OPSCForwardStatement();
            OPSCPAYMENTTYPES = new List<OPSCPaymentType>();

        }
        
        public OPSCForwardStatement ForwardStatementEntity { get; set; }

        //public List<OPSCProductOwner> PRODUCTOWNERS { get; set; }

        public List<OPSCStatementTransactionEntity> OPSCStatementTransactions { get; set; }

        public List<OPSCCheckEntity> OPSCChecks { get; set; }

        public List<OPSCUsers> OPSCUSERS { get; set; }

        public List<OPSCLevels> OPSCLEVELS { get; set; }

        public List<OPSCProductTypes> PRODUCTTYPES { get; set; }

        public List<OPSCStatmentQueueEntity> OPSCSTATEMENTS { get; set; }

        public OPSCCheckEntity OPSCUpdateCheck { get; set; }
        public List<OPSCPaymentType> OPSCPAYMENTTYPES { get; set; }

        public int FREEFORMSTATEMENTID { get; set; }
        public int FREE_FORM_CONTRACT_ID { get; set; }
        public int IS_PARIS_ONLY { get; set; }
        public int PARIS_CONTRACT_ID { get; set; }
        public int PAYEE_ID { get; set; }
        public int STATEMENT_DAY_ID { get; set; }
        public int STATEMENTKEY { get; set; }
        public int CONTRACTID { get; set; }
        public string STATUS { get; set; }
        public string PERIODEND { get; set; }
        public string DUEDATE { get; set; }
        public string MAILEDDATE { get; set; }
        public string PRODUCTNAME { get; set; }
        public string PRODUCTNO { get; set; }
        public string PARTID { get; set; }
        public decimal? GROSSAMOUNT { get; set; }
        public string NEGATIVETYPE { get; set; }
        //public string PRIORITY { get; set; }
        public string PARTTYPE { get; set; }
        public string STMTTYPE { get; set; }
        public string PREP { get; set; }
        public string MGR { get; set; }
        public string CURR { get; set; }
        public string STMTLVL { get; set; }
        public string OWNER { get; set; }
        public string ownerListString { get; set; }
        public string PRODUCTTYPE { get; set; }
        public string CYCLE { get; set; }
        public string OFFSCHEDREASON { get; set; }
        public decimal? FORECAST { get; set; }
        public string PAYEE { get; set; }
        public int PAYMENTTYPE { get; set; }
        public string CBSPENDINGDATE { get; set; }
        public string RECEIVABLEDATE { get; set; }
        public string CHECKDATE { get; set; }
        public string CHECKNUMBER { get; set; }
        public string CHECKAMOUNT { get; set; }
        public string NOTES { get; set; }
        public string STARTDATE { get; set; }
        public string ENDDATE { get; set; }
        public string LASTNAME { get; set; }
        public string FIRSTNAME { get; set; }
        public string COMPANY { get; set; }
        public string UPDATEFLAG { get; set; }
        public string CURRLOGIN { get; set; }
        public int paris_status_cd { get; set; }
        public string CANFORWARD { get; set; }
        public string CANCYCLE { get; set; }
        public string CANSAVE { get; set; }
        //public int is_international { get; set; }
        public string PAYTYPEDESC { get; set; }

    }

    public class OPSCContractListEntity : BaseEntity
    {

        public int FREE_FORM_CONTRACT_ID { get; set; }
        public int IS_PARIS_ONLY { get; set; }
        public int PAYEE_ID { get; set; }
        public int GROUP_ID { get; set; }
        public int PARIS_CONTRACT_ID { get; set; }
        public int CONTRACTID { get; set; }
        public string PRODUCTNAME { get; set; }
        public string PRODUCTNO { get; set; }
        public string PARTID { get; set; }
        public string LASTNAME { get; set; }
        public string FIRSTNAME { get; set; }
        public string PARTTYPE { get; set; }
        public string STMTTYPE { get; set; }
        public string COMPANY { get; set; }
        public string VENDOR { get; set; }
        public string PAYEE { get; set; }
        public int is_international { get; set; }

    }

    public class OPSCCheckEntity:BaseEntity
    {
        public int PARIS_CONTRACT_ID { get; set; }
        public int STATEMENT_DAY_ID { get; set; }
        public int PAYEE_ID { get; set; }
        public int CHECKKEY { get; set; }
        public int STATEMENTKEY { get; set; }
        public string CHECKDATE { get; set; }
        public string CHECKNUMBER { get; set; }
        public double? CHECKAMOUNT { get; set; }
        public string SEGCHECKKEY { get; set; }
        public string SEGSTMTKEY { get; set; }
        public string MESSAGE { get; set; }
        public int FREEFORMSTATEMENTID { get; set; }

    }

    public class OPSCUsers:BaseEntity
    {

        public string EID { get; set; }
        public string LASTNAME { get; set; }
        public string FIRSTNAME { get; set; }
        public string FULLNAME { get; set; }
        public string PARISUSERID { get; set; }
        public string EMAIL { get; set; }

    }

    public class OPSCUsersByRole : BaseEntity
    {

        public string SYSTEM_USERID { get; set; }
        public string FULLNAME { get; set; }

    }
	
    public class OPSCPaymentType:BaseEntity
    {

        public int PAYMENTTYPE { get; set; }
        public string PAYTYPEDESC { get; set; }

    }

    //public class OPSCPriority:BaseEntity
    //{
    //    public string PRIORITY { get; set; }
    //}
    
    public class OPSCScheduleType:BaseEntity
    {

        public string STYPE { get; set; }
        public string SDESCRIPTION { get; set; }

    }


    public class OPSCProductDivision:BaseEntity
    {
        public string DIVISION { get; set; }
    }

    //public class OPSCProductOwner: BaseEntity
    //{
    //    public string OWNER { get; set; }
    //}

    public class OPSCStatementCycle:BaseEntity
    {
        public string STYPE { get; set; }
        public string SDESCRIPTION { get; set; }
    }

    public class OPSCContractDetailEntity:BaseEntity
    {

        public List<OPSCStatementCycle> OPSCStatementCycles { get; set; }

        public List<OPSCUsers> OPSCUsers { get; set; }
        public List<OPSCUsersByRole> OPSCPrepUsers { get; set; }
        public List<OPSCUsersByRole> OPSCMgrUsers { get; set; }

        public List<OPSCStatmentQueueEntity> OPSCStatementQueueRecords { get; set; }

        public OPSCStatmentQueueEntity OPSCStatementQueueAddUpdateRecord { get; set; }

        public List<OPSCPaymentType> OPSCPaymentTypes { get; set; }

        //public List<OPSCPriority> OPSCPriorities { get; set; }

        public List<OPSCScheduleType> OPSCScheduleTypes { get; set; }

        public List<OPSCProductDivision> OPSCProductDivisions { get; set; }

        //public List<OPSCProductOwner> OPSCProductOwners { get; set; }

        public OPSCContractDetailEntity()
        {


            OPSCStatementCycles = new List<OPSCStatementCycle>();

            OPSCProductDivisions = new List<OPSCProductDivision>();

           // OPSCProductOwners = new List<OPSCProductOwner>();

            OPSCStatementQueueRecords = new List<OPSCStatmentQueueEntity>();

            OPSCUsers = new List<OPSCUsers>();

            OPSCPrepUsers = new List<OPSCUsersByRole>();

            OPSCMgrUsers = new List<OPSCUsersByRole>();

            OPSCPaymentTypes = new List<OPSCPaymentType>();

            //OPSCPriorities = new List<OPSCPriority>();

            OPSCScheduleTypes = new List<OPSCScheduleType>();

            OPSCStatementQueueAddUpdateRecord = new OPSCStatmentQueueEntity();

        }


        public int FREE_FORM_CONTRACT_ID { get; set; }

        public int IS_PARIS_ONLY { get; set; }

        public int PAYEE_ID { get; set; }

        public int GROUP_ID { get; set; }

        public int PARIS_CONTRACT_ID { get; set; }

        public int CONTRACTID { get; set; }
        public System.DateTime INITIALPERIODEND { get; set; }
        public System.DateTime RELEASEDATE { get; set; }
        public string PRODUCTNAME { get; set; }

        public string STMTSCHEDTYPE { get; set; }

        public string PRODUCTNO { get; set; }
        public string PARTID { get; set; }
        //public string PRIORITY { get; set; }
        public string PARTTYPE { get; set; }

        public string STMTTYPE { get; set; }
        public string SPECUSERID { get; set; }
        public string SPECASSIGNMENT { get; set; }
        public string PREPUSERID { get; set; }
        public string PREPASSIGNMENT { get; set; }
        public string MANUSERID { get; set; }
        public string MANASSIGNMENT { get; set; }
        public string MGR { get; set; }
        public string DIVISION { get; set; }
        //public string PAYMENTTYPE { get; set; }
        //public string PAYTYPEDESC { get; set; }
        public string owner { get; set; }
        public int ownerId { get; set; }
        public string PRODUCTTYPE { get; set; }
        public int COFIFLAG { get; set; }
        public int BRIEFFLAG { get; set; }
        public int STMTONQUEUEFLAG { get; set; }
        public string PLANSELECTION { get; set; }
        public string PAYEE { get; set; }
        public string COMPANY { get; set; }
        public string PARTNAME { get; set; }
        public string VENDOR { get; set; }
        public int MTHLYTIL { get; set; }
        public int MTHLYDAYS { get; set; }
        public int QTRLYTIL { get; set; }
        public int QTRLYDAYS { get; set; }
        public int SEMITIL { get; set; }
        public int SEMIDAYS { get; set; }
        public int ANNTIL { get; set; }
        public int ANNDAYS { get; set; }
        public string FIRSTSTATEMENTCYCLE { get; set; }
        public string NOTES { get; set; }
        public string FIRSTNAME { get; set; }
        public string LASTNAME { get; set; }
        public bool CANEDIT { get; set; }
        public string SAVEUPDATEFLAG { get; set; }

        public int is_international { get; set; }

    }

    
   public class OPSCStatementTransactionEntity :BaseEntity
    {
       
        public int PARIS_CONTRACT_ID { get; set; }
        public int STATEMENT_DAY_ID { get; set; }
        public int PAYEE_ID { get; set; }
        public int TRANSACTIONKEY { get; set; }
        public int STATEMENTKEY { get; set; }
        public string TRANDATE { get; set; }
        public string LEVELFROM { get; set; }
        public string LEVELTO { get; set; }
        public string DESCRIPTION { get; set; }
        public string EID { get; set; }
        public string system_userid { get; set; }
        public int from_cd { get; set; }
        public int to_cd { get; set; }
        public int freeformstatementid { get; set; }


    }




}
