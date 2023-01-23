using System;

namespace DataAccessLayer.Participations.DBEntities
{
    public class npc_sp_par_getcov_templlst_Result
    {
        public int id { get; set; }
        public string template { get; set; }
        public string description { get; set; }
        public string logo { get; set; }
        public string salutation { get; set; }
        public string closing { get; set; }
        public string signature { get; set; }
    }

    public class npc_sp_par_getcov_templDetail_Result
    {
        public int template_id { get; set; }
        public string template_name { get; set; }
        public string template_description { get; set; }
        public int? logo_cd { get; set; }
        public int salutation_cd { get; set; }
        public int closing_cd { get; set; }
        public string system_userid { get; set; }
        public int? financial_pay { get; set; }
        public int? payment_method_cd { get; set; }
        public int? deal_type { get; set; }
        public string created_by { get; set; }
        public DateTime created_dt { get; set; }
        public string revised_by { get; set; }
        public DateTime? revised_dt { get; set; }
    }

    public class npc_sp_par_getcov_templclauselst_Result
    {
        public int template_id { get; set; }
        public int clause_id { get; set; }
        public int? sequence_number { get; set; }
        public string clause_name { get; set; }
        public string clause_text { get; set; }
    }

    public class npc_sp_par_getcov_templClauses_Result
    {
        public int clause_id { get; set; }
        public string clause_name { get; set; }
        public string clause_text { get; set; }
    }

    public class npc_sp_par_getcov_clauselst_Result
    {
        public int clause_id { get; set; }
        public string clause_name { get; set; }
        public string clause_Text { get; set; }
        public bool? bold_ind { get; set; }
    }

    public class npc_sp_par_getcov_clauseDetail_Result
    {
        public int clause_id { get; set; }
        public string clause_name { get; set; }
        public string clause_text { get; set; }
        public bool? No_column_name1 { get; set; }
    }

    public class npc_sp_par_getcov_LetterPreview_Result
    {
        public string logo { get; set; }
        public string salutation { get; set; }
        public string closing { get; set; }
        public string signature { get; set; }
        public string clause_text { get; set; }
        public string curdate { get; set; }
        public bool? bold_ind { get; set; }
        public string signee { get; set; }
        public string letter_title_1 { get; set; }
        public string letter_title_2 { get; set; }
    }

    public class npc_sp_par_updcov_templDetail_Result { }

    public class npc_sp_par_updcov_TemplClauseSeq_Result { }

    public class npc_sp_par_UpdCov_templClauses_Result { }

    public class npc_sp_par_updcov_clauseDetail_Result { }
}