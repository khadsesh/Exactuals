using BusinessModelEntities.BaseEntities;
using Infrastructure.Security;
using System;
using System.Configuration;
using System.Data.Entity;
using System.Data.SqlClient;


namespace DataAccessLayer.Participations.DBEntities
{

    public class OPSC_GET_OPSC_PRODUCT_TYPES_RESULT
    {
        public string PRODUCTTYPE { get; set; }
    }

    public class OPSC_GET_OPSC_LEVELS_RESULT
    {
        public int STMTLEVEL { get; set; }
        public string DESCRIPTION { get; set; }
    }

    public class OPSC_GET_STATEMENT_PROCESSING_QUEUE_RESULT
    {
        public int FREEFORMSTATEMENTID { get; set; }
        public int FREE_FORM_CONTRACT_ID { get; set; }
        public int IS_PARIS_ONLY { get; set; }
        public int PARIS_CONTRACT_ID { get; set; }
        public int PAYEE_ID { get; set; }
        public int STATEMENT_DAY_ID { get; set; }
        public int STATEMENTKEY { get; set; }
        public int CONTRACTID { get; set; }
        public string STATUS   { get; set; }
        public string PERIODEND { get; set; }
        public string DUEDATE { get; set; }
        public string PRODUCTNAME { get; set; } 
        public string PRODUCTNO { get; set; } 
        public string PARTID { get; set; } 
        public decimal? GROSSAMOUNT   { get; set; } 
        public string NEGATIVETYPE { get; set; } 
        //public string PRIORITY { get; set; } 
        public string PARTTYPE { get; set; } 
        public string STMTTYPE { get; set; } 
        public string PREP { get; set; } 
        public string MGR { get; set; } 
        public string CURR { get; set; } 
        public string STMTLVL { get; set; } 
        public string OWNER { get; set; } 
        public string PRODUCTTYPE { get; set; } 
        public string CYCLE { get; set; } 
        public string OFFSCHEDREASON { get; set; } 
        //public decimal? FORECAST   { get; set; } 
        public string PAYEE { get; set; } 
        public string PAYTYPEDESC { get; set; }
        public string CBSPENDINGDATE { get; set; }
        public string RECEIVABLEDATE { get; set; }
        public string CHECKDATE { get; set; }
        public string MAILEDDATE { get; set; }
        public string CHECKNUMBER { get; set; }
        public decimal? CHECKAMOUNT { get; set; }
        public string NOTES { get; set; }
        public string CURRLOGIN { get; set; }
        //public int is_international { get; set; }



}

    public class OPSC_GET_CONTRACT_LIST_RESULT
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

