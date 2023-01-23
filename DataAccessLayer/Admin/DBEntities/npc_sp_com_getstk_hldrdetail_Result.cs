using System;


namespace DataAccessLayer.Admin.DBEntities
{
    public class npc_sp_com_getstk_hldrdetail_Result
    {
        public int stk_id { get; set; }
        public string first_nm { get; set; }
        public string last_nm { get; set; }
        public string middle_nm { get; set; }
        public string date_of_death { get; set; }
        public Nullable<int> taxid_type_cd { get; set; }
        public string common_cd { get; set; }
        public string taxid { get; set; }
        public bool corporate_ind { get; set; }
        public string corporate_nm { get; set; }
        public string created_by { get; set; }
        public string created_dt { get; set; }
        public string revised_by { get; set; }
        public string revised_dt { get; set; }
        public string sap_vendor_id { get; set; }
        public Nullable<bool> foreign_entity { get; set; }
        public Nullable<bool> non_calif_corp { get; set; }
        public Nullable<int> stmt_delivery_method_cd { get; set; }
        public string StmtDeliveryMethod { get; set; }
        public Nullable<int> EmplStatus { get; set; }

    }
}
