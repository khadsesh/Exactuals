using System;

namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getstk_roledetail_Result
    {
        public string logo_nm { get; set; }
        public string wire_aba_nbr { get; set; }
        public string contact_nm { get; set; }
        public Nullable<int> tax_authority_cd_default { get; set; }
        public Nullable<int> pymt_method_cd_default { get; set; }
        public Nullable<int> pymt_delivery_cd_default { get; set; }
        public string form1001_eff_dt { get; set; }
        public string form1001_exp_dt { get; set; }
        public bool Foreign_entity_ind { get; set; }
        public bool minor_ind { get; set; }
        public string minor_date_of_maturity { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public int system_cd { get; set; }
        public string roledesc { get; set; }
        public Nullable<int> guild_cd { get; set; }
    }
}