    public class OPSC_GET_STMT_DETAIL_RESULT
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
        public string PRODUCTTYPE { get; set; }
        public string CYCLE { get; set; }
        public string OFFSCHEDREASON { get; set; }
        public decimal? FORECAST { get; set; }
        public string PAYEE { get; set; }
        public int PAYMENTTYPE { get; set; }
        public string PAYTYPEDESC { get; set; }
        public string NOTES { get; set; }
        public string CURRLOGIN { get; set; }
        public int paris_status_cd { get; set; }
       public string CANFORWARD { get; set; }
       public string CANCYCLE { get; set; }
       public string CANSAVE { get; set; }
        //public int is_international { get; set; }

    }

    public class OPSC_GET_STMT_CHECKS_RESULT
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
        public int FREEFORMSTATEMENTID { get; set; }
    }

    public class NPC_SP_PAR_OPSC_SAVE_STMT_CHECKS_RESULTS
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
    }


    public class OPSC_GET_STMT_TRANSACTION_RESULT
    {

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


    public class OPSC_GET_STATEMENT_CYCLES_RESULT
    {
        public string STYPE { get; set; }
        public string SDESCRIPTION { get; set; }
    }

    public class NPC_SP_PAR_OPSC_CYCLE_STATEMENT_RESULT
    {
        public string PMSG { get; set; }
    }


    public class npc_sp_par_opsc_insert_into_tc_excel_gen_queue_result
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


    public class npc_sp_par_opsc_delete_contract_result
    {
        public int pstatus { get; set; }
        public string PMSG { get; set; }
    }


    public class npc_sp_par_opsc_update_contract_notes_result
    {
        public int pstatus { get; set; }
        public string PMSG { get; set; }
    }


    public class npc_sp_par_opsc_update_free_form_statement_specification_result
    {

        public int pstatus { get; set; }
        public string PMSG { get; set; }
    }


    public class NPC_SP_PAR_OPSC_FORWARD_STATEMENT_RESULT
    {
        public string PMSG { get; set; }
    }


    public class OPSC_SAVE_FREEFORM_STATEMENT_DETAILS_RESULT
    {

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
        public string PRODUCTTYPE { get; set; }
        public string CYCLE { get; set; }
        public string OFFSCHEDREASON { get; set; }
        public decimal? FORECAST { get; set; }
        public string PAYEE { get; set; }
        public string PAYTYPE { get; set; }
        public string CBSPENDINGDATE { get; set; }
        public string RECEIVABLEDATE { get; set; }
        public string CHECKDATE { get; set; }
        public string MAILEDDATE { get; set; }
        public string CHECKNUMBER { get; set; }
        public string CHECKAMOUNT { get; set; }
        public string NOTES { get; set; }
        public int PARIS_STATUS_CD { get; set; }
        public DateTime PERIODEND_DT { get; set; }
        public int PAYMENTTYPE { get; set; }
        public string PMSG { get; set; }


    }


    public class OPSC_SAVE_CONTRACT_SPECIFICATION_RESULT
    {
        public int FREE_FORM_CONTRACT_ID { get; set; }
        public int IS_PARIS_ONLY { get; set; }
        public int PAYEE_ID { get; set; }
        public int GROUP_ID { get; set; }
        public int PARIS_CONTRACT_ID { get; set; }
        public int CONTRACTID { get; set; }
        public System.DateTime INITIALPERIODEND { get; set; }
        public System.DateTime RELEASEDATE { get; set; }
        public string STMTSCHEDTYPE { get; set; }
        public string PRODUCTNAME { get; set; }
        public string PRODUCTNO { get; set; }
        public string PARTID { get; set; }
        //public string PRIORITY { get; set; }
        public string PARTTYPE { get; set; }
        public string STMTTYPE { get; set; }
        public string PREP { get; set; }
        public string SPECASSIGNMENT { get; set; }
        public string PREPUSERID { get; set; }
        public string PREPASSIGNMENT { get; set; }
        public string MANUSERID { get; set; }
        public string MANASSIGNMENT { get; set; }
        public string MGR { get; set; }
        public string DIVISION { get; set; }
        public string PAYMENTTYPE { get; set; }
        public string PAYTYPEDESC { get; set; }
        public string OWNER { get; set; }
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
        public string MESSAGE { get; set; }


    }





    public class OPSC_GET_CONTRACT_SPECIFICATION_RESULT
    {
    public int FREE_FORM_CONTRACT_ID { get; set; }
    public int IS_PARIS_ONLY { get; set; }
    public int PAYEE_ID { get; set; }

    public int GROUP_ID { get; set; }

    public int PARIS_CONTRACT_ID { get; set; }

    public int CONTRACTID { get; set; }
    public System.DateTime INITIALPERIODEND { get; set; }
    public System.DateTime RELEASEDATE { get; set; }

    public string STMTSCHEDTYPE { get; set; }
    public string PRODUCTNAME { get; set; }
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
    public string PAYMENTTYPE { get; set; }
    public string PAYTYPEDESC { get; set; }
    public string owner { get; set; }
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
    public bool CANEDIT { get; set; }
    public string FIRSTNAME { get; set; }
    public string LASTNAME { get; set; }
    
    public int is_international { get; set; }

    }



    public class OPSC_GET_USERS_RESULT
    {

        public string EID { get; set; }
        public string LASTNAME { get; set; }
        public string FIRSTNAME { get; set; }
        public string FULLNAME { get; set; }
        public string PARISUSERID { get; set; }
        public string EMAIL { get; set; }


    }

    public class OPSC_GET_USERS_ROLE_RESULT
    {

        public string SYSTEM_USERID { get; set; }
        public string FULLNAME { get; set; }

    }

    public class OPSC_GET_PAYMENT_TYPE_RESULT
    {
    public int PAYMENTTYPE { get; set; }
    public string PAYTYPEDESC { get; set; }
    }


    //public class OPSC_GET_PRIORITIES_RESULT
    //{
    //    public string PRIORITY { get; set; }

    //}


    public class OPSC_GET_SCHEDULE_TYPE_RESULT
    {

        public string STYPE { get; set; }
        public string SDESCRIPTION { get; set; }

    }

    public class OPSC_GET_PROD_DIVISIONS_RESULT
    {
        public string DIVISION { get; set; }
    }

    public class OPSC_GET_PROD_OWNER_RESULT
    {
        public string OWNER { get; set; }
    }

    public class npc_sp_par_opsc_delete_statement_result
    {
        public int PSTATUS { get; set; }
        public string PMSG { get; set; }
    }


}
